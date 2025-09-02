import withAuth from '../hoc/withAuth';
import styles from '../styles/Profile.module.css';

function ProfilePage() {
  return (
    <div className={styles.container}>
      <h1>Profile & Settings</h1>
      <div className={styles.settingsSection}>
        <h2>WakaTime Integration</h2>
        <p>Your WakaTime API Key will be managed here.</p>
        {/* Placeholder for API key input */}
      </div>
    </div>
  );
}

export default withAuth(ProfilePage);
