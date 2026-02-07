import mockPosts from '../data/mockPosts.json';

// Configuration
const POSTS_PER_PAGE = 5;
const API_DELAY = 800; // Simulate network latency

/**
 * Simulates fetching blog posts with pagination
 *
 * TODO: Replace this with real API calls when backend is ready
 * Example:
 * - Replace mock data with: fetch(`${API_BASE_URL}/posts?page=${page}&limit=${limit}`)
 * - Add authentication headers if needed
 * - Handle API-specific error responses
 *
 * @param {number} page - Page number (0-indexed)
 * @param {number} limit - Number of posts per page
 * @returns {Promise<{posts: Array, hasMore: boolean, total: number}>}
 */
export const fetchBlogPosts = async (page = 0, limit = POSTS_PER_PAGE) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, API_DELAY));

  // Calculate pagination
  const startIndex = page * limit;
  const endIndex = startIndex + limit;

  // Slice the data
  const posts = mockPosts.slice(startIndex, endIndex);
  const hasMore = endIndex < mockPosts.length;
  const total = mockPosts.length;

  // Simulate occasional API errors (5% chance)
  // TODO: Remove this simulation in production
  if (Math.random() < 0.05) {
    throw new Error('Failed to fetch posts');
  }

  return {
    posts,
    hasMore,
    total,
    currentPage: page,
  };
};

/**
 * Get the color class for a blog post card
 * Maps color strings from the API to Tailwind classes
 */
export const getCardColorClass = (color) => {
  const colorMap = {
    yellow: 'bg-card-yellow',
    green: 'bg-card-green',
    orange: 'bg-card-orange',
    pink: 'bg-card-pink',
  };

  return colorMap[color] || 'bg-gray-100';
};

/**
 * Simulates fetching a single blog post by ID
 *
 * TODO: Replace with real API call when backend is ready
 * Example: fetch(`${API_BASE_URL}/posts/${id}`)
 *
 * @param {number|string} id - Post ID
 * @returns {Promise<Object|null>} - Post object or null if not found
 */
export const fetchSinglePost = async (id) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, API_DELAY));

  // Convert id to number for comparison
  const numericId = parseInt(id, 10);

  // Find post by ID
  const post = mockPosts.find(p => p.id === numericId);

  if (!post) {
    throw new Error(`Post with ID ${id} not found`);
  }

  // In a real implementation, this would include more details
  // like full content, author info, comments, etc.
  return {
    ...post,
    // TODO: Add full content field when connected to real API
    fullContent: generateMockContent(post),
  };
};

/**
 * Helper: Generates mock full content for blog post detail page
 * TODO: Remove when connected to real API
 */
const generateMockContent = (post) => {
  return `
## Introduction

${post.description}

## Main Content

This is where the full blog post content would appear. In a production environment, this would be fetched from your CMS or API endpoint.

### Key Points

- **Point 1**: Detailed explanation of the first concept
- **Point 2**: Further elaboration on the topic
- **Point 3**: Additional insights and examples

### Code Example

\`\`\`javascript
// Example code snippet
const example = () => {
  console.log('This is a sample code block');
};
\`\`\`

## Conclusion

Thank you for reading! This is a placeholder for the actual blog post content.

---

*Published on ${new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })}*
  `.trim();
};

// TODO: Add more API endpoints as needed
// export const fetchCategories = async () => { ... }
// export const searchPosts = async (query) => { ... }
// export const fetchRelatedPosts = async (postId) => { ... }
