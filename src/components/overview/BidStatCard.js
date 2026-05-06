import React from "react";

const BidStatCard = ({ icon: Icon, title, amount, percent }) => {
  return (
    <div className="border-r border-gray-300 last:border-r-0 px-6 min-w-fit">
      <h6>{title}</h6>
      <span className="flex items-center gap-2 mt-1 mb-4">
        <span className="text-xl">
          <Icon size="1em" color="#95c08b" />
        </span>
        <span className="text-3xl">{amount}</span>
      </span>
      {/* <span className="bg-[#EAFFF0] py-1 px-3 rounded-full text-pry-color font-normal text-sm">
        {percent}%
      </span> */}
    </div>
  );
};

export default BidStatCard;
