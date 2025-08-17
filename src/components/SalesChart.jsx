import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { lineChartData } from "../data/chartData";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function SalesChart() {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#111827", // dark minimal tooltip
        titleColor: "#f9fafb",
        bodyColor: "#d1d5db",
        padding: 8,
        borderColor: "#10b981",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#9ca3af", font: { size: 12 } },
      },
      y: {
        grid: { color: "rgba(156,163,175,0.1)" },
        ticks: { color: "#9ca3af", font: { size: 12 } },
      },
    },
    elements: {
      line: {
        tension: 0.35,
        borderWidth: 2,
        borderColor: "#10b981", // green line
        fill: false, // no area fill, keeps it minimal
      },
      point: {
        radius: 3,
        hoverRadius: 5,
        backgroundColor: "#10b981",
        borderColor: "#fff",
        borderWidth: 1.5,
      },
    },
  };

  return (
    <div
      className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md 
                 p-5 rounded-xl shadow-sm h-80 
                 border border-gray-200 dark:border-gray-800"
    >
      <h2 className="text-base font-semibold text-gray-800 dark:text-gray-200 mb-3">
        Sales Over Time
      </h2>
      <Line data={lineChartData} options={options} />
    </div>
  );
}
