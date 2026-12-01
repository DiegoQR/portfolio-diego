import { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { LuExternalLink } from 'react-icons/lu';
import type { Project } from '../types/portfolio';
import { SkillList } from './skillList';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImage = project.urlImage && !imageFailed;
  const imageLabel = `${project.title} project preview`;

  return (
    <article className="project-card" aria-labelledby={project.id}>
      <div className="project-card-media">
        {hasImage ? (
          <img
            className="project-card-image"
            src={project.urlImage ?? undefined}
            alt={imageLabel}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="project-card-image-fallback" role="img" aria-label={`${imageLabel} unavailable`}>
            Preview unavailable
          </div>
        )}
      </div>
      <div className="project-card-content">
        <h3 id={project.id} className="project-card-title">{project.title}</h3>
        <p className="project-card-description">{project.description}</p>
        <SkillList skills={project.technologies} variant="technology" />
        {(project.liveUrl || project.repositoryUrl) && (
          <div className="project-card-actions">
            {project.liveUrl && (
              <a
                className="project-card-link"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live site for ${project.title}`}
              >
                <LuExternalLink aria-hidden="true" focusable="false" />
                <span>Live site</span>
              </a>
            )}
            {project.repositoryUrl && (
              <a
                className="project-card-link"
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View GitHub repository for ${project.title}`}
              >
                <FaGithub aria-hidden="true" focusable="false" />
                <span>Repository</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
