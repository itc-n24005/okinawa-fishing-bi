"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

export type TidePoint = {
  timeLabel: string;
  height: number;
};

export default function TideChart({ points }: { points: TidePoint[] }) {
  const data = {
    labels: points.map((p) => p.timeLabel),
    datasets: [
      {
        label: "潮位(m)",
        data: points.map((p) => p.height),
        tension: 0.4,
        fill: true,
        borderWidth: 2,
      },
    ],
  };

  return (
    <div style={{ height: 250 }}>
      <Line data={data} />
    </div>
  );
}