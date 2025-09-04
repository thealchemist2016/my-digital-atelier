"use client";
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import styles from './Dashboard.module.css';
import WakaTimeStats from './WakaTimeStats';
import ProjectList from './ProjectList';
import IdeaList from './IdeaList';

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

interface Idea {
  id: string;
  idea: string;
  projectType: string;
  createdAt: string;
}

export default function Dashboard() {
  const [wakaData, setWakaData] = useState<WakaTimeData | null>(null);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [wakaResponse, ideasResponse] = await Promise.all([
          fetch('/api/wakatime'),
          fetch('/api/ideas'),
        ]);

        if (!wakaResponse.ok) {
          const errorData = await wakaResponse.json();
          throw new Error(errorData.message || 'Failed to fetch WakaTime data');
        }
        if (!ideasResponse.ok) {
            const errorData = await ideasResponse.json();
            throw new Error(errorData.message || 'Failed to fetch ideas');
        }

        const wakaData = await wakaResponse.json();
        const ideasData = await ideasResponse.json();

        setWakaData(wakaData);
        setIdeas(ideasData);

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

  const handleDownloadPdf = () => {
    const input = dashboardRef.current;
    if (input) {
      html2canvas(input).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('dashboard-report.pdf');
      });
    }
  };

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
      ref={dashboardRef}
    >
      <header className={styles.header}>
        <motion.h1 variants={itemVariants} className={styles.glitchTitle}>My Digital Atelier</motion.h1>
        <motion.p variants={itemVariants}>Welcome to your developer dashboard.</motion.p>
        <button onClick={handleDownloadPdf} className={styles.downloadButton}>Download Report</button>
      </header>

      <motion.div className={styles.mainContent} variants={itemVariants}>
        <WakaTimeStats data={wakaData} loading={isLoading} error={error} />
      </motion.div>

      <motion.div className={styles.sideContent} variants={itemVariants}>
        {allProjects && <ProjectList projects={allProjects} />}
        <IdeaList ideas={ideas} />
      </motion.div>
    </motion.div>
  );
}
