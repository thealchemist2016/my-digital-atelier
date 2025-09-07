import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { GetServerSideProps } from 'next';

interface WakaTimeStats {
  daily_average: number;
  total_seconds: number;
  // Add other properties from the WakaTime API response as needed
}

export default function Dashboard() {
  const [stats, setStats] = useState<WakaTimeStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchWakaTimeStats() {
      console.log('Fetching WakaTime stats...');
      try {
        const response = await fetch('/api/wakatime');
        console.log('WakaTime response:', response);
        if (!response.ok) {
          throw new Error('Failed to fetch WakaTime stats');
        }
        const data = await response.json();
        console.log('WakaTime data:', data);
        setStats(data.data);
      } catch (err) {
        console.error('Error fetching WakaTime stats:', err);
        setError(err.message);
      } finally {
        console.log('Finished fetching WakaTime stats.');
        setLoading(false);
      }
    }

    fetchWakaTimeStats();
  }, []);

  return (
    <DashboardLayout>
      <h1>Developer Dashboard</h1>
      <p>Welcome to your personal developer dashboard!</p>

      <h2>WakaTime Stats (Last 7 Days)</h2>
      {loading && <p>Loading stats...</p>}
      {error && <p>Error: {error}</p>}
      {stats && (
        <div>
          <p>Daily Average: {Math.round(stats.daily_average / 60)} minutes</p>
          <p>Total: {Math.round(stats.total_seconds / 3600)} hours</p>
        </div>
      )}
    </DashboardLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { req } = context;
  const sessionToken = req.cookies.session_token;

  if (!sessionToken) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    };
  }

  return {
    props: {},
  };
};
