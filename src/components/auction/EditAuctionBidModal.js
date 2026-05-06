import { auctionStore } from "@/zustand-store/auctionStore";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const EditAuctionBidModal = ({ isOpen, onClose, selectedBid }) => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [buyNow, setBuyNow] = useState("");

  // Function to format date to YYYY-MM-DD
  const formatDate = (dateString) => {
    if (!dateString) return null; // Handle empty or null input

    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Adding 1 as getMonth() is zero-based
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    setStartDate(formatDate(selectedBid?.bid_start_date));
    setEndDate(formatDate(selectedBid?.bid_end_date));
    setStartTime(selectedBid?.bid_start_time);
    setEndTime(selectedBid?.bid_end_time);
  }, [selectedBid]);

  const { editAuctionBid, loading } = auctionStore((state) => state);

  const editBidHandler = () => {
    if (!startDate || !endDate || !startTime || !endTime) {
      toast.error("All fields are required!");
      return;
    }

    editAuctionBid(
      selectedBid.bid_id,
      startDate,
      startTime,
      endDate,
      endTime,
      buyNow,
      () => {
        onClose();
        setStartDate("");
        setStartTime("");
        setEndDate("");
        setEndTime("");
      }
    );
  };

  const closeHandler = () => {
    onClose();
    setStartDate("");
    setStartTime("");
    setEndDate("");
    setEndTime("");
  };

  return (
    <>
      <div
        className={`custom-scrollbar overflow-y-auto fixed inset-0 z-50 flex items-center justify-center ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div
          onClick={closeHandler}
          className="fixed inset-0 bg-black opacity-50"
        ></div>
        <div className="relative z-10 w-[35rem] h-fit bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          <Image
            src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <h2 className="text-xl font-semibold my-4">Edit Bid Time</h2>
            <form>
              <section className="flex gap-6 items-center">
                <div className="mb-6 w-full">
                  <label
                    htmlFor="startDate"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Start Date
                  </label>

                  <input
                    type="date"
                    id="startDate"
                    onChange={(e) => setStartDate(e.target.value)}
                    value={startDate}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  />
                </div>

                <div className="mb-6 w-full">
                  <label
                    htmlFor="endDate"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    End Date
                  </label>

                  <input
                    type="date"
                    id="endDate"
                    onChange={(e) => setEndDate(e.target.value)}
                    value={endDate}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  />
                </div>
              </section>

              <section className="flex gap-6 items-center">
                <div className="mb-6 w-full">
                  <label
                    htmlFor="startTime"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Start Time
                  </label>

                  <input
                    type="time"
                    id="startTime"
                    onChange={(e) => setStartTime(e.target.value)}
                    value={startTime}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  />
                </div>

                <div className="mb-6 w-full">
                  <label
                    htmlFor="endTime"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    End Time
                  </label>

                  <input
                    type="time"
                    id="endTime"
                    onChange={(e) => setEndTime(e.target.value)}
                    value={endTime}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  />
                </div>
              </section>
              <div className="mb-6 w-full">
                <label
                  htmlFor="buyNow"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Change Buy Now Price
                </label>

                <input
                  type="text"
                  id="buyNow"
                  placeholder="2.00"
                  onChange={(e) => setBuyNow(e.target.value)}
                  value={buyNow}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                />
              </div>
            </form>
          </section>

          <div className="w-[80%] mx-auto flex items-center gap-5 mt-6">
            <button
              className="w-full text-pry-color font-semibold text-lg"
              onClick={closeHandler}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              onClick={editBidHandler}
              className={`w-full rounded text-white px-3 py-2 font-semibold ${
                loading
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : "bg-pry-color text-white"
              }`}
            >
              {loading ? "Loading..." : "Save"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditAuctionBidModal;
