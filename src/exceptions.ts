// Exception hierarchy for langextract-js

/**
 * The base class for all exceptions in the library.
 */
export class LangExtractError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LangExtractError';
  }
}

/**
 * Error thrown when extraction fails.
 */
export class ExtractionError extends LangExtractError {
  constructor(message: string) {
    super(message);
    this.name = 'ExtractionError';
  }
}

/**
 * Error thrown when schema validation fails.
 */
export class SchemaError extends LangExtractError {
  constructor(message: string) {
    super(message);
    this.name = 'SchemaError';
  }
}

/**
 * Error thrown when a provider fails.
 */
export class ProviderError extends LangExtractError {
  constructor(message: string) {
    super(message);
    this.name = 'ProviderError';
  }
}

/**
 * Error thrown when I/O operations fail.
 */
export class IOError extends LangExtractError {
  constructor(message: string) {
    super(message);
    this.name = 'IOError';
  }
}

/**
 * Error thrown when tokenization fails.
 */
export class TokenizationError extends LangExtractError {
  constructor(message: string) {
    super(message);
    this.name = 'TokenizationError';
  }
}

/**
 * Error thrown when chunking fails.
 */
export class ChunkingError extends LangExtractError {
  constructor(message: string) {
    super(message);
    this.name = 'ChunkingError';
  }
}

/**
 * Error thrown when prompt construction fails.
 */
export class PromptError extends LangExtractError {
  constructor(message: string) {
    super(message);
    this.name = 'PromptError';
  }
}

/**
 * Error thrown when resolution fails.
 */
export class ResolutionError extends LangExtractError {
  constructor(message: string) {
    super(message);
    this.name = 'ResolutionError';
  }
}
