import styles from './ProjectShowcase.module.css';

export default function ProjectShowcase() {
  return (
    <section className={styles.section} id="projects">
      <h2 className={styles.title}>Selected Works</h2>
      <div className={styles.grid}>
        {/* Project cards will be mapped here later */}
        <div className={styles.projectCard}>
          <h3 className={styles.projectTitle}>Project One</h3>
          <p>A brief description of the project.</p>
        </div>
        <div className={styles.projectCard}>
          <h3 className={styles.projectTitle}>Project Two</h3>
          <p>A brief description of the project.</p>
        </div>
        <div className={styles.projectCard}>
          <h3 className={styles.projectTitle}>Project Three</h3>
          <p>A brief description of the project.</p>
        </div>
      </div>
    </section>
  );
}
