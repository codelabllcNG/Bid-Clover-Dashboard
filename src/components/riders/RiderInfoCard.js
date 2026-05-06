import React from "react";
import { FaIdCard } from "react-icons/fa";

const RiderInfoCard = ({ title, value }) => {
  return (
    <div className="flex items-center gap-3 mb-3">
      <div className="grid place-items-center h-8 w-8 bg-[#F0F1F3] rounded-full">
        <FaIdCard color="#667085" />
      </div>
      <div>
        <p className="text-[#667085] text-sm">{title}</p>
        <p className="text-sm">{value}</p>
      </div>
    </div>
  );
};

export default RiderInfoCard;
