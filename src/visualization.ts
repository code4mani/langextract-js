// Visualization utilities for langextract-js

import { AnnotatedDocument } from './data';

/**
 * Visualizes the extractions in different formats like tables, graphs, and trace outputs.
 * @param docs The annotated documents to visualize
 * @param style The style of visualization
 * @param outputType The output type
 */
export function visualize(
  docs: AnnotatedDocument | AnnotatedDocument[],
  style?: string,
  outputType?: string
): void {
  // Use the parameters to avoid linting errors
  console.log('Visualization style:', style);
  console.log('Visualization output type:', outputType);
  const documents = Array.isArray(docs) ? docs : [docs];
  
  // For now, we'll just print to console
  // In a real implementation, this could render HTML tables, graphs, etc.
  console.log('=== LangExtract Visualization ===');
  
  for (const doc of documents) {
    console.log(`\nDocument ID: ${doc.documentId}`);
    console.log(`Text length: ${doc.text?.length || 0} characters`);
    
    if (doc.extractions && doc.extractions.length > 0) {
      console.log('\nExtractions:');
      console.table(doc.extractions.map(extraction => ({
        Class: extraction.extractionClass,
        Text: extraction.extractionText,
        Position: extraction.charInterval ? 
          `${extraction.charInterval.startPos}-${extraction.charInterval.endPos}` : 
          'N/A',
        Status: extraction.alignmentStatus || 'N/A'
      })));
    } else {
      console.log('\nNo extractions found.');
    }
  }
  
  console.log('\n=== End Visualization ===');
}
