import Image from "next/image";
import React, { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { MdWavingHand } from "react-icons/md";

const PickupModal = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  return (
    <>
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black opacity-50"
        ></div>
        <div className=" relative z-10 w-[35rem] bg-white p-4 rounded-lg shadow-lg">
          <div>
            <h2 className="text-xl font-semibold mb-4 flex justify-center items-center gap-2">
              Hi, there <MdWavingHand color="#fbc433" />
            </h2>
            <div
              onClick={onClose}
              className="absolute cursor-pointer top-3 left-3"
            >
              <Image
                src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
                width={70}
                height={30}
                alt="Bidclover"
              />
            </div>
          </div>

          <div className="grid place-items-center">
            <Image
              src="/images/freepik--Boxes--inject-36.png"
              width={140}
              height={140}
              alt="Bidclover"
            />

            <p className="text-pry-color mt-5 mb-3 text-lg text-center">
              You’re about to start{" "}
              <span className="text-red-800 font-bold">
                PROCESSING DELIVERY
              </span>{" "}
              Claim
              <span className="font-bold">
                {" "}
                #1375963 - Buzz lightyear limited edition action figure
              </span>
            </p>
          </div>

          <div className="w-[80%] mx-auto flex items-center gap-5">
            <button
              className="w-full text-pry-color font-semibold text-lg"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`w-full mt-3 rounded text-white px-3 py-2 font-semibold ${
                loading
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : "bg-pry-color text-white"
              }`}
            >
              {loading ? "Loading..." : "Confirm Order"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PickupModal;
