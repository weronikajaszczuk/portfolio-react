import { useState } from 'react';

function Projects({ title, projects }) {
  const [expandedProjectId, setExpandedProjectId] = useState(null);

  const toggleDetails = (id) => {
    setExpandedProjectId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section id="projekty">
      <h2>{title}</h2>
      <div className="content-grid">
        {projects.map((project) => {
          const isExpanded = expandedProjectId === project.id;

          return (
            <div className="project-card" key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tech-tags">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              {isExpanded && (
                <div className="project-details">
                  <p>{project.details}</p>
                </div>
              )}

              <div className="project-actions">
                <button
                  type="button"
                  className="btn details-btn"
                  onClick={() => toggleDetails(project.id)}
                >
                  {isExpanded ? 'Ukryj szczegóły' : 'Pokaż szczegóły'}
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Zobacz kod na GitHub
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;