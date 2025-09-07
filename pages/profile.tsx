import { useState, useEffect } from 'react';
import withAuth from '../hoc/withAuth';
import styles from '../styles/Profile.module.css';

function ProfilePage() {
  const [apiKey, setApiKey] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchApiKey = async () => {
      try {
        const response = await fetch('/api/user/wakatime');
        if (response.ok) {
          const data = await response.json();
          setApiKey(data.apiKey);
        }
      } catch (error) {
        console.error('Failed to fetch API key', error);
      }
    };
    fetchApiKey();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await fetch('/api/user/wakatime', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(data.message);
      } else {
        throw new Error(data.message || 'Failed to save API key');
      }
    } catch (error) {
        if (error instanceof Error) {
            setMessage(`Error: ${error.message}`);
        } else {
            setMessage('An unknown error occurred');
        }
    }
  };

  return (
    <div className={styles.container}>
      <h1>Profile & Settings</h1>
      <div className={styles.settingsSection}>
        <h2>WakaTime Integration</h2>
        <p>Enter your WakaTime API Key below.</p>
        <form onSubmit={handleSave} className={styles.form}>
          <input
            type="text"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter your WakaTime API Key"
            className={styles.input}
          />
          <button type="submit" className={styles.button}>Save</button>
        </form>
        {message && <p className={styles.message}>{message}</p>}
      </div>
    </div>
  );
}

export default withAuth(ProfilePage);
