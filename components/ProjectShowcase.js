import Link from 'next/link';
import styles from './ProjectShowcase.module.css';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

function ProjectCard({ project }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      ref={ref}
      className={styles.projectCard}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      <img
        src={project.image}
        alt={project.title}
        className={styles.projectImage}
      />

      <div className={styles.projectDetails}>
        <h3 className={styles.projectTitle}>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </motion.div>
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
            <a className={styles.projectLink}>
              <ProjectCard project={project} />
            </a>
          </Link>
        ))}
      </div>
    </section>
  );
}
