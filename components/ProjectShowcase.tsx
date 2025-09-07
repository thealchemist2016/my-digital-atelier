import Link from 'next/link';
import styles from './ProjectShowcase.module.css';
import { useEffect, useState } from 'react';

interface ProjectType {
  id: string;
  title: string;
  description: string;
  image: string;
}

function ProjectCard({ project }: { project: ProjectType }) {
  return (
    <Link href={`/projects/${project.id}`} className={styles.projectCard}>
      <img
        src={project.image}
        alt={project.title}
        className={styles.projectImage}
      />
      <div className={styles.projectDetails}>
        <h3 className={styles.projectTitle}>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </Link>
  );
}

export default function ProjectShowcase() {
  const [projects, setProjects] = useState<ProjectType[]>([]);

  useEffect(() => {
    async function loadProjects() {
      const response = await fetch('/projects.json');
      const data = await response.json();
      setProjects(data);
    }

    loadProjects();
  }, []);

  return (
    <section className={styles.section} id="projects">
      <h2 className={styles.title}>Selected Works</h2>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
    </section>
  );
}
