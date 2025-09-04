"use client";
import { useState, useMemo } from 'react';
import styles from './ProjectList.module.css';

interface Project {
  name: string;
  text: string;
  total_seconds: number;
}

interface ProjectListProps {
  projects: Project[];
}

type SortKey = 'name' | 'time';
type SortOrder = 'asc' | 'desc';

export default function ProjectList({ projects }: ProjectListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('time');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const sortedAndFilteredProjects = useMemo(() => {
    let sorted = [...projects];

    if (sortKey === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => b.total_seconds - a.total_seconds);
    }

    if (sortOrder === 'asc') {
      sorted.reverse();
    }

    if (searchTerm) {
      return sorted.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    return sorted;
  }, [projects, searchTerm, sortKey, sortOrder]);


  if (!projects || projects.length === 0) {
    return <div className={styles.noProjects}>No project data available for the selected period.</div>;
  }

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Projects</h2>
        <div className={styles.controls}>
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
          <button onClick={() => handleSort('name')} className={styles.sortButton}>
            Sort by Name {sortKey === 'name' && (sortOrder === 'asc' ? '▲' : '▼')}
          </button>
          <button onClick={() => handleSort('time')} className={styles.sortButton}>
            Sort by Time {sortKey === 'time' && (sortOrder === 'asc' ? '▲' : '▼')}
          </button>
        </div>
      </div>
      <ul className={styles.list}>
        {sortedAndFilteredProjects.map((project) => (
          <li key={project.name} className={styles.listItem}>
            <span className={styles.projectName}>{project.name}</span>
            <span className={styles.projectTime}>{project.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
