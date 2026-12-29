import React, { useLayoutEffect, useRef, useState } from 'react';
import { projectsData } from '../../data/projects';
import { WHEEL_QUERY } from './useRotary';

// Clear space kept above and below the text, as a share of the face.
const TOP = 0.075;
const BOTTOM = 0.065;

// Finds the starting height that centres the text in the circle. Lines get
// wider towards the middle, so moving the text also rewraps it.
function centre(face, text) {
  const size = face.clientHeight;
  const bottomAt = (lead) => {
    text.style.paddingTop = `${lead}px`;
    return text.lastElementChild.getBoundingClientRect().bottom
      - face.getBoundingClientRect().top;
  };
  let low = size * TOP;
  if (bottomAt(low) > size * (1 - BOTTOM)) return false;
  let high = size / 2;
  for (let i = 0; i < 9; i += 1) {
    const mid = (low + high) / 2;
    if (bottomAt(mid) + mid > size) high = mid;
    else low = mid;
  }
  bottomAt(low);
  return true;
}

const SkillFace = ({ skill }) => {
  const face = useRef(null);
  const text = useRef(null);
  const [fits, setFits] = useState(true);
  const projects = projectsData.filter(({ id }) => skill.projects?.includes(id));

  useLayoutEffect(() => {
    const el = face.current;
    const measure = () => {
      el.classList.remove('is-overflowing');
      text.current.style.paddingTop = '';
      const ok = window.matchMedia(WHEEL_QUERY).matches || centre(el, text.current);
      if (!ok) {
        text.current.style.paddingTop = '';
        el.classList.add('is-overflowing');
        el.scrollTop = 0;
        if (process.env.NODE_ENV === 'development') {
          console.warn(`"${skill.name}" does not fit a ${el.clientHeight}px dial face.`);
        }
      }
      setFits(ok);
    };
    measure();
    let width = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      measure();
    });
    observer.observe(el);
    let live = true;
    document.fonts?.ready.then(() => live && measure());
    return () => {
      live = false;
      observer.disconnect();
    };
  }, [skill]);

  return (
    <div
      ref={face}
      id="skill-face"
      className={`rotary-face${fits ? '' : ' is-overflowing'}`}
      role="tabpanel"
      aria-labelledby={`skill-tab-${skill.id}`}
      tabIndex={fits ? undefined : 0}
      data-fits={fits}
    >
      <i className="face-edge face-edge-left" aria-hidden="true" />
      <i className="face-edge face-edge-right" aria-hidden="true" />
      <div className="face-text" ref={text} key={skill.id}>
        <h3>{skill.name}</h3>
        {skill.todo ? (
          <p className="skill-todo"><b>To do</b> Description still to write.</p>
        ) : (
          skill.description.split('\n\n').map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))
        )}
        {projects.length > 0 && (
          // TODO: turn these into links once the project pages are redone.
          <ul className="skill-projects" aria-label="Projects">
            {projects.map(({ id, title }) => (
              <li key={id}>{title}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default SkillFace;
