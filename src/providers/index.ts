// Provider registry for langextract-js

import { BaseLanguageModel } from '../inference';
import { OpenAILanguageModel, GeminiLanguageModel, OllamaLanguageModel } from '../inference';

// Define a type for provider options
type ProviderOptions = Record<string, unknown>;

/**
 * Maps provider names to model classes.
 */
export class ProviderRegistry {
  private providers: Map<string, new (options: ProviderOptions) => BaseLanguageModel> = new Map();

  constructor() {
    // Register built-in providers
    this.register('openai', OpenAILanguageModel as unknown as new (options: ProviderOptions) => BaseLanguageModel);
    this.register('gemini', GeminiLanguageModel as unknown as new (options: ProviderOptions) => BaseLanguageModel);
    this.register('ollama', OllamaLanguageModel as unknown as new (options: ProviderOptions) => BaseLanguageModel);
  }

  /**
   * Registers a new provider.
   * @param name The name of the provider
   * @param modelClass The model class constructor
   */
  register(name: string, modelClass: new (options: ProviderOptions) => BaseLanguageModel): void {
    this.providers.set(name, modelClass);
  }

  /**
   * Gets a provider by name.
   * @param name The name of the provider
   * @param options The options to pass to the provider constructor
   * @returns An instance of the provider's language model
   */
  getProvider(name: string, options: ProviderOptions): BaseLanguageModel {
    const ModelClass = this.providers.get(name);
    if (!ModelClass) {
      throw new Error(`Provider '${name}' not found. Available providers: ${Array.from(this.providers.keys()).join(', ')}`);
    }
    return new ModelClass(options);
  }

  /**
   * Gets the list of available providers.
   * @returns An array of provider names
   */
  getAvailableProviders(): string[] {
    return Array.from(this.providers.keys());
  }
}

// Create a default registry instance
export const defaultRegistry = new ProviderRegistry();
