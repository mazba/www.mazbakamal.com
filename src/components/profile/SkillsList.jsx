import { profileData } from '../../data/profile';

/**
 * Intro section component
 * Renders a bold heading with decorated keywords and a descriptive paragraph
 * Inspired by modern developer portfolio intros (see reference: intro sample.png)
 *
 * Heading uses a data-driven approach:
 * - Each piece is either plain "text" (rendered bold) or a "highlight" (decorated keyword)
 * - Highlights get custom color + wavy underline decoration via Tailwind classes
 */
const SkillsList = () => {
  const { heading, paragraph } = profileData.intro;

  return (
    <div className="space-y-5">
      {/* Bold heading with decorated keywords */}
      <h3 className="text-2xl md:text-3xl font-extrabold italic text-gray-900 leading-snug">
        {heading.map((part, i) =>
          part.type === 'highlight' ? (
            <span key={i} className={`${part.color} ${part.decoration}`}>
              {part.value}
            </span>
          ) : (
            <span key={i}>{part.value}</span>
          )
        )}
      </h3>

      {/* Descriptive paragraph */}
      <p className="text-gray-600 text-sm leading-relaxed">
        {paragraph}
      </p>
    </div>
  );
};

export default SkillsList;
