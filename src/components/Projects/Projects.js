import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectDialog from './ProjectDialog';
import { projectsData } from '../../data/projects';
import './Projects.scss';

const Projects = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="container">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={() => setSelected(project)} />
        ))}
      </div>
      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default Projects;
