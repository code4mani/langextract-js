// Tokenization utilities for langextract-js

import { TokenizedText, CharInterval } from './data';

/**
 * Tokenizes the given text and returns the tokens and their positions.
 * @param text The text to tokenize
 * @returns TokenizedText with tokens and their character intervals
 */
export function tokenize(text: string): TokenizedText {
  // Simple tokenization by splitting on whitespace
  // In a more advanced implementation, this could use a proper tokenizer library
  const tokens: string[] = [];
  const charIntervals: CharInterval[] = [];
  
  let currentPosition = 0;
  const whitespaceRegex = /(\s+)/g;
  const parts = text.split(whitespaceRegex);
  
  for (let i = 0; i < parts.length; i++) {
    // Skip whitespace parts (odd indices in the split result)
    if (i % 2 === 1) {
      currentPosition += parts[i].length;
      continue;
    }
    
    // Skip empty parts
    if (parts[i].length === 0) {
      continue;
    }
    
    const token = parts[i];
    const startPos = currentPosition;
    const endPos = currentPosition + token.length;
    
    tokens.push(token);
    charIntervals.push({ startPos, endPos });
    
    currentPosition = endPos;
  }
  
  return { tokens, charIntervals };
}

/**
 * Maps a span of tokens back to the original text positions.
 * @param tokenizedText The tokenized text
 * @param startToken The starting token index
 * @param endToken The ending token index (exclusive)
 * @returns The character interval in the original text
 */
export function getTokenInterval(
  tokenizedText: TokenizedText,
  startToken: number,
  endToken: number
): CharInterval {
  if (startToken < 0 || endToken > tokenizedText.charIntervals.length || startToken >= endToken) {
    throw new Error('Invalid token interval');
  }
  
  return {
    startPos: tokenizedText.charIntervals[startToken].startPos,
    endPos: tokenizedText.charIntervals[endToken - 1].endPos
  };
}
