"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './ActivityChart.module.css';

interface ActivityChartProps {
  data: {
    range: {
      date: string;
    };
    grand_total: {
      total_seconds: number;
    };
  }[];
}

const formatYAxis = (tick: number) => {
  const hours = Math.floor(tick / 3600);
  return `${hours}h`;
};

const formatTooltip = (value: number) => {
    const hours = Math.floor(value / 3600);
    const minutes = Math.floor((value % 3600) / 60);
    return `${hours}h ${minutes}m`;
}

export default function ActivityChart({ data }: ActivityChartProps) {
  const chartData = data.map(d => ({
    name: new Date(d.range.date).toLocaleDateString('en-US', { weekday: 'short' }),
    time: d.grand_total.total_seconds,
  }));

  return (
    <div className={styles.container}>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis dataKey="name" stroke="var(--text-secondary)" />
          <YAxis stroke="var(--text-secondary)" tickFormatter={formatYAxis} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--background-dark)',
              borderColor: 'var(--border-color)',
            }}
            formatter={(value: number) => [formatTooltip(value), 'Time']}
          />
          <Bar dataKey="time" fill="var(--primary-accent)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
