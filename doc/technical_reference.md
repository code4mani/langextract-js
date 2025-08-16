# LangExtract Technical Reference

This document outlines the core modules, public APIs, and key features of the TypeScript **langextract** library.

---

## 1. Top-Level API

```typescript
import { extract, visualize } from 'langextract';
import * as annotation from 'langextract/annotation';
import * as data from 'langextract/data';
import * as exceptions from 'langextract/exceptions';
import * as factory from 'langextract/factory';
import * as inference from 'langextract/inference';
import * as io from 'langextract/io';
import * as prompting from 'langextract/prompting';
import * as providers from 'langextract/providers';
import * as resolver from 'langextract/resolver';
import * as schema from 'langextract/schema';
import * as visualization from 'langextract/visualization';
```

- **extract**(`textOrDocs`, `promptDescription`, `examples`, `modelId`, `apiKey`, ...other options) → `AnnotatedDocument | AnnotatedDocument[]`
  - `textOrDocs: string | Document | Document[]`: The text or documents to extract information from.
  - `promptDescription?: string`: A description of the information to extract.
  - `examples?: ExampleData[]`: A list of examples to guide the extraction.
  - `modelId?: string`: The ID of the language model to use.
  - `apiKey?: string`: The API key for the language model.
  - `...other options`: Other options for the extraction.

- **visualize**(`annotated`, `options`) → renders tables/graphs
  - `annotated: AnnotatedDocument | AnnotatedDocument[]`: The annotated documents to visualize.
  - `options?`: Options for the visualization.

---

## 2. Core Data Types (`data` module)

- **AlignmentStatus** (enum): Represents the alignment status of an extraction.
  - `MATCH_EXACT`: The extraction matches the original text exactly.
  - `MATCH_GREATER`: The extraction is a superset of the original text.
  - `MATCH_LESSER`: The extraction is a subset of the original text.
  - `MATCH_FUZZY`: The extraction is a fuzzy match of the original text.
- **CharInterval**: Represents a character interval in the original text.
  - `startPos: number`: The starting position of the interval.
  - `endPos: number`: The ending position of the interval.
- **TokenInterval** (from `tokenizer`): Represents a span of tokens.
- **Extraction**: Represents an extracted piece of information.
  - `extractionClass: string`: The class of the extraction (e.g., "person", "location").
  - `extractionText: string`: The extracted text.
  - `charInterval?: CharInterval`: The character interval of the extraction in the original text.
  - `alignmentStatus?: AlignmentStatus`: The alignment status of the extraction.
  - `extractionIndex?: number`: The index of the extraction.
  - `groupIndex?: number`: The index of the group the extraction belongs to.
  - `description?: string`: A description of the extraction.
  - `attributes?: Record<string,string|string[]>`: A record of attributes for the extraction.
- **Document**: Represents a document to be processed.
  - `text: string`: The text of the document.
  - `additionalContext?: string`: Additional context for the document.
  - `documentId: string`: A unique ID for the document (auto-generated).
  - `tokenizedText: TokenizedText`: The tokenized text of the document.
- **ExampleData**: Represents an example for guiding the extraction.
  - It pairs a sample input with the expected `Extraction[]`.
- **AnnotatedDocument**: Represents a document with its extractions.
  - `text?: string`: The text of the document.
  - `extractions?: Extraction[]`: The extractions from the document.
  - `documentId: string`: The unique ID of the document.

---

## 3. Tokenization (`tokenizer`)

- `tokenize(text: string): TokenizedText`: Tokenizes the given text and returns the tokens and their positions.
- `TokenInterval`: Maps a span of tokens back to the original text positions.

---

## 4. Chunking (`chunking`)

- `chunkText(text: string, maxChars: number, overlap: number): string[]`: Splits a long text into smaller chunks that are suitable for language models.

---

## 5. Prompt Construction (`prompting`)

- **PromptTemplateStructured**: A class for creating structured prompts for language models.
  - `description: string`: A description of the information to extract.
  - `examples: ExampleData[]`: A list of examples to guide the extraction.
  - `render(chunks: string[], additionalContext?: string): string`: Renders the prompt with the given chunks and additional context.

---

## 6. LLM Inference (`inference`)

- **BaseLanguageModel** (abstract): An abstract class for language models.
  - `generate(prompt: string, params): Promise<string>`: Generates text from the given prompt.
- Built-in models: `GeminiLanguageModel`, `OpenAILanguageModel`, `OllamaLanguageModel`.
- Options: `modelId`, `temperature`, `modelUrl`, etc.

---

## 7. Provider Registry (`providers`)

- Maps provider names to model classes.
- Built-in providers: `openai`, `gemini`, `ollama`.
- Supports custom plugins (see `examples/custom_provider_plugin`).

---

## 8. Schema Constraints (`schema`)

- Builds a JSON Schema for the extractions.
- Enables strict prompting and validation of the extractions.

---

## 9. Output Resolution (`resolver`)

- **Resolver**: A class for parsing and validating the output of language models.
  - Parses fenced code blocks (e.g., ```json) to a raw string.
  - Validates and converts the raw string to `Extraction` instances.
- Config options: `fenceOutput`, suffixes, error handling.

---

## 10. I/O Utilities (`io`)

- `isUrl(str): boolean`: Checks if a string is a URL.
- `downloadText(url): Promise<string>`: Downloads text from a URL.
- File read/write helpers for batch processing.

---

## 11. Progress Reporting (`progress`)

- Wraps a progress bar library (e.g., `cli-progress`) to show progress for chunking and batch processing.

---

## 12. Debugging (`debug_utils`)

- `configureDebugLogging(): void`: Configures detailed logging of calls and timings for debugging purposes.

---

## 13. Visualization (`visualization`)

- `visualize(docs, style?, outputType?)`: Visualizes the extractions in different formats like tables, graphs, and trace outputs.

---

## 14. Exceptions (`exceptions`)

- `LangExtractError` (base class): The base class for all exceptions in the library.
- `ExtractionError`, `SchemaError`, `ProviderError`, etc.

---

## 15. CLI & Scripts

- `scripts/create_provider_plugin.ts`: A script for scaffolding a new custom provider.
- `examples/`: Contains end-to-end usage examples.

---

**Next Steps:**

1.  Set up the development environment (e.g., install Node.js, TypeScript, and other dependencies).
2.  Scaffold the `langextract-js` modules mirroring this structure.
3.  Choose dependencies for HTTP client, JSON Schema validation, and progress bar.
4.  Implement in the following order: data models → tokenizer → chunking → prompting → inference → resolver → main `extract` function → visualization.

## Proposed Repository Structure

```text
langextract-js/
├── doc/                    # Technical reference and design docs
│   └── technical_reference.md
├── examples/               # Example scripts
├── src/                    # TypeScript source
│   ├── annotation.ts       # Annotation data models
│   ├── data.ts             # Core data types
│   ├── chunking.ts         # Text chunking utilities
│   ├── inference.ts        # Abstract and concrete language models
│   ├── io.ts               # I/O helpers (URL, files)
│   ├── prompting.ts        # Prompt templates
│   ├── providers/          # Provider registry and implementations
│   ├── resolver.ts         # Output parsing & validation
│   ├── schema.ts           # JSON schema builder
│   ├── tokenizer.ts        # Tokenization utilities
│   ├── visualization.ts    # Rendering extractions
│   └── index.ts            # Exports `extract`, `visualize`
├── tests/                  # Unit and integration tests
├── .eslintrc.js            # ESLint config
├── jest.config.js          # Jest config
├── tsconfig.json           # TypeScript config
├── .gitignore              # Ignored files
└── package.json            # NPM package manifest
```