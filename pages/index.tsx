import Dashboard from '../components/Dashboard';
import styles from '../styles/Home.module.css';
import withAuth from '../hoc/withAuth';

function Home() {
  return (
    <div className={styles.container}>
<<<<<<< HEAD
      <Hero />
      <ProjectShowcase />
      <AboutSection />
      <section id="idea-form">
        <IdeaForm />
      </section>
=======
      <Dashboard />
>>>>>>> master
    </div>
  );
}

export default withAuth(Home);
