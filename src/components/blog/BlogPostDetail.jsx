import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchSinglePost, getCardColorClass } from '../../services/api';
import LoadingSpinner from './LoadingSpinner';

/**
 * Blog post detail page component
 * Displays full content of a single blog post
 *
 * Features:
 * - Fetches post data based on URL parameter
 * - Loading and error states
 * - Back navigation
 * - Responsive layout
 *
 * TODO: Add SEO meta tags (react-helmet)
 * TODO: Add social sharing buttons
 * TODO: Add comments section
 * TODO: Add related posts section
 * TODO: Add reading time estimate
 */
const BlogPostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch post data on component mount or when ID changes
   */
  useEffect(() => {
    const loadPost = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchSinglePost(id);
        setPost(data);
      } catch (err) {
        setError(err.message || 'Failed to load post');
        console.error('Error fetching post:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [id]);

  /**
   * Loading state
   */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  /**
   * Error state
   */
  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Post Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            {error || 'The post you are looking for does not exist.'}
          </p>
          <Link
            to="/"
            className="inline-block px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const colorClass = getCardColorClass(post.color);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2 text-sm"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        {/* Post header */}
        <article className={`${colorClass} rounded-lg p-8 md:p-12 shadow-lg mb-8`}>
          {/* Decorative dots */}
          <div className="flex gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
            <div className="w-3 h-3 rounded-full bg-gray-300"></div>
            <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {post.title}
          </h1>

          {/* Meta information */}
          <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm mb-6">
            {post.date && (
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            )}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white/60 text-gray-700 text-sm rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </article>

        {/* Post content */}
        <div className="bg-white rounded-lg p-8 md:p-12 shadow-md">
          <div className="prose prose-lg max-w-none">
            {/* Full content - would be markdown in production */}
            <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {post.fullContent || post.description}
            </div>
          </div>

          {/* TODO: Add markdown renderer for rich content */}
          {/* TODO: Add code syntax highlighting */}
        </div>

        {/* Placeholder sections for future enhancements */}

        {/* TODO: Related posts section */}
        {/*
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Related Posts</h2>
          <div className="grid md:grid-cols-3 gap-6">
            // Related posts cards
          </div>
        </div>
        */}

        {/* TODO: Comments section */}
        {/*
        <div className="mt-12 bg-white rounded-lg p-8 shadow-md">
          <h2 className="text-2xl font-bold mb-6">Comments</h2>
          // Comments component
        </div>
        */}

        {/* TODO: Share buttons */}
        {/*
        <div className="mt-8 flex gap-4">
          <button>Share on Twitter</button>
          <button>Share on LinkedIn</button>
        </div>
        */}
      </div>
    </div>
  );
};

export default BlogPostDetail;
