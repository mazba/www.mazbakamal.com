import ProfileHeader from '../profile/ProfileHeader';
import ProfileBio from '../profile/ProfileBio';
import SkillsList from '../profile/SkillsList';
import SocialLinks from '../profile/SocialLinks';

/**
 * Profile sidebar component containing all profile-related information
 * Displays: header (photo + name), bio, skills, and social links
 */
const ProfileSidebar = () => {
  return (
    <div className="p-8 md:p-12 flex flex-col h-full">
      {/* Profile header with photo and name */}
      <ProfileHeader />

      {/* Bio section */}
      <div className="mt-8">
        <ProfileBio />
      </div>

      {/* Skills grid */}
      <div className="mt-8">
        <SkillsList />
      </div>

      {/* Social links */}
      <div className="mt-auto pt-8">
        <SocialLinks />
      </div>
    </div>
  );
};

export default ProfileSidebar;
