import { useBlogPosts } from '../../hooks/useBlogPosts';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';
import BlogPost from './BlogPost';
import LoadingSpinner from './LoadingSpinner';

/**
 * Blog feed component with infinite scroll
 * Handles loading states, error states, and empty states
 */
const BlogFeed = () => {
  // Fetch blog posts with pagination
  const { posts, loading, error, hasMore, loadMore } = useBlogPosts();

  // Set up infinite scroll
  const { sentinelRef } = useInfiniteScroll(loadMore, hasMore, loading);

  /**
   * Error state
   */
  if (error && posts.length === 0) {
    return (
      <div className="p-8 text-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
          <p className="text-red-800 font-medium">Error loading posts</p>
          <p className="text-red-600 text-sm mt-2">{error}</p>
          <button
            onClick={loadMore}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      {/* Posts list */}
      <div className="space-y-6">
        {posts.map((post) => (
          <BlogPost key={post.id} post={post} />
        ))}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="py-8">
          <LoadingSpinner />
        </div>
      )}

      {/* Infinite scroll sentinel element */}
      {hasMore && !loading && (
        <div ref={sentinelRef} className="h-20" aria-hidden="true" />
      )}

      {/* End of list message */}
      {!hasMore && posts.length > 0 && (
        <div className="py-8 text-center">
          <p className="text-gray-500 text-sm">
            You've reached the end of the feed!
          </p>
        </div>
      )}

      {/* Empty state (no posts at all) */}
      {!loading && posts.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-gray-500 text-lg">No posts available</p>
        </div>
      )}
    </div>
  );
};

export default BlogFeed;
