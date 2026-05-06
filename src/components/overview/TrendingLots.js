import Image from "next/image";
import React from "react";
import { BsFillLightningChargeFill } from "react-icons/bs";

const TrendingLots = ({ number, img, auction, status, time, date, amount }) => {
  return (
    <div className="flex items-center gap-1 mb-8">
      <span>{number}</span>
      <section className="w-full flex flex-col gap-3">
        <div className="flex items-center gap-4">
          <div className="grid grid-cols-2 w-fit">
            <Image
              className="rounded-lg m-1"
              src={img}
              width={20}
              height={20}
              alt={auction}
            />
            <Image
              className="rounded-lg m-1"
              src={img}
              width={20}
              height={20}
              alt={auction}
            />
            <Image
              className="rounded-lg m-1"
              src={img}
              width={20}
              height={20}
              alt={auction}
            />
            <Image
              className="rounded-lg m-1"
              src={img}
              width={20}
              height={20}
              alt={auction}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">{auction}</span>
            <span className="text-xs">{date}</span>
          </div>
        </div>

        <div className="text-xs px-2">
          <span className="border-r bg-[#EAFFF0]  text-pry-color text-xs py-1 px-2 rounded-full border border-solid border-pry-color mr-2 font-medium">
            {status}
          </span>

          <span className="px-2 text-[#E23030] border-r border-l border-gray-300 font-medium">
            {time}
          </span>
          <span className="pl-2 font-semibold">{amount} items</span>
        </div>
      </section>
    </div>
  );
};

export default TrendingLots;
