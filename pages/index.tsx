import Dashboard from '../components/Dashboard';
import styles from '../styles/Home.module.css';
import withAuth from '../hoc/withAuth';

function Home() {
  return (
    <div className={styles.container}>
      <Dashboard />
    </div>
  );
}

export default withAuth(Home);
