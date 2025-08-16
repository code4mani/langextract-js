// Annotation data models for langextract-js

import { Extraction, Document, AnnotatedDocument } from './data';

/**
 * Creates an annotated document from a document and its extractions.
 * @param document The document to annotate
 * @param extractions The extractions from the document
 * @returns An annotated document
 */
export function createAnnotatedDocument(document: Document, extractions: Extraction[]): AnnotatedDocument {
  return {
    text: document.text,
    extractions,
    documentId: document.documentId
  };
}

/**
 * Merges multiple annotated documents into one.
 * @param annotatedDocuments The annotated documents to merge
 * @returns A merged annotated document
 */
export function mergeAnnotatedDocuments(annotatedDocuments: AnnotatedDocument[]): AnnotatedDocument {
  if (annotatedDocuments.length === 0) {
    throw new Error('Cannot merge empty array of annotated documents');
  }

  if (annotatedDocuments.length === 1) {
    return annotatedDocuments[0];
  }

  const first = annotatedDocuments[0];
  const mergedExtractions: Extraction[] = [...(first.extractions || [])];

  for (let i = 1; i < annotatedDocuments.length; i++) {
    const doc = annotatedDocuments[i];
    if (doc.extractions) {
      mergedExtractions.push(...doc.extractions);
    }
  }

  return {
    text: first.text,
    extractions: mergedExtractions,
    documentId: first.documentId
  };
}
