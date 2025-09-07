"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout, isLoading } = useAuth();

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
          {isLoading ? (
            <div>Loading...</div>
          ) : user?.isAuthenticated ? (
            <>
              <Link href="/ideas/new" legacyBehavior>
                <a className={styles.button}>New Idea</a>
              </Link>
              <Link href="/profile" legacyBehavior>
                <a className={styles.buttonSecondary}>Profile</a>
              </Link>
              <button onClick={logout} className={styles.buttonSecondary}>
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" legacyBehavior>
              <a className={styles.button}>Login</a>
            </Link>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
