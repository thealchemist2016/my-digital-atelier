import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import styles from './Navbar.module.css';

export default function Navbar() {
  const router = useRouter();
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
            <a>YN.</a>
          </Link>
        </div>
        <div className={styles.navLinks}>
          <Link href="#projects" legacyBehavior>
            <a className={router.asPath === '#projects' ? styles.active : ''}>Projects</a>
          </Link>
          <Link href="#about" legacyBehavior>
            <a className={router.asPath === '#about' ? styles.active : ''}>About</a>
          </Link>
          <Link href="#contact" legacyBehavior>
            <a className={router.asPath === '#contact' ? styles.active : ''}>Contact</a>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
