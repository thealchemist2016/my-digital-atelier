import styles from './IdeaList.module.css';

interface Idea {
  id: string;
  idea: string;
  projectType: string;
  createdAt: string;
}

interface IdeaListProps {
  ideas: Idea[];
}

export default function IdeaList({ ideas }: IdeaListProps) {
  if (!ideas || ideas.length === 0) {
    return (
      <div className={styles.container}>
        <h2>Idea Backlog</h2>
        <p className={styles.noIdeas}>You haven't captured any ideas yet. Click "New Idea" to get started!</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2>Idea Backlog</h2>
      <ul className={styles.list}>
        {ideas.map((idea) => (
          <li key={idea.id} className={styles.listItem}>
            <div className={styles.ideaContent}>
              <span className={styles.ideaText}>{idea.idea}</span>
              <span className={styles.projectType}>{idea.projectType}</span>
            </div>
            <span className={styles.date}>{new Date(idea.createdAt).toLocaleDateString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
