// Text chunking utilities for langextract-js

/**
 * Splits a long text into smaller chunks that are suitable for language models.
 * @param text The text to chunk
 * @param maxChars The maximum number of characters per chunk
 * @param overlap The number of characters to overlap between chunks
 * @returns An array of text chunks
 */
export function chunkText(text: string, maxChars: number, overlap: number): string[] {
  if (maxChars <= 0) {
    throw new Error('maxChars must be positive');
  }
  
  if (overlap < 0) {
    throw new Error('overlap must be non-negative');
  }
  
  if (overlap >= maxChars) {
    throw new Error('overlap must be less than maxChars');
  }
  
  if (text.length <= maxChars) {
    return [text];
  }
  
  const chunks: string[] = [];
  let position = 0;
  
  while (position < text.length) {
    const endPosition = Math.min(position + maxChars, text.length);
    const chunk = text.substring(position, endPosition);
    chunks.push(chunk);
    
    // If we've reached the end of the text, break
    if (endPosition === text.length) {
      break;
    }
    
    // Move position forward, accounting for overlap
    position = endPosition - overlap;
  }
  
  return chunks;
}
