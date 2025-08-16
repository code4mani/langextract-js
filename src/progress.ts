// Progress reporting utilities for langextract-js

/**
 * A simple progress tracking implementation.
 */
export class ProgressTracker {
  private total: number;
  private current: number;
  private description: string;
  private onProgress: ((current: number, total: number, percentage: number) => void) | null;

  constructor(
    total: number, 
    description: string = 'Processing',
    onProgress: ((current: number, total: number, percentage: number) => void) | null = null
  ) {
    this.total = total;
    this.current = 0;
    this.description = description;
    this.onProgress = onProgress;
  }

  /**
   * Updates the progress.
   * @param increment The amount to increment by
   */
  update(increment: number = 1): void {
    this.current = Math.min(this.current + increment, this.total);
    this.report();
  }

  /**
   * Reports the progress.
   */
  private report(): void {
    const percentage = Math.round((this.current / this.total) * 100);
    
    if (this.onProgress) {
      this.onProgress(this.current, this.total, percentage);
    } else {
      // Default reporting to console
      console.log(`${this.description}: ${percentage}% (${this.current}/${this.total})`);
    }
    
    // Log completion message
    if (this.current === this.total) {
      console.log(`${this.description}: Complete!`);
    }
  }

  /**
   * Finishes the progress tracking.
   */
  finish(): void {
    this.current = this.total;
    this.report();
  }
}

/**
 * Creates a progress tracker for chunking and batch processing.
 * @param total The total number of items to process
 * @param description The description of what is being processed
 * @param onProgress Callback function to handle progress updates
 * @returns A progress tracker instance
 */
export function createProgressTracker(
  total: number, 
  description: string = 'Processing',
  onProgress: ((current: number, total: number, percentage: number) => void) | null = null
): ProgressTracker {
  return new ProgressTracker(total, description, onProgress);
}
