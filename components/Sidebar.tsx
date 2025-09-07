import Link from 'next/link';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        <Link href="/dashboard" legacyBehavior>
          <a className={styles.navLink}>Dashboard</a>
        </Link>
        <Link href="/dashboard/projects" legacyBehavior>
          <a className={styles.navLink}>Projects</a>
        </Link>
        <Link href="/dashboard/stats" legacyBehavior>
          <a className={styles.navLink}>Stats</a>
        </Link>
        <Link href="/dashboard/settings" legacyBehavior>
          <a className={styles.navLink}>Settings</a>
        </Link>
      </nav>
    </aside>
  );
}
