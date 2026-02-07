import { useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for infinite scroll functionality using IntersectionObserver
 *
 * @param {Function} callback - Function to call when the sentinel element is visible
 * @param {boolean} hasMore - Whether there are more items to load
 * @param {boolean} loading - Whether currently loading
 * @returns {Object} { sentinelRef } - Ref to attach to the sentinel element
 */
export const useInfiniteScroll = (callback, hasMore, loading) => {
  const sentinelRef = useRef(null);
  const observerRef = useRef(null);

  /**
   * Memoized callback that handles intersection events
   */
  const handleIntersection = useCallback(
    (entries) => {
      const [entry] = entries;

      // If the sentinel is visible and we have more items to load
      if (entry.isIntersecting && hasMore && !loading) {
        callback();
      }
    },
    [callback, hasMore, loading]
  );

  /**
   * Set up the IntersectionObserver
   */
  useEffect(() => {
    // Create observer instance
    const options = {
      root: null, // Use viewport as root
      rootMargin: '100px', // Start loading 100px before reaching the sentinel
      threshold: 0.1, // Trigger when 10% of sentinel is visible
    };

    observerRef.current = new IntersectionObserver(handleIntersection, options);

    // Start observing the sentinel element
    const currentSentinel = sentinelRef.current;
    if (currentSentinel) {
      observerRef.current.observe(currentSentinel);
    }

    // Cleanup
    return () => {
      if (observerRef.current && currentSentinel) {
        observerRef.current.unobserve(currentSentinel);
      }
    };
  }, [handleIntersection]);

  return { sentinelRef };
};
