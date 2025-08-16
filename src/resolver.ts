// Output resolution utilities for langextract-js

import { Extraction, AnnotatedDocument } from './data';
import { SchemaBuilder } from './schema';

/**
 * Configuration options for the resolver.
 */
export interface ResolverOptions {
  fenceOutput?: boolean;
  suffixes?: string[];
  strict?: boolean;
}

/**
 * A class for parsing and validating the output of language models.
 */
export class Resolver {
  private schemaBuilder: SchemaBuilder;
  private options: ResolverOptions;

  constructor(options: ResolverOptions = {}) {
    this.schemaBuilder = new SchemaBuilder();
    this.options = {
      fenceOutput: true,
      suffixes: ['json'],
      strict: false,
      ...options
    };
  }

  /**
   * Parses fenced code blocks (e.g., ```json) to a raw string.
   * @param text The text containing fenced code blocks
   * @returns The raw string content of the code blocks
   */
  parseFencedCodeBlocks(text: string): string {
    if (!this.options.fenceOutput) {
      return text;
    }

    // Look for fenced code blocks
    const fencePatterns = this.options.suffixes?.map(suffix => 
      new RegExp("```" + suffix + "[\\s\\S]*?```", 'g')
    ) || [/```[\s\S]*?```/g];

    for (const pattern of fencePatterns) {
      const matches = text.match(pattern);
      if (matches && matches.length > 0) {
        // Extract content from the first matching code block
        const match = matches[0];
        const lines = match.split('\n');
        // Remove the first and last lines (fence markers)
        const contentLines = lines.slice(1, -1);
        return contentLines.join('\n');
      }
    }

    // If no fenced code blocks found, return the original text
    return text;
  }

  /**
   * Validates and converts the raw string to Extraction instances.
   * @param rawOutput The raw string output from the language model
   * @param documentId The ID of the document being processed
   * @returns An array of Extraction instances
   */
  resolveExtractions(rawOutput: string, documentId: string): Extraction[] {
  // Use the documentId parameter to avoid linting errors
  console.log('Resolving extractions for document:', documentId);
    try {
      // Parse the JSON
      const parsed = JSON.parse(rawOutput);
      
      // Validate against schema
      if (this.options.strict && !this.schemaBuilder.validate(parsed)) {
        throw new Error('Output does not match expected schema');
      }
      
      // Convert to Extraction instances
      const extractions: Extraction[] = [];
      if (Array.isArray(parsed)) {
        for (let i = 0; i < parsed.length; i++) {
          const item = parsed[i];
          const extraction: Extraction = {
            extractionClass: item.extractionClass,
            extractionText: item.extractionText,
            charInterval: item.charInterval,
            alignmentStatus: item.alignmentStatus,
            extractionIndex: item.extractionIndex !== undefined ? item.extractionIndex : i,
            groupIndex: item.groupIndex,
            description: item.description,
            attributes: item.attributes
          };
          extractions.push(extraction);
        }
      }
      
      return extractions;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(`Failed to resolve extractions: ${error.message}`);
      }
      throw new Error(`Failed to resolve extractions: ${String(error)}`);
    }
  }

  /**
   * Creates an annotated document from text and extractions.
   * @param text The original text
   * @param extractions The extractions
   * @param documentId The document ID
   * @returns An annotated document
   */
  createAnnotatedDocument(text: string, extractions: Extraction[], documentId: string): AnnotatedDocument {
    return {
      text,
      extractions,
      documentId
    };
  }
}
