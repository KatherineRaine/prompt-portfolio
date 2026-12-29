import React, { useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { skillsData } from '../../data/skills';
import SkillFace from './SkillFace';
import useRotary from './useRotary';
import './Skills.scss';

const Skills = () => {
  const { ref, active, dragging, select, handlers } = useRotary(skillsData.length);
  const tabs = useRef([]);

  const onKeyDown = (event) => {
    const last = skillsData.length - 1;
    const next = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: last
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = (next + skillsData.length) % skillsData.length;
    select(index);
    tabs.current[index].focus({ preventScroll: true });
  };

  return (
    <div className="skills-rotary">
      <header className="rotary-header">
        <h2>My Skills</h2>
        <span className="rotary-arrow" aria-hidden="true" />
      </header>

      <div className="rotary-stage">
        <div
          ref={ref}
          className={`rotary${dragging ? ' is-dragging' : ''}`}
          style={{ '--panel-ratio': 2 * Math.tan(Math.PI / skillsData.length) }}
          {...handlers}
        >
          <div
            className="rotary-ring"
            role="tablist"
            aria-label="Skills"
            onKeyDown={onKeyDown}
          >
            {skillsData.map((skill, index) => (
              <button
                key={skill.id}
                ref={(el) => { tabs.current[index] = el; }}
                id={`skill-tab-${skill.id}`}
                type="button"
                role="tab"
                className={`rotary-icon${skill.todo ? ' is-todo' : ''}${Array.isArray(skill.icon) ? ' is-pair' : ''}`}
                style={{ '--at': `${(index * 360) / skillsData.length}deg` }}
                aria-selected={index === active}
                aria-controls="skill-face"
                aria-label={skill.name}
                data-name={skill.name}
                tabIndex={index === active ? 0 : -1}
                onClick={() => select(index)}
              >
                {[].concat(skill.icon).map((icon) => (
                  <FontAwesomeIcon key={icon.iconName} icon={icon} />
                ))}
              </button>
            ))}
          </div>
        </div>

        <SkillFace skill={skillsData[active]} />
      </div>
    </div>
  );
};

export default Skills;
