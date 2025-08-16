// Entry point for langextract-js

import { Document, AnnotatedDocument, ExampleData } from './data';
import { tokenize } from './tokenizer';
import { chunkText } from './chunking';
import { PromptTemplateStructured } from './prompting';
import { defaultRegistry } from './providers';
import { Resolver } from './resolver';

export { visualize } from './visualization.js';

/**
 * Extracts structured information from text using LLMs.
 * @param textOrDocs The text or documents to extract information from
 * @param promptDescription A description of the information to extract
 * @param examples A list of examples to guide the extraction
 * @param modelId The ID of the language model to use
 * @param apiKey The API key for the language model
 * @param otherOptions Other options for the extraction
 * @returns AnnotatedDocument or array of AnnotatedDocuments
 */
export async function extract(
  textOrDocs: string | Document | Document[],
  promptDescription?: string,
  examples?: ExampleData[],
  modelId?: string,
  apiKey?: string,
  ...otherOptions: Array<{ provider?: string; modelOptions?: Record<string, unknown> } | undefined>
): Promise<AnnotatedDocument | AnnotatedDocument[]> {
  // Convert input to Document array
  const documents: Document[] = [];
  if (typeof textOrDocs === 'string') {
    const tokenizedText = tokenize(textOrDocs);
    documents.push({
      text: textOrDocs,
      documentId: generateDocumentId(),
      tokenizedText
    });
  } else if (Array.isArray(textOrDocs)) {
    documents.push(...textOrDocs);
  } else {
    documents.push(textOrDocs);
  }

  // Create prompt template
  const promptTemplate = new PromptTemplateStructured(promptDescription || '', examples || []);

  // Get language model
  const providerName = otherOptions.find(opt => opt && opt.provider)?.provider || 'openai';
  const modelOptions = {
    modelId: modelId || 'gpt-3.5-turbo',
    apiKey: apiKey,
    ...otherOptions.find(opt => opt && opt.modelOptions)?.modelOptions
  };
  const languageModel = defaultRegistry.getProvider(providerName, modelOptions);

  // Create resolver
  const resolver = new Resolver();

  // Process each document
  const annotatedDocuments: AnnotatedDocument[] = [];
  for (const document of documents) {
    // Chunk text if necessary
    const chunks = chunkText(document.text, 1000, 100); // TODO: Make configurable

    // Render prompt
    const prompt = promptTemplate.render(chunks, document.additionalContext);

    // Generate extractions
    const rawOutput = await languageModel.generate(prompt);
    
    // Parse and resolve extractions
    const parsedOutput = resolver.parseFencedCodeBlocks(rawOutput);
    const extractions = resolver.resolveExtractions(parsedOutput, document.documentId);
    
    // Create annotated document
    const annotatedDocument = resolver.createAnnotatedDocument(
      document.text,
      extractions,
      document.documentId
    );
    
    annotatedDocuments.push(annotatedDocument);
  }

  // Return single document or array based on input
  return Array.isArray(textOrDocs) ? annotatedDocuments : annotatedDocuments[0];
}

/**
 * Generates a unique document ID.
 * @returns A unique document ID
 */
function generateDocumentId(): string {
  return 'doc_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}
