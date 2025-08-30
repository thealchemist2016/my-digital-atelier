import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import projects from '../../public/projects.json';
import styles from '../../styles/ProjectDetail.module.css';

// This function tells Next.js which paths to pre-render
export async function getStaticPaths() {
  const paths = projects.map((project) => ({
    params: { id: project.id },
  }));

  return { paths, fallback: false };
}

// This function fetches the data for a specific project
export async function getStaticProps({ params }) {
  const project = projects.find((p) => p.id === params.id);
  return {
    props: {
      project,
    },
  };
}

// The page component
export default function ProjectPage({ project }) {
  const router = useRouter();

  if (router.isFallback) {
    return <div>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>{project.title} | My Portfolio</title>
        <meta name="description" content={project.description} />
      </Head>

      <main className={styles.main}>
        <img src={project.image} alt={project.title} className={styles.projectImage} />
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.description}>{project.description}</p>

        <div className={styles.backLink}>
            <Link href="/#projects" legacyBehavior>
                <a>&larr; Back to all projects</a>
            </Link>
        </div>
      </main>
    </div>
  );
}
