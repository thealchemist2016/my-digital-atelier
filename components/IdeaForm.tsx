import { useState, ChangeEvent, FormEvent } from 'react';
import styles from './IdeaForm.module.css';

export default function IdeaForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    idea: '',
    name: '',
    email: '',
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const { idea, name, email } = formData;

    // TODO: Replace with your actual email address
    const recipientEmail = 'your-email@example.com';
    const subject = `New App Idea from ${name}`;
    const body = `
      New app idea submission from your portfolio:

      Name: ${name}
      Email: ${email}

      Idea:
      ${idea}
    `;

    const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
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
          />
          <button onClick={nextStep} className={styles.button}>Next</button>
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
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className={styles.input}
          />
          <div className={styles.buttonGroup}>
            <button onClick={prevStep} className={styles.buttonSecondary}>Back</button>
            <button onClick={nextStep} className={styles.button}>Next</button>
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
          <div className={styles.buttonGroup}>
            <button onClick={prevStep} className={styles.buttonSecondary}>Back</button>
            <button onClick={handleSubmit} className={styles.button}>Submit</button>
          </div>
        </div>
      );
    default:
      return <h1>Idea Form</h1>;
  }
}
