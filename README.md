# Mazba Kamal - Portfolio Website

A modern, clean developer portfolio website built with React 18, Vite, and Tailwind CSS. Features a two-column layout with a fixed profile sidebar and an infinite-scrolling blog feed.

## Features

- **Modern Stack**: React 18, Vite, Tailwind CSS 3
- **Two-Column Layout**: Fixed profile sidebar + scrollable blog feed
- **Infinite Scroll**: Smooth, performant blog post loading
- **Responsive Design**: Mobile-first, works on all screen sizes
- **Clean Architecture**: Organized components, hooks, and services
- **Easy to Extend**: Well-documented code with TODO comments
- **Mock API Ready**: Easy to replace with real API endpoints

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Layout.jsx              # Main two-column layout
│   │   └── ProfileSidebar.jsx      # Left sidebar container
│   ├── profile/
│   │   ├── ProfileHeader.jsx       # Photo, name, title
│   │   ├── ProfileBio.jsx          # Bio description
│   │   ├── SkillsList.jsx          # Tech stack grid
│   │   └── SocialLinks.jsx         # Social media links
│   ├── blog/
│   │   ├── BlogFeed.jsx            # Infinite scroll container
│   │   ├── BlogPost.jsx            # Individual post card
│   │   └── LoadingSpinner.jsx      # Loading indicator
│   └── common/
│       └── [future common components]
│
├── hooks/
│   ├── useBlogPosts.js             # Data fetching hook
│   └── useInfiniteScroll.js        # Infinite scroll logic
│
├── services/
│   └── api.js                      # Mock API (replace with real API)
│
├── data/
│   ├── profile.js                  # Static profile data
│   └── mockPosts.json              # Mock blog posts
│
├── App.jsx                         # Root component
├── main.jsx                        # Entry point
└── index.css                       # Tailwind imports
```

## Architecture Decisions

### Why These Libraries?

1. **React 18**
   - Concurrent rendering features
   - Automatic batching for better performance
   - Modern hooks API
   - Industry standard with huge ecosystem

2. **Vite**
   - Lightning-fast dev server (instant HMR)
   - No legacy OpenSSL issues
   - Optimized production builds
   - Better DX than Create React App

3. **Tailwind CSS 3**
   - JIT compiler for smaller bundle
   - Utility-first approach for rapid development
   - Easy to maintain and customize
   - No CSS-in-JS overhead

4. **Manual State Management** (instead of SWR/React Query)
   - Educational: shows how infinite scroll works
   - Lightweight: no extra dependencies
   - Easy to understand: plain React hooks
   - TODO: Consider SWR for production (see `useBlogPosts.js`)

5. **Native IntersectionObserver** (instead of libraries)
   - Modern browser API (no polyfill needed)
   - More performant than scroll listeners
   - Clean hooks-based implementation

## Customization Guide

### 1. Update Profile Data

Edit `src/data/profile.js`:

```javascript
export const profileData = {
  name: "Your Name",
  title: "Your Title",
  bio: "Your bio...",
  image: { src: "/path/to/image.png", alt: "Your Name" },
  social: [
    { name: "GitHub", url: "https://github.com/yourusername", icon: "github" },
    // Add more social links...
  ],
  skills: [
    { name: "React", icon: "/path/to/icon.png" },
    // Add more skills...
  ],
};
```

### 2. Replace Mock API with Real API

Edit `src/services/api.js`:

```javascript
// Before (mock)
export const fetchBlogPosts = async (page = 0, limit = 5) => {
  // Returns mock data from JSON file
};

// After (real API)
export const fetchBlogPosts = async (page = 0, limit = 5) => {
  const response = await fetch(
    `https://api.yourdomain.com/posts?page=${page}&limit=${limit}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }

  const data = await response.json();

  return {
    posts: data.posts,
    hasMore: data.hasMore,
    total: data.total,
    currentPage: page,
  };
};
```

### 3. Customize Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'card-yellow': '#YOUR_COLOR',
      'card-green': '#YOUR_COLOR',
      // Add more colors...
    },
  },
},
```

### 4. Add New Features

The codebase includes TODO comments throughout for planned enhancements:

- **BlogPost.jsx**: Add click handlers, read more buttons, like/bookmark
- **SocialLinks.jsx**: Add icon library (react-icons)
- **SkillsList.jsx**: Add skill levels or categories
- **useBlogPosts.js**: Consider upgrading to SWR/React Query
- **api.js**: Add more endpoints (search, categories, single post)

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Deploy to GitHub Pages

1. Update `vite.config.js`:

```javascript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
});
```

2. Build and deploy:

```bash
npm run build
# Use gh-pages package or manually push dist/ folder
```

## Performance Optimizations

- ✅ Code splitting with Vite
- ✅ Lazy loading images (with error fallbacks)
- ✅ Intersection Observer for infinite scroll
- ✅ Optimized re-renders with useCallback
- ✅ Tailwind JIT for minimal CSS bundle
- 🔄 TODO: Add image optimization (next/image equivalent)
- 🔄 TODO: Add React.lazy() for route-based splitting
- 🔄 TODO: Add service worker for offline support

## Browser Support

- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- iOS Safari: 12+
- Chrome Android: Latest

## Troubleshooting

### Port 3000 already in use

```bash
# Change port in vite.config.js
server: {
  port: 3001,
}
```

### Images not loading

- Check image paths in `public/` folder
- Update paths in `src/data/profile.js`
- Ensure images are in the correct location

### Infinite scroll not working

- Check browser console for errors
- Verify IntersectionObserver is supported
- Check network tab for API errors

## License

MIT

## Author

Mazba Kamal - [GitHub](https://github.com/mazbakamal)

---

**Note**: This is a modernized portfolio built with best practices. The codebase is intentionally clean and well-documented to serve as both a portfolio and a learning resource.
