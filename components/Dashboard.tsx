import styles from './Dashboard.module.css';
import WakaTimeStats from './WakaTimeStats';

export default function Dashboard() {
  return (
    <div className={styles.container}>
      <h1>My Digital Atelier</h1>
      <p>Welcome to your developer dashboard.</p>
      <WakaTimeStats />
    </div>
  );
}
