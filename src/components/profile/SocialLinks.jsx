import { profileData } from '../../data/profile';

/**
 * Redesigned contact & social links component
 * Modern, minimal aesthetic with clean text-based links
 * Prioritizes clarity and accessibility over flashy effects
 *
 * Design rationale:
 * - Simple underline style for timeless, professional look
 * - Email prominently featured for direct contact
 * - Subtle hover effects maintain elegance
 * - No buttons or heavy UI elements - just clean typography
 */
const SocialLinks = () => {
  return (
    <div className="flex flex-col items-center md:items-start space-y-4">
      {/* Section header */}
      <h3 className="text-lg font-semibold text-gray-900">
        Let's Connect
      </h3>

      {/* Email contact (primary) */}
      {profileData.contact?.email && (
        <div>
          <a
            href={`mailto:${profileData.contact.email}`}
            className="text-gray-600 hover:text-gray-900 transition-colors text-base underline decoration-gray-300 hover:decoration-gray-900 underline-offset-4"
          >
            {profileData.contact.email}
          </a>
        </div>
      )}

      {/* Social links (secondary) */}
      <div className="flex flex-wrap gap-4 text-sm">
        {profileData.social.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900 transition-colors hover:underline decoration-gray-300 underline-offset-4"
            aria-label={`Visit my ${link.name} profile`}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Optional: Location indicator */}
      {profileData.contact?.location && (
        <p className="text-sm text-gray-500 italic">
          Based in {profileData.contact.location}
        </p>
      )}

      {/* TODO: Consider adding a simple contact form in a modal */}
      {/* TODO: Add option to copy email to clipboard on click */}
    </div>
  );
};

export default SocialLinks;
