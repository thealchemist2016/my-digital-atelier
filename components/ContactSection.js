import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // In a real application, you would handle form submission here
    // For example, send the data to an API endpoint.
    alert("Thank you for your message! This is a demo form.");
    event.target.reset();
  };

  return (
    <motion.section
      ref={ref}
      className={styles.contactSection}
      id="contact"
      variants={containerVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      <motion.h2 className={styles.title} variants={itemVariants}>
        Get in Touch
      </motion.h2>
      <motion.p className={styles.intro} variants={itemVariants}>
        I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team.
        Feel free to reach out to me.
      </motion.p>

      <div className={styles.contactWrapper}>
        <motion.div className={styles.contactDetails} variants={itemVariants}>
          <h3>Contact Information</h3>
          <p>Email: <a href="mailto:your.email@example.com">your.email@example.com</a></p>
          <p>You can also find me on:</p>
          <div className={styles.socialLinks}>
            <a href="https://github.com/your-username" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </motion.div>

        <motion.form className={styles.contactForm} onSubmit={handleSubmit} variants={itemVariants}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" required></textarea>
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </motion.section>
  );
}
