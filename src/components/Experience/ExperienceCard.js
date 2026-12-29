import React from 'react';

const paragraphs = (text) => text.split('\n\n').map((paragraph) => (
  <p key={paragraph}>{paragraph}</p>
));

const ExperienceCard = ({ experience }) => (
  <li className="experience-card">
    <header>
      {experience.logo && <img src={experience.logo} alt="" />}
      <div>
        <h4>{experience.company}</h4>
        {experience.position && <p className="position">{experience.position}</p>}
        <p className="period">{experience.period}</p>
      </div>
    </header>

    {experience.description && paragraphs(experience.description)}

    {experience.highlights && (
      <ul className="experience-highlights">
        {experience.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    )}

    {experience.projects && (
      <div className="experience-projects">
        {experience.projects.map((project) => (
          <details key={project.id}>
            <summary>
              <span>
                {project.title}
                <small className="role">{project.role}</small>
                <small>{project.period}</small>
              </span>
            </summary>
            {paragraphs(project.description)}
          </details>
        ))}
      </div>
    )}
  </li>
);

export default ExperienceCard;
