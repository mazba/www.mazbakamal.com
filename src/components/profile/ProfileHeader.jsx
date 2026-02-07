import { profileData } from '../../data/profile';

/**
 * Profile header component with name and title
 * Displays name and title without profile image
 */
const ProfileHeader = () => {
  return (
    <div className="flex flex-col items-center md:items-start">
      {/* Name and title */}
      <div className="text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Hello, I'm
        </h1>
        <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
          <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            {profileData.name}
          </span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-600 mt-2 font-medium">
          {profileData.title}
        </p>
      </div>
    </div>
  );
};

export default ProfileHeader;
