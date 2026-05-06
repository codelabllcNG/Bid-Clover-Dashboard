import { auctionStore } from "@/zustand-store/auctionStore";
import Image from "next/image";
import React, { useState } from "react";
import toast from "react-hot-toast";

const UploadProductsModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [description, setDescription] = useState("");
  const [maxBids, setMaxBids] = useState("");
  const [excelFile, setExcelFile] = useState(null);

  const { uploadProducts, loading } = auctionStore((state) => state);

  const uploadHandler = () => {
    if (
      // !name ||
      // !startDate ||
      // !endDate ||
      // !startTime ||
      // !endTime ||
      // !description ||
      // !maxBids ||
      !excelFile
    ) {
      toast.error("You must pick a file!");
      return;
    }

    uploadProducts(
      name,
      description,
      startDate,
      startTime,
      endDate,
      endTime,
      maxBids,
      excelFile,
      () => {
        onClose();
        setName("");
        setStartDate("");
        setStartTime("");
        setEndDate("");
        setEndTime("");
        setDescription("");
        setMaxBids("");
      }
    );
  };

  const closeHandler = () => {
    onClose();
    setName("");
    setStartDate("");
    setStartTime("");
    setEndDate("");
    setEndTime("");
    setDescription("");
    setMaxBids("");
  };

  return (
    <>
      <div
        className={`custom-scrollbar overflow-y-auto fixed inset-0 z-[60] flex items-center justify-center ${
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
            <h2 className="text-xl font-semibold my-4">Upload New Products</h2>
            <form>
              {/* <div className="mb-6">
                <label
                  htmlFor="name"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Lot Name
                </label>

                <input
                  type="text"
                  id="name"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Enter name"
                />
              </div> */}

              {/* <section className="flex gap-6 items-center">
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
              </section> */}

              {/* <section className="flex gap-6 items-center">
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
              </section> */}

              {/* <div className="w-full mb-6">
                <label
                  className="block mb-1 text-sm font-semibold text-[#333232]"
                  htmlFor="maxBids"
                >
                  Max Bids
                </label>
                <input
                  type="number"
                  id="maxBids"
                  name="maxBids"
                  value={maxBids}
                  onChange={(e) => setMaxBids(e.target.value)}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Enter max bids"
                />
              </div> */}

              <div className="w-full mb-6">
                <label
                  className="block mb-1 text-sm font-semibold text-[#333232]"
                  htmlFor="excelFile"
                >
                  Excel File
                </label>
                <input
                  type="file"
                  id="excelFile"
                  name="excelFile"
                  onChange={(e) => setExcelFile(e.target.files[0])}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                />
              </div>

              {/* <div className="mb-6">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="description"
                >
                  Auction Description
                </label>
                <textarea
                  id="description"
                  rows="4"
                  onChange={(e) => setDescription(e.target.value)}
                  value={description}
                  className="block p-2.5 w-full text-sm text-gray-900 border border-solid border-gray-300 outline-none rounded-md resize-none"
                  placeholder="Write description here..."
                ></textarea>
              </div> */}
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
              onClick={uploadHandler}
              className={`w-full rounded text-white px-3 py-2 font-semibold ${
                loading
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : "bg-pry-color text-white"
              }`}
            >
              {loading ? "Loading..." : "Upload"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default UploadProductsModal;
