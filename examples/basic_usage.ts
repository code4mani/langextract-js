// Basic usage example for langextract-js

import { extract, visualize } from '../src/index';
import { configureDebugLogging } from '../src/debug_utils';

// Enable debug logging
configureDebugLogging(true);

// Example text to extract information from
const text = `
Apple Inc. is an American multinational technology company headquartered in Cupertino, California. 
It was founded by Steve Jobs, Steve Wozniak, and Ronald Wayne in April 1976 to develop and sell 
personal computers designed by Wozniak. Apple later expanded into consumer electronics in the 1980s 
with the Apple II series and the original Macintosh, which was the first mass-produced computer 
with a graphical user interface and a mouse.
`;

// Example description of what to extract
const description = "Extract company names, founder names, and founding dates";

// Example data to guide the extraction
const examples = [
  {
    input: "Google was founded by Larry Page and Sergey Brin in September 1998.",
    expected: [
      {
        extractionClass: "company",
        extractionText: "Google"
      },
      {
        extractionClass: "founder",
        extractionText: "Larry Page"
      },
      {
        extractionClass: "founder",
        extractionText: "Sergey Brin"
      },
      {
        extractionClass: "founding_date",
        extractionText: "September 1998"
      }
    ]
  }
];

// Mock language model implementation for demonstration
// In a real implementation, this would connect to an actual LLM API
class MockLanguageModel {
  async generate(prompt: string): Promise<string> {
    // Simulate some processing time
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Return mock extraction results
    return `\`\`\`json
[
  {
    "extractionClass": "company",
    "extractionText": "Apple Inc."
  },
  {
    "extractionClass": "founder",
    "extractionText": "Steve Jobs"
  },
  {
    "extractionClass": "founder",
    "extractionText": "Steve Wozniak"
  },
  {
    "extractionClass": "founder",
    "extractionText": "Ronald Wayne"
  },
  {
    "extractionClass": "founding_date",
    "extractionText": "April 1976"
  },
  {
    "extractionClass": "location",
    "extractionText": "Cupertino, California"
  }
]
\`\`\``;
  }
}

// Register the mock provider
// Note: This is a simplified example. In a real implementation, you would need to
// properly integrate with the provider registry.

async function runExample() {
  console.log("Running LangExtract-JS Basic Usage Example");
  console.log("==========================================");
  
  try {
    // For this example, we'll use a mock implementation
    // In a real implementation, you would use:
    // const result = await extract(text, description, examples, 'gpt-3.5-turbo', 'your-api-key');
    
    console.log("Input text:", text);
    console.log("\nExtraction description:", description);
    console.log("\nExamples:", JSON.stringify(examples, null, 2));
    
    // Simulate the extraction process
    const mockModel = new MockLanguageModel();
    const promptTemplate = new (await import('../src/prompting')).PromptTemplateStructured(description, examples);
    const chunks = (await import('../src/chunking')).chunkText(text, 1000, 100);
    const prompt = promptTemplate.render(chunks);
    
    console.log("\nGenerated prompt:", prompt);
    
    const rawOutput = await mockModel.generate(prompt);
    console.log("\nRaw output from model:", rawOutput);
    
    const resolver = new (await import('../src/resolver')).Resolver();
    const parsedOutput = resolver.parseFencedCodeBlocks(rawOutput);
    console.log("\nParsed output:", parsedOutput);
    
    // Create a mock annotated document for visualization
    const annotatedDoc = {
      text: text,
      documentId: "example_doc_1",
      extractions: JSON.parse(parsedOutput)
    };
    
    console.log("\nAnnotated Document:", JSON.stringify(annotatedDoc, null, 2));
    
    // Visualize the results
    console.log("\nVisualization:");
    visualize(annotatedDoc);
    
  } catch (error) {
    console.error("Error during extraction:", error);
  }
}

// Run the example
runExample();
