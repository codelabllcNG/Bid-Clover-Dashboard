import React from "react";

const RiderStatCard = ({ icon: Icon, title, amount }) => {
  return (
    <div className="border-r border-gray-300 last:border-r-0 px-2 w-full">
      <h6 className="text-sm text-pry-color">{title}</h6>
      <span className="flex items-center gap-2 mt-1 mb-4">
        <span className="text-xl">
          <Icon size="1em" color="#95c08b" />
        </span>
        <span className="text-2xl">{amount}</span>
      </span>
    </div>
  );
};

export default RiderStatCard;
