import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import DashboardLayout from '../../components/DashboardLayout';
import { GetServerSideProps } from 'next';

const Chart = dynamic(() => import('../../components/Chart'), { ssr: false });

interface DailySummary {
  grand_total: {
    total_seconds: number;
  };
  range: {
    date: string;
  };
}

interface WakaTimeSummary {
  data: DailySummary[];
  daily_average: {
    seconds: number;
  };
  cumulative_total: {
    seconds: number;
  };
}

export default function Dashboard() {
  const [summary, setSummary] = useState<WakaTimeSummary | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchWakaTimeSummary() {
      try {
        const response = await fetch('/api/wakatime');
        if (!response.ok) {
          throw new Error('Failed to fetch WakaTime summary');
        }
        const data = await response.json();
        setSummary(data);
        const transformedData = data.data?.map(day => ({
          name: new Date(day.range.date).toLocaleDateString('en-US', { weekday: 'short' }),
          value: Math.round(day.grand_total.total_seconds / 60),
        })) || [];
        setChartData(transformedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWakaTimeSummary();
  }, []);

  return (
    <DashboardLayout>
      <h1>Developer Dashboard</h1>
      <p>Welcome to your personal developer dashboard!</p>

      <h2>WakaTime Stats (Last 7 Days)</h2>
      {loading && <p>Loading stats...</p>}
      {error && <p>Error: {error}</p>}
      {summary && (
        <div>
          <p>Daily Average: {Math.round(summary.daily_average.seconds / 60)} minutes</p>
          <p>Total: {Math.round(summary.cumulative_total.seconds / 3600)} hours</p>
          {chartData.length > 0 && <Chart data={chartData} />}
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
