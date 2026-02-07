import { Link } from 'react-router-dom';
import { getCardColorClass } from '../../services/api';

/**
 * Individual blog post card component
 * Displays post title, description, tags, and date
 * Clickable card navigates to full post detail page
 *
 * @param {Object} post - Blog post data
 * @param {string} post.id - Unique post ID
 * @param {string} post.title - Post title
 * @param {string} post.description - Post description/excerpt
 * @param {string[]} post.tags - Array of tag strings
 * @param {string} post.color - Card background color
 * @param {string} post.date - Post publication date
 */
const BlogPost = ({ post }) => {
  const colorClass = getCardColorClass(post.color);

  return (
    <Link to={`/post/${post.id}`} className="block">
      <article
        className={`${colorClass} rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer group`}
      >
        {/* Decorative dots (inspired by reference image) */}
        <div className="flex gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
          <div className="w-3 h-3 rounded-full bg-gray-300"></div>
        </div>

        {/* Post content */}
        <div className="space-y-3">
          {/* Title with hover effect */}
          <h2 className="text-2xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">
            {post.title}
          </h2>

          {/* Description (truncated for card view) */}
          <p className="text-gray-700 leading-relaxed line-clamp-3">
            {post.description}
          </p>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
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

          {/* Date and read more indicator */}
          <div className="flex items-center justify-between pt-2">
            {post.date && (
              <p className="text-gray-500 text-sm">
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            )}

            {/* Read more arrow (appears on hover) */}
            <span className="text-gray-600 text-sm font-medium group-hover:text-gray-900 transition-colors flex items-center gap-1">
              Read more
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>

        {/* TODO: Add like/bookmark functionality */}
        {/* TODO: Add reading time estimate */}
      </article>
    </Link>
  );
};

export default BlogPost;
