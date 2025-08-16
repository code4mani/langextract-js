// Prompt construction utilities for langextract-js

import { ExampleData, Extraction } from './data';

/**
 * A class for creating structured prompts for language models.
 */
export class PromptTemplateStructured {
  description: string;
  examples: ExampleData[];

  constructor(description: string, examples: ExampleData[] = []) {
    this.description = description;
    this.examples = examples;
  }

  /**
   * Renders the prompt with the given chunks and additional context.
   * @param chunks The text chunks to include in the prompt
   * @param additionalContext Additional context for the prompt
   * @returns The rendered prompt string
   */
  render(chunks: string[], additionalContext?: string): string {
    let prompt = `You are an expert at extracting structured information from text.\n\n`;
    
    if (this.description) {
      prompt += `Task: ${this.description}\n\n`;
    }
    
    if (additionalContext) {
      prompt += `Context: ${additionalContext}\n\n`;
    }
    
    if (this.examples && this.examples.length > 0) {
      prompt += `Examples:\n`;
      for (const example of this.examples) {
        prompt += `Input: ${this.formatExampleInput(example.input)}\n`;
        prompt += `Output: ${this.formatExampleOutput(example.expected)}\n\n`;
      }
    }
    
    prompt += `Extract the requested information from the following text(s):\n\n`;
    
    for (let i = 0; i < chunks.length; i++) {
      prompt += `Text ${i + 1}:\n${chunks[i]}\n\n`;
    }
    
    prompt += `Provide your response as a JSON array of extraction objects.`;
    
    return prompt;
  }

  private formatExampleInput(input: string | unknown): string {
    if (typeof input === 'string') {
      return input;
    }
    return JSON.stringify(input, null, 2);
  }

  private formatExampleOutput(expected: Extraction[]): string {
    return JSON.stringify(expected, null, 2);
  }
}
