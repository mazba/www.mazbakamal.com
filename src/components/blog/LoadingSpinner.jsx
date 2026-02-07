/**
 * Loading spinner component
 * Displays an animated loading indicator with accessible text
 */
const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      {/* Spinning circle */}
      <div
        className="w-10 h-10 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"
        role="status"
        aria-label="Loading"
      ></div>

      {/* Loading text */}
      <p className="text-gray-500 text-sm">Loading more posts...</p>
    </div>
  );
};

export default LoadingSpinner;
