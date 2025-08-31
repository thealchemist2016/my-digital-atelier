import { useState, ChangeEvent, FormEvent } from 'react';
import styles from './IdeaForm.module.css';

type SubmissionStatus = 'success' | 'error' | null;

export default function IdeaForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    idea: '',
    name: '',
    email: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>(null);

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  const resetForm = () => {
    setStep(1);
    setFormData({ idea: '', name: '', email: '' });
    setSubmissionStatus(null);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      const response = await fetch('/api/ideas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Something went wrong');
      }

      setSubmissionStatus('success');
      nextStep();
    } catch (error) {
      console.error(error);
      setSubmissionStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  switch (step) {
    case 1:
      return (
        <div className={styles.formStep}>
          <h2>Step 1: The Core Idea</h2>
          <p>What's your brilliant app idea?</p>
          <textarea
            name="idea"
            value={formData.idea}
            onChange={handleChange}
            placeholder="Describe your idea here..."
            className={styles.textarea}
            required
          />
          <button onClick={nextStep} className={styles.button} disabled={!formData.idea}>Next</button>
        </div>
      );
    case 2:
      return (
        <div className={styles.formStep}>
          <h2>Step 2: Your Details</h2>
          <p>How can I get in touch with you?</p>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className={styles.input}
            required
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className={styles.input}
            required
          />
          <div className={styles.buttonGroup}>
            <button onClick={prevStep} className={styles.buttonSecondary}>Back</button>
            <button onClick={nextStep} className={styles.button} disabled={!formData.name || !formData.email}>Next</button>
          </div>
        </div>
      );
    case 3:
      return (
        <div className={styles.formStep}>
          <h2>Step 3: Review & Submit</h2>
          <div>
            <strong>Idea:</strong><p>{formData.idea}</p>
            <strong>Name:</strong><p>{formData.name}</p>
            <strong>Email:</strong><p>{formData.email}</p>
          </div>
          {submissionStatus === 'error' && <p className={styles.errorMessage}>Something went wrong. Please try again.</p>}
          <div className={styles.buttonGroup}>
            <button onClick={prevStep} className={styles.buttonSecondary} disabled={isSubmitting}>Back</button>
            <button onClick={handleSubmit} className={styles.button} disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </div>
      );
    case 4:
      return (
        <div className={styles.formStep}>
          <h2>Thank You!</h2>
          <p>Your idea has been submitted successfully. I'll be in touch soon!</p>
          <button onClick={resetForm} className={styles.button}>Submit another idea</button>
        </div>
      );
    default:
      return <h1>Idea Form</h1>;
  }
}
