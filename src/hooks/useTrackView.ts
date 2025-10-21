import { useEffect, useRef } from 'react';
import { useTrackViewMutation } from '@/redux/api/views/viewsApi';
import { useAppSelector } from '@/redux/hooks';
import { selectUserId } from '@/redux/selectors/auth/auth.selectors';

interface UseTrackViewOptions {
  viewableType: 'post' | 'question';
  viewableId: string;
  enabled?: boolean;
}

export function useTrackView({ viewableType, viewableId, enabled = true }: UseTrackViewOptions) {
  const userId = useAppSelector(selectUserId);
  const [trackView] = useTrackViewMutation();
  const hasTracked = useRef(false);

  useEffect(() => {
    if (!enabled || !viewableId || hasTracked.current) {
      return;
    }

    const trackPostView = async () => {
      try {
        // Check if we've already tracked this view in this session
        const sessionKey = `view_tracked_${viewableType}_${viewableId}`;
        const hasTrackedInSession = sessionStorage.getItem(sessionKey);

        if (hasTrackedInSession) {
          console.log('[useTrackView] Already tracked in this session');
          return;
        }

        // Get IP address (using a simple placeholder for now)
        // In production, you might want to use a service to get the real IP
        let ipAddress = 'unknown';
        try {
          const response = await fetch('https://api.ipify.org?format=json');
          const data = await response.json();
          ipAddress = data.ip;
        } catch (error) {
          console.warn('[useTrackView] Failed to get IP address:', error);
          // Use a fallback or generate a session ID
          ipAddress = `session_${Date.now()}`;
        }

        console.log('[useTrackView] Tracking view:', {
          viewableType,
          viewableId,
          userId,
          ipAddress,
        });

        await trackView({
          viewableType,
          viewableId,
          userId,
          ipAddress,
        }).unwrap();

        // Mark as tracked in session storage
        sessionStorage.setItem(sessionKey, 'true');
        hasTracked.current = true;

        console.log('[useTrackView] View tracked successfully');
      } catch (error) {
        console.error('[useTrackView] Failed to track view:', error);
        // Don't throw error - view tracking failure shouldn't break the page
      }
    };

    // Track view after a short delay to ensure the page has loaded
    const timeoutId = setTimeout(trackPostView, 1000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [viewableType, viewableId, userId, trackView, enabled]);
}
