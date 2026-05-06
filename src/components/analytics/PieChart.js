import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = ({ chartData, label, labels, text, money }) => {
  const data = {
    labels: labels,
    datasets: [
      {
        label: label,
        data: chartData,
        backgroundColor: ["#98ff98", "rgba(255, 99, 132, 0.2)", "#eee"],
        borderColor: ["#98ff98", "rgba(255, 99, 132, 0.2)"],
        borderWidth: 1,
      },
    ],
  };
  return (
    <div className="w-[45%] shadow-md p-4">
      <Pie data={data} />
      {text ? (
        <p className="text-center py-3 bg-pry-color text-white mt-4 font-bold text-xl">
          {money ? "$" : ""}
          {Math.floor(chartData?.[0] + chartData?.[1]).toLocaleString()} {text}
        </p>
      ) : null}
    </div>
  );
};

export default PieChart;
