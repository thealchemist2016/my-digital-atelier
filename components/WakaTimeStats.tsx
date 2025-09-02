import styles from './WakaTimeStats.module.css';

export default function WakaTimeStats() {
  return (
    <div className={styles.container}>
      <h2>Coding Activity</h2>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Today</h3>
          <p>-- hrs -- mins</p>
        </div>
        <div className={styles.statCard}>
          <h3>Last 7 Days</h3>
          <p>-- hrs -- mins</p>
        </div>
        <div className={styles.statCard}>
          <h3>Last 30 Days</h3>
          <p>-- hrs -- mins</p>
        </div>
      </div>
      <div className={styles.chartPlaceholder}>
        <p>Activity chart will be here</p>
      </div>
    </div>
  );
}
