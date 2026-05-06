import React, { useState } from "react";
import Layout from "@/components/Layout";
import { FiChevronsRight } from "react-icons/fi";
import Image from "next/image";
import { useRouter } from "next/router";
import { RiSearchLine } from "react-icons/ri";
import { LuListFilter } from "react-icons/lu";
import NewListingsTable from "@/components/listings/NewListingsTable";
import ListedTable from "@/components/listings/ListedTable";
import LiveTable from "@/components/listings/LiveTable";

const Listings = () => {
  const [currentTab, setCurrentTab] = useState("new");

  const tabsHandler = (name) => {
    setCurrentTab(name);
  };

  return (
    <Layout page="Listings">
      <div className="w-full">
        <section className="flex items-center justify-between my-8">
          <section className="flex items-center justify-center gap-5">
            <button
              onClick={() => tabsHandler("new")}
              className={`${
                currentTab === "new"
                  ? "border-b-2 border-solid border-gray-300"
                  : ""
              } pb-[2px]`}
            >
              New Listings
            </button>
            <button
              onClick={() => tabsHandler("listed")}
              className={`${
                currentTab === "listed"
                  ? "border-b-2 border-solid border-gray-300"
                  : ""
              } pb-[2px]`}
            >
              Listed
            </button>
            <button
              onClick={() => tabsHandler("live")}
              className={`${
                currentTab === "live"
                  ? "border-b-2 border-solid border-gray-300"
                  : ""
              } pb-[2px]`}
            >
              Live
            </button>
          </section>

          <div className="flex gap-4">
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
              <LuListFilter size="1rem" />
            </span>
          </div>
        </section>

        {/* tables */}
        {currentTab === "new" ? <NewListingsTable /> : null}
        {currentTab === "listed" ? <ListedTable /> : null}
        {currentTab === "live" ? <LiveTable /> : null}
      </div>
    </Layout>
  );
};

export default Listings;
