import { Section } from '../components/section';
import { ProjectCard } from '../components/projectCard';
import { projects } from '../data/portfolio';

export function Projects() {
  const publishedProjects = projects.filter((project) => !project.isPlaceholder);

  return (
    <Section id="projects" title="Projects">
      {publishedProjects.length === 0 ? (
        <p className="empty-state">Project details will be added here.</p>
      ) : (
        <div className="project-grid">
          {publishedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </Section>
  );
}
