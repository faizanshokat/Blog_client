import { useEffect, useRef, useCallback } from 'react';

interface UseAutoSaveOptions<T> {
  data: T;
  onSave: (data: T) => void | Promise<void>;
  interval?: number;
  enabled?: boolean;
}

/**
 * Hook to automatically save data at regular intervals
 * @param options - Configuration options
 * @returns Object with manual save function and saving state
 */
export function useAutoSave<T>({
  data,
  onSave,
  interval = 30000, // 30 seconds
  enabled = true,
}: UseAutoSaveOptions<T>) {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastSavedRef = useRef<T>(data);
  const isSavingRef = useRef(false);

  const save = useCallback(async () => {
    if (isSavingRef.current) return;
    
    isSavingRef.current = true;
    try {
      await onSave(data);
      lastSavedRef.current = data;
    } finally {
      isSavingRef.current = false;
    }
  }, [data, onSave]);

  useEffect(() => {
    if (!enabled) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Check if data has changed
    const hasChanged = JSON.stringify(data) !== JSON.stringify(lastSavedRef.current);
    
    if (hasChanged && !isSavingRef.current) {
      intervalRef.current = setInterval(() => {
        save();
      }, interval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [data, interval, enabled, save]);

  return { save, isSaving: isSavingRef.current };
}
