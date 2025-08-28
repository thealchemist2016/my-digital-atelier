import Link from 'next/link';
import styles from './ProjectShowcase.module.css';
import { useEffect, useState } from 'react';

function ProjectCard({ project }) {
  return (
    <div className={styles.projectCard}>
      <img
        src={project.image}
        alt={project.title}
        className={styles.projectImage}
      />

      <div className={styles.projectDetails}>
        <h3 className={styles.projectTitle}>{project.title}</h3>
        <p>{project.description}</p>
      </div>

    </div>
  );
}

export default function ProjectShowcase() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    async function loadProjects() {
      const response = await fetch('/projects.json');
      const data = await response.json();
      setProjects(data);
    }

    loadProjects();
  }, []);

  if (!projects.length) return <p>Loading projects...</p>;
  
  return (
    <section className={styles.section} id="projects">
      <h2 className={styles.title}>Selected Works</h2>
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <Link href={`/projects/${index}`} key={index}>
            <div className={styles.projectCard}>
              <img
                src={project.image}
                alt={project.title}
                className={styles.projectImage}
              />
              <div className={styles.projectDetails}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
