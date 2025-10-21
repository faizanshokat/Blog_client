/**
 * Calculate estimated reading time for content
 * @param content - The text content to analyze
 * @param wordsPerMinute - Average reading speed (default: 200)
 * @returns Object with minutes and text representation
 */
export function calculateReadingTime(
  content: string | undefined | null,
  wordsPerMinute: number = 200
): { minutes: number; text: string } {
  // Handle undefined/null content
  if (!content) {
    return { minutes: 0, text: '0 min read' };
  }
  
  // Remove HTML tags if present
  const plainText = content.replace(/<[^>]*>/g, '');
  
  // Count words
  const words = plainText.trim().split(/\s+/).filter(word => word.length > 0).length;
  
  // Calculate minutes (minimum 1 minute if there's any content)
  const minutes = words > 0 ? Math.ceil(words / wordsPerMinute) : 0;
  
  // Generate text representation
  const text = minutes === 0 ? '0 min read' : minutes === 1 ? '1 min read' : `${minutes} min read`;
  
  return { minutes, text };
}

/**
 * Count words in content
 */
export function countWords(content: string | undefined | null): number {
  // Handle undefined/null content
  if (!content) {
    return 0;
  }
  
  const plainText = content.replace(/<[^>]*>/g, '');
  return plainText.trim().split(/\s+/).filter(word => word.length > 0).length;
}

/**
 * Count characters in content (excluding HTML tags)
 */
export function countCharacters(content: string | undefined | null): number {
  // Handle undefined/null content
  if (!content) {
    return 0;
  }
  
  const plainText = content.replace(/<[^>]*>/g, '');
  return plainText.length;
}
