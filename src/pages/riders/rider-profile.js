import React, { useState } from "react";
import Layout from "@/components/Layout";
import { HiUserGroup } from "react-icons/hi";
import {
  BsCashCoin,
  BsFillFlagFill,
  BsThreeDotsVertical,
} from "react-icons/bs";
import { Dropdown } from "flowbite-react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import RiderInfoCard from "@/components/riders/RiderInfoCard";
import RiderStatCard from "@/components/riders/RiderStatCard";
import Pagination from "@/components/overview/Pagination";
import { RiSearchLine } from "react-icons/ri";
import { LuListFilter } from "react-icons/lu";
import { useRouter } from "next/router";
import Deliveries from "@/components/riders/Deliveries";
import Reviews from "@/components/riders/Reviews";

const RiderProfile = () => {
  const [currentTab, setCurrentTab] = useState("deliveries");
  const router = useRouter();
  return (
    <Layout page="Rider Profile" back={true}>
      <div className="flex gap-6">
        {/* left */}
        <section className="w-60 border border-solid border-gray-400 rounded-md p-2 mt-8">
          <div className="w-full grid place-items-center h-28 bg-[#95C08B]">
            <Image
              src="/images/BidClover Brand Identity Guidelines-24 1 1 (1).png"
              width={100}
              height={60}
              alt="Bidclover"
            />
          </div>
          <Image
            className="w-36 h-32 -mt-16 mx-auto rounded-full"
            src="/images/avatar2.jpg"
            width={200}
            height={200}
            alt="Bidclover"
          />

          <h4 className="text-ms text-pry-color font-semibold mt-4 mb-3 text-center">
            Jadon Saundas
          </h4>
          <div className="flex items-center justify-center gap-4 pb-6 border-b border-solid border-gray-300">
            <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
              Available
            </span>
            <div className="flex items-center">
              <FaStar color="#F2C94C" />
              <FaStar color="#F2C94C" />
              <FaStar color="#F2C94C" />
              <FaStar color="#F2C94C" />
              <FaStar />
            </div>
          </div>
          <div className="mt-5">
            <RiderInfoCard title="Rider ID" value="ID-233424" />
            <RiderInfoCard title="Email" value="Something@example.com" />
            <RiderInfoCard title="Rider ID" value="ID-233424" />
          </div>
        </section>

        {/* right */}
        <section className="w-full border border-solid border-gray-400 rounded-md p-4 mt-8 flex-1 overflow-x-auto">
          <div className="border border-solid border-[#929191ab] rounded-md py-2 w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1 gap-y-8">
            <RiderStatCard
              icon={HiUserGroup}
              title="Total Remitance"
              amount="5,000"
            />
            <RiderStatCard
              icon={HiUserGroup}
              title="Accepted Requests"
              amount="20"
            />
            <RiderStatCard
              icon={HiUserGroup}
              title="Rejected Requests"
              amount="12"
            />
            <RiderStatCard
              icon={BsCashCoin}
              title="Completed Requests"
              amount="8"
            />
            <RiderStatCard
              icon={HiUserGroup}
              title="Total Items Sold"
              amount="20"
            />
          </div>

          <div className="flex items-center px-1 py-1 rounded-full border border-solid border-pry-color w-max mt-8 mb-6">
            <button
              onClick={() => setCurrentTab("deliveries")}
              className={`${
                currentTab === "deliveries" ? "bg-[#95C08B] rounded-full" : ""
              }  border-r border-solid border-pry-color font-semibold px-4 mr-4 text-lg`}
            >
              Deliveries
            </button>
            <button
              className={`${
                currentTab === "reviews" ? "bg-[#95C08B] rounded-full" : ""
              }  border-l border-solid border-pry-color px-4 font-semibold text-lg`}
              onClick={() => setCurrentTab("reviews")}
            >
              Reviews
            </button>
          </div>

          <div className="flex gap-6 justify-end items-center">
            <div className="flex items-center w-fit h-9 bg-white rounded-full">
              <input
                className="flex-1  rounded-l-full pl-4 h-7 text-sm border border-solid border-gray-300 focus:outline-none"
                type="text"
                placeholder="Search"
              />
              <div className="px-2 pt-1 cursor-pointer bg-pry-color h-7 rounded-r-full">
                <span className="mt-0.5 inline-block">
                  <RiSearchLine color="#fff" size="1rem" />
                </span>
              </div>
            </div>
            <span className="flex items-center text-pry-color gap-1 text-sm">
              <span>Sort by</span>
              <LuListFilter size="1em" />
            </span>
          </div>

          {currentTab === "deliveries" ? <Deliveries /> : <Reviews />}

          <Pagination />
        </section>
      </div>
    </Layout>
  );
};

export default RiderProfile;
