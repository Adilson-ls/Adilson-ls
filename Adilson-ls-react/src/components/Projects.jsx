import { useMemo } from 'react';
import { siteData } from '../data';

export function Projects() {
  const projects = useMemo(() => siteData.projects, []);

  return (
    <section className="projects" id="projects">
      <div className="max-width">
        <h2>Meus Projetos</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <a 
              href={project.url} 
              key={project.url} 
              className="project-card" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
