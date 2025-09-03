import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './Dashboard.module.css';
import WakaTimeStats from './WakaTimeStats';
import ProjectList from './ProjectList';

interface WakaTimeData {
  data: {
    grand_total: {
      digital: string;
      hours: number;
      minutes: number;
      text: string;
      total_seconds: number;
    };
    projects: {
        name: string;
        text: string;
        total_seconds: number;
    }[];
    range: {
      date: string;
      text: string;
    }
  }[];
  cumulative_total: {
    text: string;
  };
}


export default function Dashboard() {
  const [wakaData, setWakaData] = useState<WakaTimeData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/wakatime');
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to fetch WakaTime data');
        }
        const data = await response.json();
        setWakaData(data);
      } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError('An unknown error occurred');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const allProjects = wakaData?.data.reduce((acc, day) => {
    day.projects.forEach(p => {
        const existing = acc.find(proj => proj.name === p.name);
        if (existing) {
            existing.total_seconds += p.total_seconds;
        } else {
            acc.push({ ...p });
        }
    });
    return acc;
  }, [] as { name: string; text: string; total_seconds: number }[]);

  if(allProjects){
    allProjects.forEach(p => {
        const hours = Math.floor(p.total_seconds / 3600);
        const minutes = Math.floor((p.total_seconds % 3600) / 60);
        p.text = `${hours} hrs ${minutes} mins`;
    });
  }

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };


  return (
    <motion.div
      className={styles.container}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <header className={styles.header}>
        <motion.h1 variants={itemVariants} className={styles.glitchTitle}>My Digital Atelier</motion.h1>
        <motion.p variants={itemVariants}>Welcome to your developer dashboard.</motion.p>
      </header>

      <motion.div className={styles.mainContent} variants={itemVariants}>
        <WakaTimeStats data={wakaData} loading={isLoading} error={error} />
      </motion.div>

      <motion.div className={styles.sideContent} variants={itemVariants}>
        {allProjects && <ProjectList projects={allProjects} />}
      </motion.div>
    </motion.div>
  );
}
