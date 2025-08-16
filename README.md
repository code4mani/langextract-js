# LangExtract-JS

[![npm version](https://img.shields.io/npm/v/langextract-js.svg)](https://www.npmjs.com/package/langextract-js)
[![License](https://img.shields.io/npm/l/langextract-js.svg)](LICENSE)
[![Build Status](https://img.shields.io/github/workflow/status/code4mani/langextract-js/CI)](https://github.com/code4mani/langextract-js/actions)

LangExtract-JS is a TypeScript library for extracting structured information from text using Large Language Models (LLMs). It provides a simple API for defining extraction tasks, processing documents, and retrieving structured data.

## Features

- **LLM Integration**: Support for multiple LLM providers (OpenAI, Google Gemini, Ollama)
- **Structured Extraction**: Define what information to extract with examples
- **Text Processing**: Built-in tokenization and chunking for large documents
- **Schema Validation**: JSON Schema validation for extracted data
- **Multiple Output Formats**: Various visualization options for results
- **Extensible**: Custom provider support for other LLM services
- **TypeScript Support**: Full TypeScript definitions for type safety
- **Progress Tracking**: Built-in progress reporting for long operations
- **Debugging Support**: Detailed logging for debugging purposes

## Installation

```bash
npm install langextract-js
```

## Quick Start

```typescript
import { extract, visualize } from 'langextract-js';

const text = "Apple Inc. was founded by Steve Jobs, Steve Wozniak, and Ronald Wayne in April 1976.";

const description = "Extract company names, founder names, and founding dates";

const examples = [
  {
    input: "Google was founded by Larry Page and Sergey Brin in September 1998.",
    expected: [
      { extractionClass: "company", extractionText: "Google" },
      { extractionClass: "founder", extractionText: "Larry Page" },
      { extractionClass: "founder", extractionText: "Sergey Brin" },
      { extractionClass: "founding_date", extractionText: "September 1998" }
    ]
  }
];

// Extract structured information using OpenAI's GPT-3.5-turbo
const result = await extract(text, description, examples, 'gpt-3.5-turbo', 'your-api-key');
visualize(result);
```

## API

### `extract(textOrDocs, promptDescription?, examples?, modelId?, apiKey?, ...otherOptions?)`

Extracts structured information from text using LLMs.

**Parameters:**
- `textOrDocs`: The text or documents to extract information from
- `promptDescription`: A description of the information to extract
- `examples`: A list of examples to guide the extraction
- `modelId`: The ID of the language model to use
- `apiKey`: The API key for the language model
- `otherOptions`: Other options for the extraction

**Returns:** `AnnotatedDocument` or array of `AnnotatedDocument`s

### `visualize(annotated, options?)`

Visualizes the extractions in different formats.

**Parameters:**
- `annotated`: The annotated documents to visualize
- `options`: Options for the visualization

## Supported Providers

LangExtract-JS supports multiple LLM providers:

- **OpenAI**: `openai` provider with models like `gpt-3.5-turbo`, `gpt-4`
- **Google Gemini**: `gemini` provider with models like `gemini-pro`
- **Ollama**: `ollama` provider for local LLMs

### Provider Configuration

```typescript
// OpenAI
const result = await extract(text, description, examples, 'gpt-3.5-turbo', 'your-openai-api-key');

// Google Gemini
const result = await extract(text, description, examples, 'gemini-pro', 'your-gemini-api-key');

// Ollama (local models)
const result = await extract(text, description, examples, 'llama2', undefined, { 
  provider: 'ollama',
  baseUrl: 'http://localhost:11434'
});
```

## Core Modules

- **data**: Core data types and interfaces
- **tokenizer**: Text tokenization utilities
- **chunking**: Text splitting for large document processing
- **prompting**: Structured prompt generation for LLMs
- **inference**: Abstract and concrete language model implementations
- **providers**: Provider registry and implementations
- **schema**: JSON Schema building for extraction validation
- **resolver**: Parsing and validation of LLM outputs
- **io**: I/O utilities for URL handling and file operations
- **progress**: Progress tracking for long operations
- **debug_utils**: Detailed logging for debugging purposes
- **visualization**: Rendering of extractions in various formats
- **exceptions**: Custom error types for different failure modes

## Custom Providers

You can register custom providers by extending the `BaseLanguageModel` class and registering them with the provider registry.

```typescript
import { BaseLanguageModel } from 'langextract-js/inference';
import { registerProvider } from 'langextract-js/providers';

class CustomLanguageModel extends BaseLanguageModel {
  async generate(prompt: string, params: any): Promise<string> {
    // Your custom implementation
    // Connect to your LLM API or service
    return "Your LLM response";
  }
}

// Register your custom provider
registerProvider('custom-provider', CustomLanguageModel);

// Use your custom provider
const result = await extract(text, description, examples, 'your-model-id', 'your-api-key', {
  provider: 'custom-provider'
});
```

## Development

To set up the development environment:

1. Clone the repository:
   ```bash
   git clone https://github.com/code4mani/langextract-js.git
   cd langextract-js
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the project:
   ```bash
   npm run build
   ```

4. Run tests:
   ```bash
   npm test
   ```

5. Lint the code:
   ```bash
   npm run lint
   ```

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch for your feature or bug fix
3. Make your changes and add tests if applicable
4. Run tests to ensure everything works: `npm test`
5. Commit your changes and push to your fork
6. Create a pull request with a clear description of your changes

Please ensure your code follows the existing style and includes appropriate tests.

## License

This project is licensed under the Apache-2.0 License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have questions, please [file an issue](https://github.com/code4mani/langextract-js/issues) on GitHub.
