import React, { useRef } from 'react';
import playNote from './playNote';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Each letter pops and takes a random bright colour on hover, as on the original
// site, and plays its own note when clicked.
const PlayfulName = ({ name }) => {
  const hue = useRef(0);

  // The inner span moves; the outer one stays put so the hover doesn't flicker.
  const pop = (letter, lift, size) => {
    // At least 60 degrees round the wheel from the last colour.
    hue.current = (hue.current + 60 + Math.random() * 240) % 360;
    letter.style.color = `hsl(${hue.current}, 95%, 72%)`;
    if (calm()) return;
    letter.animate(
      [
        { transform: 'none' },
        { transform: `translateY(${-lift}em) scale(${size})`, offset: 0.45 },
        { transform: 'none' }
      ],
      { duration: 250, easing: 'ease-in-out' }
    );
  };

  const words = name.split(' ');
  let count = 0;

  return (
    <span className="playful-name">
      <span className="visually-hidden">{name}</span>
      {words.map((word) => (
        <span className="word" aria-hidden="true" key={word}>
          {[...word].map((char) => {
            const index = count;
            count += 1;
            return (
              <span
                className="letter"
                key={index}
                onPointerEnter={(event) => pop(event.currentTarget.firstChild, 0.07, 1.08)}
                onPointerLeave={(event) => { event.currentTarget.firstChild.style.color = ''; }}
                onClick={(event) => {
                  const letter = event.currentTarget.firstChild;
                  pop(letter, 0.14, 1.16);
                  playNote(index);
                  // A finger never "leaves", so touch screens fade it here.
                  if (window.matchMedia('(hover: none)').matches) {
                    setTimeout(() => { letter.style.color = ''; }, 500);
                  }
                }}
              >
                <span>{char}</span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
};

export default PlayfulName;
