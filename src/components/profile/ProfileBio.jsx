import { profileData } from '../../data/profile';
import { useTypewriter } from '../../hooks/useTypewriter';

/**
 * Profile bio component with typewriter animation
 * Cycles through multiple bio texts with typing/deleting effect
 * Animation is subtle and professional - slow typing speed, smooth transitions
 */
const ProfileBio = () => {
  // Use typewriter hook with rotating bio texts
  const displayText = useTypewriter(
    profileData.bioTexts,
    80,   // typing speed: 80ms per character (subtle, readable)
    50,   // deleting speed: 50ms per character (slightly faster delete)
    2500  // pause duration: 2.5 seconds after completing text
  );

  return (
    <div className="text-center md:text-left">
      <p className="text-gray-700 text-lg leading-relaxed min-h-[3.5rem] flex items-center justify-center md:justify-start">
        {/* Animated text with cursor */}
        <span>
          {displayText}
          {/* Blinking cursor indicator */}
          <span className="inline-block w-0.5 h-5 ml-1 bg-gray-700 animate-pulse"></span>
        </span>
      </p>
    </div>
  );
};

export default ProfileBio;
