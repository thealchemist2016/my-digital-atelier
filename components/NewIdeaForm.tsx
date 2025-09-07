"use client";
import { useState } from 'react';
import { useRouter } from 'next/router';
import styles from './NewIdeaForm.module.css';

export default function NewIdeaForm() {
  const [formData, setFormData] = useState({
    idea: '',
    projectType: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to submit idea');
      }

      // router.push('/'); // This would be a client-side navigation
      window.location.href = '/'; // Force a full page reload to refetch data on dashboard
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2>Capture a New Idea</h2>
      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.formGroup}>
        <label htmlFor="idea">What's your brilliant idea?</label>
        <textarea
          name="idea"
          id="idea"
          value={formData.idea}
          onChange={handleChange}
          placeholder="Describe your next big project..."
          className={styles.textarea}
          required
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="projectType">Project Type</label>
        <input
          type="text"
          name="projectType"
          id="projectType"
          value={formData.projectType}
          onChange={handleChange}
          placeholder="e.g., Web App, Mobile Game, CLI Tool"
          className={styles.input}
          required
        />
      </div>
      <button type="submit" className={styles.button} disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save Idea'}
      </button>
    </form>
  );
}
