import Layout from "@/components/Layout";
import Image from "next/image";
import React from "react";
import { BsAlarmFill } from "react-icons/bs";
import { FaCalendarAlt } from "react-icons/fa";

const Warehousing = () => {
  return (
    <Layout page="&#8592;	Listings">
      <div className="w-[80%] mx-auto border border-solid border-gray-400 p-4 rounded-md mt-10">
        <h2 className="mb-4 text-lg font-semibold">Warehousing & Inventory</h2>
        <p>Buzz lightyear limited edition action figure</p>
        <div className="flex gap-4 items-center mt-4">
          <Image
            className="rounded-full"
            src="/images/avatar.jpg"
            width={32}
            height={32}
            alt="profile"
          />
          <span className="text-[0.9rem]">Samantha Rose</span>
          <span className="text-[0.9rem]">Fashion</span>
        </div>
        <p className="mt-4 text-sm">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
          consequuntur earum minima nesciunt eaque laboriosam necessitatibus
          laborum reprehenderit odit placeat magni doloribus quos pariatur
          quasi, quibusdam consequatur inventore eum deserunt voluptatibus esse
          qui perspiciatis ipsam. At ratione facilis est soluta.
        </p>
        <div className="grid grid-cols-2 gap-4 my-8">
          <div>
            <label
              htmlFor="date"
              className="block mb-2 text-sm font-medium text-gray-90"
            >
              Arrival Date
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 rounded-l-md">
                <FaCalendarAlt size="1.5rem" color="#487354" />
              </span>
              <input
                type="text"
                id="date"
                className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                placeholder="Enter arrival date"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="time"
              className="block mb-2 text-sm font-medium text-gray-90"
            >
              Arrival Time
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 rounded-l-md">
                <BsAlarmFill size="1.5rem" color="#487354" />
              </span>
              <input
                type="text"
                id="date"
                className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                placeholder="Enter arrival time"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="block mb-2 text-sm font-medium">Warehouse Section</p>
            <input
              className="flex items-center border border-solid border-gray-300 rounded-md h-10 w-full px-3"
              placeholder="Enter warehouse"
            />
          </div>
          <div>
            <p className="block mb-2 text-sm font-medium">Inventory Section</p>
            <input
              className="flex items-center border border-solid border-gray-300 rounded-md h-10 w-full px-3"
              placeholder="Enter second name"
            />
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <button className="bg-[#487354] text-white w-52 rounded-md py-2">
            Save warehouse details
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Warehousing;
