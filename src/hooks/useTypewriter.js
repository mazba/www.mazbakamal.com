import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for typewriter animation effect
 * Cycles through multiple text strings with typing and deleting animations
 *
 * @param {string[]} texts - Array of text strings to cycle through
 * @param {number} typingSpeed - Milliseconds per character when typing (default: 80)
 * @param {number} deletingSpeed - Milliseconds per character when deleting (default: 50)
 * @param {number} pauseDuration - Pause duration after completing a text (default: 2000)
 * @returns {string} - Current displayed text
 */
export const useTypewriter = (
  texts = [],
  typingSpeed = 80,
  deletingSpeed = 50,
  pauseDuration = 2000
) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    // Guard: ensure texts array is not empty
    if (!texts || texts.length === 0) {
      return;
    }

    const currentText = texts[currentIndex];

    /**
     * Main animation logic
     * Handles typing, deleting, and pausing states
     */
    const animate = () => {
      // Pause state: wait before deleting
      if (isPaused) {
        timeoutRef.current = setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, pauseDuration);
        return;
      }

      // Deleting state: remove characters
      if (isDeleting) {
        if (displayText.length === 0) {
          // Finished deleting, move to next text
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        } else {
          // Delete one character
          timeoutRef.current = setTimeout(() => {
            setDisplayText(currentText.substring(0, displayText.length - 1));
          }, deletingSpeed);
        }
        return;
      }

      // Typing state: add characters
      if (displayText.length < currentText.length) {
        // Type one character
        timeoutRef.current = setTimeout(() => {
          setDisplayText(currentText.substring(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        // Finished typing, pause before deleting
        setIsPaused(true);
      }
    };

    animate();

    // Cleanup timeout on unmount or state change
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [
    texts,
    currentIndex,
    displayText,
    isDeleting,
    isPaused,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ]);

  return displayText;
};
