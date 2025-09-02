import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <motion.nav
      className={styles.navbar}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className={styles.navContent}>
        <div className={styles.logo}>
          <Link href="/" legacyBehavior>
            <a>MDA</a>
          </Link>
        </div>
        <div className={styles.authButtons}>
          <button className={styles.button}>Login</button>
          <button className={styles.buttonSecondary}>Logout</button>
        </div>
      </div>
    </motion.nav>
  );
}
