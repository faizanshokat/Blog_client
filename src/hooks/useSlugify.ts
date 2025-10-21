import { useEffect, useState } from 'react';
import { generateSlug } from '@/utils/slugify';
import { useDebounce } from './useDebounce';

/**
 * Hook to automatically generate slug from title
 * @param title - The title to generate slug from
 * @param delay - Debounce delay in milliseconds
 * @returns Generated slug
 */
export function useSlugify(title: string, delay: number = 500): string {
  const [slug, setSlug] = useState<string>('');
  const debouncedTitle = useDebounce(title, delay);

  useEffect(() => {
    if (debouncedTitle) {
      setSlug(generateSlug(debouncedTitle));
    } else {
      setSlug('');
    }
  }, [debouncedTitle]);

  return slug;
}
