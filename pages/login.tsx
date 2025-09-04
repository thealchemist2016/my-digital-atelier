import { useRouter } from 'next/router';
import Link from 'next/link';
import LoginForm from '../components/LoginForm';
import styles from '../styles/Login.module.css';

export default function LoginPage() {
  const router = useRouter();
  const { registered } = router.query;

  return (
    <div className={styles.container}>
      {registered && (
        <p className={styles.successMessage}>
          Registration successful! Please log in.
        </p>
      )}
      <LoginForm />
      <div className={styles.linkContainer}>
        Don't have an account?{' '}
        <Link href="/register">
          Register here
        </Link>
      </div>
    </div>
  );
}
