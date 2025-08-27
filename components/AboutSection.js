import styles from './AboutSection.module.css';

export default function AboutSection() {
  return (
    <section className={styles.section} id="about">
      <h2 className={styles.title}>About Me</h2>
      <div className={styles.content}>
        <p>
          I am a creative developer with a passion for building beautiful and functional web experiences.
          My journey into tech started with a curiosity for how things work, and it has since evolved into a career
          where I can merge logic and creativity.
        </p>
        <p>
          Here are a few technologies I’ve been working with recently:
        </p>
        <ul className={styles.skillList}>
          <li>JavaScript (ES6+)</li>
          <li>React & Next.js</li>
          <li>Node.js</li>
          <li>Svelte / SvelteKit</li>
          <li>Framer Motion</li>
          <li>Three.js</li>
        </ul>
      </div>
    </section>
  );
}
