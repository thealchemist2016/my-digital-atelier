import styles from './AboutSection.module.css';
import { useState, useEffect } from 'react';

export default function AboutSection() {
  return (
    <section className={styles.section} id="about" aria-label="About Me">
      <h2 className={styles.title}>About Me</h2>
      <div className={styles.content}>
        <p>
          I'm a front-end developer with a passion for crafting engaging and performant web experiences.
          I love turning complex problems into simple, beautiful, and intuitive solutions. My journey into tech
          started with a fascination for user interfaces, and I've since honed my skills in React, Next.js, and
          various other front-end technologies. I am also very interested in UI/UX design.
        </p>


        <p>
          Here are a few technologies I’ve been working with recently:
        </p>
        <SkillList />
      </div>
    </section>
  );
}

function SkillList() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    async function loadSkills() {
      const response = await fetch('/skills.json');
      const data = await response.json();
      setSkills(data);
    }
    loadSkills();
  }, []);

  if (!skills.length) return <p>Loading skills...</p>;
  return (<ul className={styles.skillList}>{skills.map((skill, index) => (<li key={index}>{skill}</li>))}</ul>);
}
