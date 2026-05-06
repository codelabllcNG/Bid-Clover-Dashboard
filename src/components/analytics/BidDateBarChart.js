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

const BidDateBarChart = ({ bids }) => {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Bids By Date Bar Chart",
      },
    },
  };

  const uniqueDates = [...new Set(bids?.map((item) => item?.bid_start_date))];

  // Calculate total bidders for each unique date
  const totalBidders = uniqueDates?.map((date) =>
    bids.reduce(
      (count, item) => (item?.bid_start_date === date ? count + 1 : count),
      0
    )
  );

  function formatDate(inputDate) {
    const date = new Date(inputDate);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear() % 100;
    const formattedDay = day < 10 ? `0${day}` : day;
    const formattedMonth = month < 10 ? `0${month}` : month;
    const formattedDate = `${formattedDay}/${formattedMonth}/${year}`;
    return formattedDate;
  }

  const data = {
    labels: uniqueDates,
    datasets: [
      {
        label: "bid(s)",
        data: totalBidders,
        backgroundColor: ["#487354"],
        borderColor: "#487354",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="w-full mb-9">
      <Bar options={options} data={data} />
    </div>
  );
};

export default BidDateBarChart;
