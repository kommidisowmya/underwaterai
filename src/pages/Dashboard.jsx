// src/pages/Dashboard.jsx
import React from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const data = {
    labels: ["Image 1", "Image 2", "Image 3", "Image 4"],
    datasets: [
      {
        label: "PSNR",
        data: [28.5, 30.1, 29.2, 31.4],
        borderColor: "blue",
        tension: 0.4,
      },
      {
        label: "SSIM",
        data: [0.88, 0.90, 0.85, 0.92],
        borderColor: "green",
        tension: 0.4,
      },
      {
        label: "UIQM",
        data: [3.5, 3.8, 3.6, 3.9],
        borderColor: "orange",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Image Enhancement Quality Metrics" },
    },
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <Line data={data} options={options} />
    </div>
  );
};

export default Dashboard;
