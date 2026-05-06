import Image from "next/image";
import React from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaCalendar, FaLightbulb } from "react-icons/fa";
import { HiBell } from "react-icons/hi";
import { FaBitbucket } from "react-icons/fa";
import CountDown from "../CountDown";
import { useRouter } from "next/router";

const LotCard = ({ auction }) => {
  const router = useRouter();
  function timeToSeconds(timeString) {
    const [hours, minutes, seconds] = timeString.split(":").map(Number);
    if (isNaN(hours) || isNaN(minutes) || isNaN(seconds)) {
      return 0;
    }
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;
    return totalSeconds;
  }
  return (
    <div className="rounded-lg cursor-pointer  duration-300">
      <div className="p-4 bg-pry-color text-white rounded-t-2xl">
        <div className="flex justify-between items-center">
          <p className="text-xs font-light">
            <span className="underline decoration-2 underline-offset-[6.5px]">
              LOT
            </span>{" "}
            NAME
          </p>
          <p className="text-xs font-light">
            AMOUNT OF{" "}
            <span className="underline decoration-2 underline-offset-[6.5px]">
              ITEMS
            </span>
          </p>
        </div>
        <div className="flex justify-between items-center mt-2">
          <p className="text-lg sm:text-xl font-bold">
            {auction.auction_title}
          </p>
          <p className="z-50 flex items-center gap-1">
            {/* <p className="z-50 flex items-center gap-1 mr-8"> */}
            <FaBitbucket />{" "}
            <span className="font-medium text-lg">
              {auction.items_number_count}
            </span>
          </p>
        </div>
      </div>

      <div className="border-x border-b rounded-b-lg border-pry-color">
        {/* <div className="flex justify-end items-center px-4">
          <div className="flex justify-center items-center p-4 bg-pry-color rounded-3xl -mt-[2.9rem] -mr-[16px]">
            <div className="w-fit h-fit flex justify-center items-center pt-1 cursor-pointer bg-pry-color">
              <BsThreeDotsVertical className="w-6 h-6 text-white" />
            </div>
          </div>
        </div> */}

        <div className={`grid grid-cols-6 sm:grid-cols-3 gap-2 mt-2  px-2 `}>
          {auction?.bid_images.map((item, i) => (
            <img
              key={i}
              className={`${i > 8 ? "sm:hidden" : ""} w-16 h-16`}
              src={item || "/images/pot.png"}
              alt="Product image"
              width={100}
              height={70}
            />
          ))}
        </div>

        <div className="flex justify-center items-center mt-2">
          <button
            onClick={() => {
              router.push(`/auction/auction-details/${auction.auction_lot}`);
            }}
            className="w-[80%] border flex items-center justify-center px-[7.5rm] py-[0.9rem] sm:py-4 rounded-md text-pry-color duration-300 hover:bg-gray-50 gap-x-2 text-xs sm:text-base font-bold"
          >
            <FaLightbulb className="w-5 h-5 text-pry-color" /> View all Items
          </button>
        </div>

        <div className="flex justify-center items-center my-2 sm:my-4 gap-x-3">
          {timeToSeconds(auction.countdown) < 1 ? (
            <p className="text-red-600 text-sm sm:text-base font-semibold ">
              CLOSED
            </p>
          ) : (
            <p className="text-gray-600 flex justify-center items-center gap-2 text-sm sm:text-base font-medium">
              <span>CLOSES IN : </span>
              <span className="text-red-800">
                <CountDown seconds={timeToSeconds(auction.countdown)} />
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LotCard;
