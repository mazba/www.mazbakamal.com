import ProfileSidebar from './ProfileSidebar';
import BlogFeed from '../blog/BlogFeed';

/**
 * Main two-column layout component
 * Left: Fixed profile sidebar (40% on desktop) with flipped background image
 * Right: Scrollable blog feed (60% on desktop)
 */
const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Container with two-column layout */}
      <div className="flex flex-col md:flex-row">
        {/* Left Column: Profile Sidebar (fixed on desktop) with flipped background image */}
        <aside className="w-full md:w-2/5 md:fixed md:top-0 md:left-0 md:h-screen md:overflow-y-auto bg-white relative">
          {/* Background image - horizontally flipped */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(/mazba-kamal-photo.jpeg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              opacity: 0.08,
              filter: 'grayscale(100%)',
              transform: 'scaleX(-1)',
              zIndex: 0
            }}
            aria-hidden="true"
          />

          {/* Content overlay */}
          <div className="relative z-10">
            <ProfileSidebar />
          </div>
        </aside>

        {/* Right Column: Blog Feed (scrollable) - no background */}
        <main className="w-full md:w-3/5 md:ml-auto">
          <BlogFeed />
        </main>
      </div>
    </div>
  );
};

export default Layout;
