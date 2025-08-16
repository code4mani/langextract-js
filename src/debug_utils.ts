// Debugging utilities for langextract-js

let debugEnabled = false;

/**
 * Configures detailed logging of calls and timings for debugging purposes.
 * @param enabled Whether to enable debug logging
 */
export function configureDebugLogging(enabled: boolean = true): void {
  debugEnabled = enabled;
}

/**
 * Logs a debug message if debug logging is enabled.
 * @param message The message to log
 * @param data Optional data to include in the log
 */
export function debugLog(message: string, data?: unknown): void {
  if (debugEnabled) {
    const timestamp = new Date().toISOString();
    console.log(`[DEBUG ${timestamp}] ${message}`);
    if (data !== undefined) {
      console.log(data);
    }
  }
}

/**
 * Logs a warning message.
 * @param message The warning message
 */
export function warnLog(message: string): void {
  const timestamp = new Date().toISOString();
  console.warn(`[WARN ${timestamp}] ${message}`);
}

/**
 * Logs an error message.
 * @param message The error message
 * @param error Optional error object
 */
export function errorLog(message: string, error?: Error): void {
  const timestamp = new Date().toISOString();
  console.error(`[ERROR ${timestamp}] ${message}`);
  if (error) {
    console.error(error);
  }
}

/**
 * Measures the execution time of a function.
 * @param fn The function to measure
 * @param label A label for the timing measurement
 * @returns The result of the function
 */
export async function measureTime<T>(fn: () => Promise<T>, label: string): Promise<T> {
  const start = Date.now();
  try {
    const result = await fn();
    const end = Date.now();
    debugLog(`Timing - ${label}: ${end - start}ms`);
    return result;
  } catch (error: unknown) {
    const end = Date.now();
    debugLog(`Timing - ${label}: ${end - start}ms (failed)`);
    throw error;
  }
}
