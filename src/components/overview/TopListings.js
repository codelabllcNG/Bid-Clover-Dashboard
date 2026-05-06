import Image from "next/image";
import React from "react";

const TopListings = ({ number, img, title, status, time, amount }) => {
  return (
    <div className="flex gap-3 w-full">
      <section className="mb-5">
        <div className="flex items-center">
          <span>{number}</span>
          <Image
            className="rounded-full mx-2 w-12 h-12"
            src={img}
            width={100}
            height={100}
            objectFit="cover"
            alt={title}
          />
          <span className="text-sm">{title}</span>
        </div>

        <div className="flex ml-2 mt-2 text-xs px-2">
          <span className="border-r bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-2 rounded-full border border-solid border-[#3367FE] mr-2">
            {status}
          </span>

          <span className="pl-2 text-[#E23030] border-solid border-l border-gray-300 my-auto font-medium">
            {time}
          </span>
        </div>
      </section>
      <p className="text-2xl font-semibold">${amount}</p>
    </div>
  );
};

export default TopListings;
