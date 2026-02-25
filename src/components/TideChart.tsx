"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// ライブラリを有効化
ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend
);

export default function TideChart({ points }: { points: any[] }) {
  // 1. データがまだ無い場合は、空の状態で枠だけ維持する
  const safePoints = points && points.length > 0 ? points : [];

  const labels = safePoints.map(p => {
    const hours = new Date(p.time).getHours();
    return `${hours}:00`;
  });
  
  const values = safePoints.map(p => p.height);

  const data = {
    labels,
    datasets: [
      {
        fill: true,
        label: '潮位 (m)',
        data: values,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.3)',
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: '#3b82f6',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        suggestedMax: 2.0,
      }
    },
    plugins: {
      legend: { display: false },
    },
  };

  // 2. 高さをしっかり確保したコンテナで包む
  return (
    <div style={{ position: 'relative', height: '300px', width: '100%' }}>
      {safePoints.length > 0 ? (
        <Line options={options} data={data} />
      ) : (
        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>
          データを準備しています...
        </div>
      )}
    </div>
  );
}