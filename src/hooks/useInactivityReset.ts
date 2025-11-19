import { useEffect, useCallback, useRef } from 'react';
import { INACTIVITY_TIMEOUT_MS } from '../types/constants';

/**
 * Custom hook to detect inactivity and trigger reset callback
 * @param onReset Callback function to execute after inactivity timeout
 */
export function useInactivityReset(onReset: () => void): void {
  const timeoutRef = useRef<number | null>(null);

  const resetTimeout = useCallback(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set new timeout
    timeoutRef.current = window.setTimeout(() => {
      console.log('⏱️ Inactivity timeout reached, resetting...');
      onReset();
    }, INACTIVITY_TIMEOUT_MS);
  }, [onReset]);

  useEffect(() => {
    // Event types to detect activity
    const events = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
      'click'
    ];

    // Reset timeout on any activity
    events.forEach((event) => {
      document.addEventListener(event, resetTimeout, true);
    });

    // Initialize timeout
    resetTimeout();

    // Cleanup
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      events.forEach((event) => {
        document.removeEventListener(event, resetTimeout, true);
      });
    };
  }, [resetTimeout]);
}
