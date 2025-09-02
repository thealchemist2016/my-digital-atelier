import { useState, useEffect } from 'react';
import styles from './WakaTimeStats.module.css';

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
      text: string;
    }
  }[];
  cumulative_total: {
    text: string;
  };
}

export default function WakaTimeStats() {
  const [data, setData] = useState<WakaTimeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/wakatime');
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to fetch WakaTime data');
        }
        const wakaData = await response.json();
        setData(wakaData);
      } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError('An unknown error occurred');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className={styles.container}>Loading WakaTime stats...</div>;
  }

  if (error) {
    return <div className={styles.errorContainer}>Error: {error}</div>;
  }

  // The summaries endpoint returns an array of daily summaries.
  // We need to find the cumulative total for the last 7 days.
  const last7DaysTotal = data?.cumulative_total.text;
  const todayTotal = data?.data[data.data.length - 1]?.grand_total.text;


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
      <div className={styles.chartPlaceholder}>
        <p>Activity chart will be here</p>
      </div>
    </div>
  );
}
