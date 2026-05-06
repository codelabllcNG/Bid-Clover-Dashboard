import React, { useState } from "react";
import Layout from "@/components/Layout";
import { FiChevronsRight } from "react-icons/fi";
import Image from "next/image";
import { useRouter } from "next/router";
import PickupModal from "@/components/delivery/PickupModal";
import NewRequestTable from "@/components/delivery/NewRequestTable";
import CompletedTable from "@/components/delivery/CompletedTable";
import ProcessedTable from "@/components/delivery/ProcessedTable";
import RiderModal from "@/components/delivery/RiderModal";
import { RiSearchLine } from "react-icons/ri";
import { LuListFilter } from "react-icons/lu";

const Delivery = () => {
  const [currentTab, setCurrentTab] = useState("request");
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);
  const [isRiderModalOpen, setIsRiderModalOpen] = useState(false);

  // modal functions
  const openRiderModal = () => {
    setIsRiderModalOpen(true);
  };
  const closeRiderModal = () => {
    setIsRiderModalOpen(false);
  };
  const openModal = () => {
    setIsPickupModalOpen(true);
  };
  const closeModal = () => {
    setIsPickupModalOpen(false);
  };
  const tabsHandler = (name) => {
    setCurrentTab(name);
  };

  const router = useRouter();
  return (
    <Layout page="Delivery">
      <PickupModal isOpen={isPickupModalOpen} onClose={closeModal} />
      <RiderModal isOpen={isRiderModalOpen} onClose={closeRiderModal} />
      <div className="w-full">
        <section className="flex items-center justify-between my-8">
          <div className="flex items-center py-1 px-1 rounded-full border border-solid border-pry-color">
            <button className="bg-[#95C08B] rounded-full px-4 py-1 mr-4 text-lg font-medium">
              Delivery
            </button>
            <button
              onClick={() => router.push("/delivery/pickup")}
              className="border-l border-solid border-pry-color py-1 px-4 text-lg font-medium"
            >
              Pickup
            </button>
          </div>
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
              <LuListFilter size="1em" />
            </span>
          </div>
        </section>
        <section className="flex items-center justify-center gap-5">
          <button
            onClick={() => tabsHandler("request")}
            className={`${
              currentTab === "request"
                ? "border-b-2 border-solid border-gray-300"
                : ""
            } pb-[2px]`}
          >
            New Request
          </button>
          <button
            onClick={() => tabsHandler("processed")}
            className={`${
              currentTab === "processed"
                ? "border-b-2 border-solid border-gray-300"
                : ""
            } pb-[2px]`}
          >
            Proccessed Delivery
          </button>
          <button
            onClick={() => tabsHandler("completed")}
            className={`${
              currentTab === "completed"
                ? "border-b-2 border-solid border-gray-300"
                : ""
            } pb-[2px]`}
          >
            Completed
          </button>
        </section>

        {/* table */}

        {currentTab === "request" ? (
          <NewRequestTable openModal={openModal} />
        ) : null}
        {currentTab === "completed" ? <CompletedTable /> : null}
        {currentTab === "processed" ? (
          <ProcessedTable openModal={openRiderModal} />
        ) : null}
      </div>
    </Layout>
  );
};

export default Delivery;
