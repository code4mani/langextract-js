# LangExtract-JS Features, Interfaces, and Task Breakdown

## 1. Features Overview

Based on the technical reference document, the langextract-js library will have the following core features:

1. **Top-Level API**: Main `extract` and `visualize` functions
2. **Core Data Types**: Data models for documents, extractions, and annotations
3. **Tokenization**: Text tokenization utilities
4. **Chunking**: Text splitting for large document processing
5. **Prompt Construction**: Structured prompt generation for LLMs
6. **LLM Inference**: Abstract and concrete language model implementations
7. **Provider Registry**: Mapping of provider names to model classes
8. **Schema Constraints**: JSON Schema building for extraction validation
9. **Output Resolution**: Parsing and validation of LLM outputs
10. **I/O Utilities**: URL handling and file operations
11. **Progress Reporting**: Progress bar for long operations
12. **Debugging**: Detailed logging for debugging purposes
13. **Visualization**: Rendering of extractions in various formats
14. **Exception Handling**: Custom error types for different failure modes
15. **CLI & Scripts**: Command-line tools and scaffolding scripts

## 2. Interface Specifications

### 2.1 Top-Level API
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

#### extract Function
```typescript
extract(
  textOrDocs: string | Document | Document[],
  promptDescription?: string,
  examples?: ExampleData[],
  modelId?: string,
  apiKey?: string,
  ...other options
): AnnotatedDocument | AnnotatedDocument[]
```

#### visualize Function
```typescript
visualize(
  annotated: AnnotatedDocument | AnnotatedDocument[],
  options?: any
): void // renders tables/graphs
```

### 2.2 Core Data Types (data module)

#### AlignmentStatus (enum)
- MATCH_EXACT: The extraction matches the original text exactly
- MATCH_GREATER: The extraction is a superset of the original text
- MATCH_LESSER: The extraction is a subset of the original text
- MATCH_FUZZY: The extraction is a fuzzy match of the original text

#### CharInterval
```typescript
interface CharInterval {
  startPos: number;
  endPos: number;
}
```

#### Extraction
```typescript
interface Extraction {
  extractionClass: string;
  extractionText: string;
  charInterval?: CharInterval;
  alignmentStatus?: AlignmentStatus;
  extractionIndex?: number;
  groupIndex?: number;
  description?: string;
  attributes?: Record<string, string | string[]>;
}
```

#### Document
```typescript
interface Document {
  text: string;
  additionalContext?: string;
  documentId: string;
  tokenizedText: TokenizedText;
}
```

#### ExampleData
```typescript
interface ExampleData {
  // Pairs a sample input with the expected Extraction[]
}
```

#### AnnotatedDocument
```typescript
interface AnnotatedDocument {
  text?: string;
  extractions?: Extraction[];
  documentId: string;
}
```

### 2.3 Tokenization (tokenizer module)
```typescript
function tokenize(text: string): TokenizedText;
```

### 2.4 Chunking (chunking module)
```typescript
function chunkText(text: string, maxChars: number, overlap: number): string[];
```

### 2.5 Prompt Construction (prompting module)
```typescript
class PromptTemplateStructured {
  description: string;
  examples: ExampleData[];
  render(chunks: string[], additionalContext?: string): string;
}
```

### 2.6 LLM Inference (inference module)
```typescript
abstract class BaseLanguageModel {
  abstract generate(prompt: string, params: any): Promise<string>;
}

// Built-in models:
// - GeminiLanguageModel
// - OpenAILanguageModel
// - OllamaLanguageModel
```

### 2.7 Provider Registry (providers module)
- Maps provider names to model classes
- Built-in providers: openai, gemini, ollama
- Support for custom plugins

### 2.8 Schema Constraints (schema module)
- Builds JSON Schema for extractions
- Enables strict prompting and validation

### 2.9 Output Resolution (resolver module)
```typescript
class Resolver {
  // Parses fenced code blocks to raw string
  // Validates and converts to Extraction instances
}
```

### 2.10 I/O Utilities (io module)
```typescript
function isUrl(str: string): boolean;
function downloadText(url: string): Promise<string>;
// File read/write helpers for batch processing
```

### 2.11 Progress Reporting (progress module)
- Wraps a progress bar library for chunking and batch processing

### 2.12 Debugging (debug_utils module)
```typescript
function configureDebugLogging(): void;
```

### 2.13 Visualization (visualization module)
```typescript
function visualize(docs: any, style?: any, outputType?: any): void;
```

### 2.14 Exceptions (exceptions module)
- LangExtractError (base class)
- ExtractionError
- SchemaError
- ProviderError
- etc.

## 3. Task Breakdown

### Phase 1: Foundation
- [x] Set up development environment
- [x] Create core data type definitions (data.ts)
- [x] Implement tokenization utilities (tokenizer.ts)
- [x] Implement chunking utilities (chunking.ts)

### Phase 2: Core Functionality
- [x] Create prompt construction utilities (prompting.ts)
- [x] Implement base language model abstraction (inference.ts)
- [x] Implement provider registry (providers/)
- [x] Create schema constraint utilities (schema.ts)
- [x] Implement output resolution (resolver.ts)

### Phase 3: Main API Implementation
- [x] Implement main extract function (index.ts)
- [x] Implement visualization utilities (visualization.ts)

### Phase 4: Utilities and Enhancements
- [x] Implement I/O utilities (io.ts)
- [x] Add progress reporting (progress.ts)
- [x] Add debugging utilities (debug_utils.ts)
- [x] Implement exception hierarchy (exceptions.ts)
- [x] Implement annotation data models (annotation.ts)

### Phase 5: Testing and Documentation
- [x] Create unit tests for all modules
- [x] Add examples and documentation
- [x] Create CLI tools and scripts

## 4. Repository Structure
```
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
