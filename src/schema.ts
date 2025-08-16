// Schema constraint utilities for langextract-js

import { Extraction } from './data';

/**
 * Builds a JSON Schema for the extractions.
 */
export class SchemaBuilder {
  private schema: Record<string, unknown> = {
    type: 'array',
    items: {
      type: 'object',
      properties: {
        extractionClass: { type: 'string' },
        extractionText: { type: 'string' },
        charInterval: {
          type: 'object',
          properties: {
            startPos: { type: 'number' },
            endPos: { type: 'number' }
          },
          required: ['startPos', 'endPos']
        },
        alignmentStatus: { 
          type: 'string',
          enum: ['MATCH_EXACT', 'MATCH_GREATER', 'MATCH_LESSER', 'MATCH_FUZZY']
        },
        extractionIndex: { type: 'number' },
        groupIndex: { type: 'number' },
        description: { type: 'string' },
        attributes: {
          type: 'object',
          additionalProperties: {
            oneOf: [
              { type: 'string' },
              {
                type: 'array',
                items: { type: 'string' }
              }
            ]
          }
        }
      },
      required: ['extractionClass', 'extractionText']
    }
  };

  /**
   * Gets the JSON schema for extractions.
   * @returns The JSON schema
   */
  getSchema(): Record<string, unknown> {
    return this.schema;
  }

  /**
   * Validates extractions against the schema.
   * @param extractions The extractions to validate
   * @returns True if valid, false otherwise
   */
  validate(extractions: Extraction[]): boolean {
    // This is a simplified implementation
    // In a real implementation, this would use a JSON schema validation library
    try {
      this.validateExtractions(extractions);
      return true;
    } catch (error) {
      return false;
    }
  }

  private validateExtractions(extractions: unknown[]): void {
    if (!Array.isArray(extractions)) {
      throw new Error('Extractions must be an array');
    }

    for (const extraction of extractions) {
      // Type assertion to access properties
      const ext = extraction as Record<string, unknown>;
      
      if (typeof extraction !== 'object' || extraction === null) {
        throw new Error('Each extraction must be an object');
      }

      if (typeof ext.extractionClass !== 'string') {
        throw new Error('extractionClass must be a string');
      }

      if (typeof ext.extractionText !== 'string') {
        throw new Error('extractionText must be a string');
      }

      // Validate optional fields if present
      if (ext.charInterval !== undefined) {
        if (typeof ext.charInterval !== 'object' || ext.charInterval === null) {
          throw new Error('charInterval must be an object');
        }
        const charInterval = ext.charInterval as Record<string, unknown>;
        if (typeof charInterval.startPos !== 'number') {
          throw new Error('charInterval.startPos must be a number');
        }
        if (typeof charInterval.endPos !== 'number') {
          throw new Error('charInterval.endPos must be a number');
        }
      }

      if (ext.alignmentStatus !== undefined) {
        const validStatuses = ['MATCH_EXACT', 'MATCH_GREATER', 'MATCH_LESSER', 'MATCH_FUZZY'];
        if (typeof ext.alignmentStatus !== 'string' || !validStatuses.includes(ext.alignmentStatus)) {
          throw new Error(`alignmentStatus must be one of ${validStatuses.join(', ')}`);
        }
      }

      if (ext.attributes !== undefined) {
        if (typeof ext.attributes !== 'object' || ext.attributes === null) {
          throw new Error('attributes must be an object');
        }
        // Further validation of attributes could be added here
      }
    }
  }
}
