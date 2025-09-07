import styles from './AboutSection.module.css';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function AboutSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.section
      ref={ref}
      className={styles.section}
      id="about"
      aria-label="About Me"
      variants={containerVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      <motion.h2 className={styles.title} variants={itemVariants}>
        About Me
      </motion.h2>
      <motion.div className={styles.content} variants={itemVariants}>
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
      </motion.div>
    </motion.section>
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

  const listVariants = {
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
    hidden: { opacity: 0 },
  };

  const itemVariants = {
    visible: { opacity: 1, x: 0 },
    hidden: { opacity: 0, x: -20 },
  };

  return (
    <motion.ul
      className={styles.skillList}
      variants={listVariants}
      initial="hidden"
      animate="visible"
    >
      {skills.map((skill, index) => (
        <motion.li key={index} variants={itemVariants}>
          {skill}
        </motion.li>
      ))}
    </motion.ul>
  );
}
