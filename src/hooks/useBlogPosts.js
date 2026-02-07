import { useState, useEffect, useCallback } from 'react';
import { fetchBlogPosts } from '../services/api';

/**
 * Custom hook for fetching blog posts with infinite scroll support
 * Uses manual state management instead of SWR for learning purposes
 *
 * TODO: Consider replacing with SWR for production:
 * - Automatic caching and revalidation
 * - Deduplication of requests
 * - Better error retry logic
 *
 * @returns {Object} { posts, loading, error, hasMore, loadMore }
 */
export const useBlogPosts = () => {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  /**
   * Fetches the next page of posts
   * Appends new posts to the existing list
   */
  const loadMore = useCallback(async () => {
    // Prevent loading if already loading or no more posts
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetchBlogPosts(page);

      // Append new posts to existing posts
      setPosts(prevPosts => [...prevPosts, ...response.posts]);
      setHasMore(response.hasMore);
      setPage(prevPage => prevPage + 1);
    } catch (err) {
      setError(err.message || 'Failed to load posts');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore]);

  /**
   * Load initial posts on mount
   */
  useEffect(() => {
    loadMore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount

  return {
    posts,
    loading,
    error,
    hasMore,
    loadMore,
  };
};
