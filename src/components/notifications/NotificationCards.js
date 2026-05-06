import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { HiPhoneMissedCall } from "react-icons/hi";
// import { FaCcStripe } from "react-icons/fa";
import { FaCcStripe } from "react-icons/fa6";

const NotificationCard = ({ platform, time, title, description }) => {
  return (
    <div>
      <div className="flex items-center gap-2">
        {platform.includes("Bid") ? <FaCcStripe /> : <HiPhoneMissedCall />}
        <p>{platform}</p>
        <p>{time}</p>
      </div>
      <p className="text-left my-1.5 capitalize font-semibold text-sm">
        {title}
      </p>
      <p className="text-sm">{description}</p>
    </div>
  );
};

export default NotificationCard;
