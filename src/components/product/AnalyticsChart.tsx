'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function AnalyticsChart({ carbon, water, shipping }: { carbon: number, water: number, shipping: number }) {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          font: { family: 'var(--font-inter)' }
        }
      },
      title: {
        display: true,
        text: 'Environmental Impact Breakdown',
        font: { family: 'var(--font-outfit)', size: 16 }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.05)' }
      },
      x: {
        grid: { display: false }
      }
    }
  };

  const labels = ['Impact Metric'];

  const data = {
    labels,
    datasets: [
      {
        label: 'Carbon Saved (kg)',
        data: [carbon],
        backgroundColor: '#4a6b4b', // eco-leaf
      },
      {
        label: 'Water Saved (L)',
        data: [water],
        backgroundColor: '#a37c56', // eco-earth
      },
      {
        label: 'Shipping Impact',
        data: [shipping],
        backgroundColor: '#cf8a8a', // red-ish penalty
      },
    ],
  };

  return <Bar options={options} data={data} />;
}
