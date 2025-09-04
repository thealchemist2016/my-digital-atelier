"use client";
import styles from './WakaTimeStats.module.css';
import ActivityChart from './ActivityChart';

interface WakaTimeData {
  data: {
    grand_total: {
      digital: string;
      hours: number;
      minutes: number;
      text: string;
      total_seconds: number;
    };
    range: {
      date: string;
      text: string;
    }
  }[];
  cumulative_total: {
    text: string;
  };
}

interface WakaTimeStatsProps {
    data: WakaTimeData | null;
    loading: boolean;
    error: string | null;
}

export default function WakaTimeStats({ data, loading, error }: WakaTimeStatsProps) {
  if (loading) {
    return <div className={styles.container}>Loading WakaTime stats...</div>;
  }

  if (error) {
    return <div className={styles.errorContainer}>Error: {error}</div>;
  }

  if (!data) {
    return <div className={styles.container}>No data available.</div>;
  }

  const last7DaysTotal = data.cumulative_total.text;
  const todayTotal = data.data[data.data.length - 1]?.grand_total.text;


  return (
    <div className={styles.container}>
      <h2>Coding Activity (Last 7 Days)</h2>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Today</h3>
          <p>{todayTotal || '-- hrs -- mins'}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Last 7 Days</h3>
          <p>{last7DaysTotal || '-- hrs -- mins'}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Last 30 Days</h3>
          <p>-- hrs -- mins</p> {/* Note: API call is for last 7 days only */}
        </div>
      </div>
      <ActivityChart data={data.data} />
    </div>
  );
}
