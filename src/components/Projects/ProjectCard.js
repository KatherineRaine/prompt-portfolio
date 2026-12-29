import React from 'react';

const ProjectCard = ({ project, onOpen }) => (
  <button type="button" className="project-card" onClick={onOpen}>
    <img src={project.image} alt="" loading="lazy" />
    <span className="project-body">
      <span className="project-category">{project.category}</span>
      <span className="project-title">{project.title}</span>
      <span>{project.subtitle}</span>
      <span className="project-tags">
        {project.techStack.map((tech) => <span className="tag" key={tech}>{tech}</span>)}
      </span>
    </span>
  </button>
);

export default ProjectCard;
