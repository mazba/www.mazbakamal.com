/**
 * Application-wide constants
 * Centralized configuration for easy maintenance
 */

// API Configuration
// TODO: Replace with environment variables in production
export const API_CONFIG = {
  BASE_URL: process.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  TIMEOUT: 10000, // 10 seconds
};

// Pagination
export const PAGINATION = {
  POSTS_PER_PAGE: 5,
  INITIAL_PAGE: 0,
};

// Infinite Scroll
export const SCROLL_CONFIG = {
  ROOT_MARGIN: '100px', // Load before reaching bottom
  THRESHOLD: 0.1, // 10% visibility
};

// Animation Delays (milliseconds)
export const ANIMATION = {
  API_DELAY: 800, // Simulated network delay
  TRANSITION_DURATION: 300,
};

// Routes (for future navigation)
// TODO: Add when implementing routing
export const ROUTES = {
  HOME: '/',
  BLOG: '/blog',
  PROJECTS: '/projects',
  CONTACT: '/contact',
};

// External Links
export const EXTERNAL_LINKS = {
  GITHUB: 'https://github.com/mazbakamal',
  TWITTER: 'https://twitter.com/mazbakamal',
  LINKEDIN: 'https://linkedin.com/in/mazbakamal',
};

// Color Palette (matches Tailwind config)
export const COLORS = {
  CARD_YELLOW: 'yellow',
  CARD_GREEN: 'green',
  CARD_ORANGE: 'orange',
  CARD_PINK: 'pink',
};
