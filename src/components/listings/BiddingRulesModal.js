import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { BsCalendarDate } from "react-icons/bs";
import { MdWavingHand } from "react-icons/md";

const BiddingRulesModal = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  return (
    <>
      <div
        className={`custom-scrollbar overflow-y-auto fixed inset-0 z-50 flex items-center justify-center ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black opacity-50"
        ></div>
        <div className="relative z-10 h-[35rem] w-[55rem] bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          <Image
            src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <div>
              <h2 className="text-xl font-semibold my-4">Bidding Rules</h2>
            </div>
            <div className="mb-4">
              <h5>Product Name</h5>
              <p className="text-pry-color font-normal">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Error,
                amet.
              </p>
            </div>
            <div className="mb-4">
              <h5>Listing Number</h5>
              <p>#343455</p>
            </div>

            <div className="mb-6">
              <label
                htmlFor="biddingIncrements"
                className="block mb-1 text-md font-normal text-gray-90"
              >
                Bidding Increments
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 rounded-l-md text-lg">
                  $
                </span>
                <input
                  type="text"
                  id="date"
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Enter amount"
                />
              </div>
            </div>

            <div className="w-full mb-6">
              <label
                htmlFor="countries"
                className="block mb-1 text-md font-normal text-gray-90"
              >
                Bidding Duration
              </label>
              <select
                id="countries"
                className="border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-11 px-2.5"
              >
                <option>Select time frame</option>
                <option value="US">John Boyega</option>
                <option value="CA">Sara March</option>
                <option value="FR">Cassy Luke</option>
                <option value="DE">Jenny Fae</option>
              </select>
            </div>

            <div className="flex gap-6 mb-6">
              <div className="w-full">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="startDate"
                >
                  Start Date
                </label>
                <input
                  type="date"
                  className="focus:ring-0 rounded-md border-gray-400 w-full text-sm focus:border-pry-color h-11"
                />
              </div>
              <div className="w-full">
                <div className="flex justify-between items-center mb-1">
                  <label
                    htmlFor="endDate"
                    className="block text-md font-normal text-gray-90"
                  >
                    End Date
                  </label>
                  <p className="text-xs text-red-600">
                    *Only available riders will be displayed
                  </p>
                </div>
                <input
                  type="date"
                  className="focus:ring-0 rounded-md border-gray-400 w-full text-sm focus:border-pry-color h-11"
                />
              </div>
            </div>

            <div className="flex gap-6 mb-6">
              <div className="w-full">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="startTime"
                >
                  Start Time
                </label>
                <input
                  type="time"
                  className="focus:ring-0 rounded-md border-gray-400 w-full text-sm focus:border-pry-color h-11"
                />
              </div>
              <div className="w-full">
                <div className="flex justify-between items-center mb-1">
                  <label
                    htmlFor="endTime"
                    className="block text-md font-normal text-gray-90"
                  >
                    End Time
                  </label>
                  <p className="text-xs text-red-600">
                    *Only available riders will be displayed
                  </p>
                </div>
                <input
                  type="time"
                  className="focus:ring-0 rounded-md border-gray-400 w-full text-sm focus:border-pry-color h-11"
                />
              </div>
            </div>

            <div className="w-full mb-6">
              <label
                htmlFor="countries"
                className="block mb-1 text-md font-normal text-gray-90"
              >
                Add to Auction Lot
              </label>
              <select
                id="countries"
                className="border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-11 px-2.5"
              >
                <option>Select time frame</option>
                <option value="US">John Boyega</option>
                <option value="CA">Sara March</option>
                <option value="FR">Cassy Luke</option>
                <option value="DE">Jenny Fae</option>
              </select>
            </div>
          </section>

          <button
            type="submit"
            className={`w-full mt-3 rounded text-md text-white px-3 py-2 font-semibold ${
              loading
                ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                : "bg-pry-color text-white"
            }`}
          >
            {loading ? "Loading..." : "GO LIVE"}
          </button>
        </div>
      </div>
    </>
  );
};

export default BiddingRulesModal;
