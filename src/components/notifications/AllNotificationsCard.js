import React from "react";
import { HiPhoneMissedCall } from "react-icons/hi";
import { FaCcStripe } from "react-icons/fa6";

const AllNotificationsCard = ({
  id,
  platform,
  date,
  time,
  title,
  description,
  updateNotificationHandler,
  status,
}) => {
  return (
    <div className={`p-4 ${status === "unread" ? "bg-gray-100" : ""}`}>
      <div className="flex items-center gap-2">
        {platform.includes("Bid") ? <FaCcStripe /> : <HiPhoneMissedCall />}
        <p>{platform}</p>
        <p>{date}</p>
        <p>{time}</p>
      </div>
      <p className="text-left my-1.5 capitalize font-semibold text-sm">
        {title}
      </p>
      <p className="text-sm">{description}</p>

      {status === "unread" && (
        <button
          onClick={() => updateNotificationHandler(id)}
          className="text-blue-500 font-semibold text-xs mt-3"
        >
          Mark as Read
        </button>
      )}
    </div>
  );
};

export default AllNotificationsCard;
