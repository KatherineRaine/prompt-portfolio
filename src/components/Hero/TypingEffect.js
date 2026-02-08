import React, { useState, useEffect } from 'react';

const TypingEffect = ({ texts, typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      const timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseDuration);
      return () => clearTimeout(timeout);
    }

    const currentText = texts[textIndex];
    const shouldFinishDeleting = isDeleting && displayedText === '';
    const shouldFinishTyping = !isDeleting && displayedText === currentText;

    if (shouldFinishDeleting) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    if (shouldFinishTyping) {
      setIsPaused(true);
      return;
    }

    const timeout = setTimeout(
      () => {
        setDisplayedText((prev) =>
          isDeleting
            ? currentText.substring(0, prev.length - 1)
            : currentText.substring(0, prev.length + 1)
        );
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [displayedText, textIndex, isDeleting, isPaused, texts, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className="typing-text">
      {displayedText}
      <span className="cursor">|</span>
    </span>
  );
};

export default TypingEffect;
