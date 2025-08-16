// Core data types for langextract-js

/**
 * Represents the alignment status of an extraction.
 */
export enum AlignmentStatus {
  MATCH_EXACT = 'MATCH_EXACT',
  MATCH_GREATER = 'MATCH_GREATER',
  MATCH_LESSER = 'MATCH_LESSER',
  MATCH_FUZZY = 'MATCH_FUZZY'
}

/**
 * Represents a character interval in the original text.
 */
export interface CharInterval {
  startPos: number;
  endPos: number;
}

/**
 * Represents a span of tokens.
 */
export interface TokenInterval {
  startToken: number;
  endToken: number;
}

/**
 * Represents tokenized text with position mappings.
 */
export interface TokenizedText {
  tokens: string[];
  charIntervals: CharInterval[];
}

/**
 * Represents an extracted piece of information.
 */
export interface Extraction {
  extractionClass: string;
  extractionText: string;
  charInterval?: CharInterval;
  alignmentStatus?: AlignmentStatus;
  extractionIndex?: number;
  groupIndex?: number;
  description?: string;
  attributes?: Record<string, string | string[]>;
}

/**
 * Represents a document to be processed.
 */
export interface Document {
  text: string;
  additionalContext?: string;
  documentId: string;
  tokenizedText: TokenizedText;
}

/**
 * Represents an example for guiding the extraction.
 * It pairs a sample input with the expected Extraction[].
 */
export interface ExampleData {
  input: string | Document;
  expected: Extraction[];
}

/**
 * Represents a document with its extractions.
 */
export interface AnnotatedDocument {
  text?: string;
  extractions?: Extraction[];
  documentId: string;
}
