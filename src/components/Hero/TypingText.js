import React, { useEffect, useState } from 'react';

const TYPE = 90;
const DELETE = 45;
const PAUSE = 2000;

// Types and deletes each phrase in turn. Stays on the first one for people who
// have asked their device for less motion.
const TypingText = ({ phrases }) => {
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [{ index, length, deleting }, setState] = useState({ index: 0, length: 0, deleting: false });
  const phrase = phrases[index];

  useEffect(() => {
    if (still) return undefined;
    const full = !deleting && length === phrase.length;
    const wait = full ? PAUSE : deleting ? DELETE : TYPE;
    const timer = setTimeout(() => {
      if (full) setState({ index, length, deleting: true });
      else if (deleting && length === 0) {
        setState({ index: (index + 1) % phrases.length, length: 0, deleting: false });
      } else setState({ index, length: length + (deleting ? -1 : 1), deleting });
    }, wait);
    return () => clearTimeout(timer);
  }, [still, index, length, deleting, phrase, phrases]);

  return (
    <p className="hero-role">
      <span className="visually-hidden">{phrases.join(', ')}</span>
      <span aria-hidden="true">{still ? phrases[0] : phrase.slice(0, length)}</span>
      {!still && <i aria-hidden="true" />}
    </p>
  );
};

export default TypingText;
