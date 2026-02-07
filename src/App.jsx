import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BlogPostDetail from './components/blog/BlogPostDetail';

/**
 * Root App component with routing
 *
 * Routes:
 * - /          : Home page with profile sidebar and blog feed
 * - /post/:id  : Individual blog post detail page
 *
 * Routing strategy:
 * - Using React Router v6 with BrowserRouter
 * - Simple, flat route structure for easy maintenance
 * - Each route maps to a clear component responsibility
 *
 * TODO: Add 404 Not Found page
 * TODO: Add scroll-to-top on route change
 * TODO: Consider adding route-based code splitting with React.lazy()
 */
function App() {
  return (
    <Router>
      <Routes>
        {/* Home page: profile + blog feed */}
        <Route path="/" element={<HomePage />} />

        {/* Blog post detail page */}
        <Route path="/post/:id" element={<BlogPostDetail />} />

        {/* TODO: Add 404 catch-all route */}
        {/* <Route path="*" element={<NotFoundPage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
