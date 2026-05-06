import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const BidCatBarChart = ({ data }) => {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Bids By Category Bar Chart",
      },
    },
  };

  const uniqueCategories = [
    ...new Set(data?.map((item) => item?.bid_category?.[0]?.name)),
  ];
  const counts = uniqueCategories?.map(
    (category) =>
      data.filter((item) => item?.bid_category?.[0]?.name === category)?.length
  );

  const chartData = {
    labels: uniqueCategories,
    datasets: [
      {
        label: "Number of Bids",
        data: counts,
        backgroundColor: "#487354",
        borderColor: "#487354",
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="w-full mb-9">
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default BidCatBarChart;
