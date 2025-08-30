import Head from 'next/head';
import Navbar from './Navbar';
import styles from './Layout.module.css';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.container}>
      <Head>
        <title>Your Name | Creative Developer Portfolio</title>
        <meta name="description" content="An experimental portfolio showcasing creative and technical projects." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* We will add custom fonts here later if needed */}
      </Head>

      <Navbar />

      <main className={styles.main}>
        {children}
      </main>

      {/* A placeholder for the footer we might add later */}
      {/*
      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Your Name</p>
      </footer>
      */}
    </div>
  );
}
