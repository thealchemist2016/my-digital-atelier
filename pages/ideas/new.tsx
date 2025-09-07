import withAuth from '../../hoc/withAuth';
import NewIdeaForm from '../../components/NewIdeaForm';
import styles from '../../styles/NewIdea.module.css';

function NewIdeaPage() {
  return (
    <div className={styles.container}>
      <NewIdeaForm />
    </div>
  );
}

export default withAuth(NewIdeaPage);
