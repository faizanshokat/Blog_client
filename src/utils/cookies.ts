/**
 * Cookie utility functions for managing authentication tokens
 */

export const cookies = {
  /**
   * Set a cookie with the given name, value, and expiration days
   */
  set: (name: string, value: string, days: number = 7): void => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }
    
    try {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      const expires = `expires=${date.toUTCString()}`;
      const secure = window.location.protocol === 'https:' ? '; Secure' : '';
      const sameSite = '; SameSite=Lax';
      
      document.cookie = `${name}=${value}; ${expires}; path=/${secure}${sameSite}`;
    } catch (error) {
      console.error(`[Cookies] Failed to set cookie '${name}':`, error);
    }
  },

  /**
   * Get a cookie by name
   */
  get: (name: string): string | null => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return null;
    }
    
    try {
      const nameEQ = `${name}=`;
      const cookies = document.cookie.split(';');
      
      for (let cookie of cookies) {
        cookie = cookie.trim();
        if (cookie.indexOf(nameEQ) === 0) {
          return cookie.substring(nameEQ.length);
        }
      }
      return null;
    } catch (error) {
      console.error(`[Cookies] Failed to get cookie '${name}':`, error);
      return null;
    }
  },

  /**
   * Delete a cookie by name
   */
  delete: (name: string): void => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }
    
    try {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    } catch (error) {
      console.error(`[Cookies] Failed to delete cookie '${name}':`, error);
    }
  },

  /**
   * Set authentication tokens in cookies
   */
  setAuthTokens: (accessToken: string, refreshToken: string): void => {
    cookies.set('accessToken', accessToken, 1); // 1 day for access token
    cookies.set('refreshToken', refreshToken, 7); // 7 days for refresh token
  },

  /**
   * Get access token from cookie
   */
  getAccessToken: (): string | null => {
    return cookies.get('accessToken');
  },

  /**
   * Get refresh token from cookie
   */
  getRefreshToken: (): string | null => {
    return cookies.get('refreshToken');
  },

  /**
   * Clear all auth tokens from cookies
   */
  clearAuthTokens: (): void => {
    cookies.delete('accessToken');
    cookies.delete('refreshToken');
  },
};
