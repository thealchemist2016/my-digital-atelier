import Hero from '../components/Hero';
import ProjectShowcase from '../components/ProjectShowcase';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Hero />
      <ProjectShowcase />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
