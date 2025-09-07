import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import styles from '../../styles/ProjectDetail.module.css';
import { GetStaticProps, GetStaticPaths } from 'next';
import path from 'path';
import fs from 'fs/promises';

interface ProjectType {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface ProjectPageProps {
  project: ProjectType;
}

async function getProjects() {
    const filePath = path.join(process.cwd(), 'public', 'projects.json');
    const jsonData = await fs.readFile(filePath);
    return JSON.parse(jsonData.toString());
}

// This function tells Next.js which paths to pre-render
export const getStaticPaths: GetStaticPaths = async () => {
  const projects = await getProjects();
  const paths = projects.map((project: ProjectType) => ({
    params: { id: project.id },
  }));

  return { paths, fallback: false };
}

// This function fetches the data for a specific project
export const getStaticProps: GetStaticProps<ProjectPageProps, { id: string }> = async ({ params }) => {
  const projects = await getProjects();
  const project = projects.find((p: ProjectType) => p.id === params?.id);

  if (!project) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      project,
    },
  };
}

// The page component
export default function ProjectPage({ project }: ProjectPageProps) {
  const router = useRouter();

  if (router.isFallback) {
    return <div>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>{`${project.title} | My Portfolio`}</title>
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
