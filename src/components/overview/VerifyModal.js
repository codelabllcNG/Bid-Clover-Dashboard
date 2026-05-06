import Image from "next/image";
import React, { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { MdWavingHand } from "react-icons/md";

const VerifyModal = ({ isOpen, onClose }) => {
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
                className="w-20"
                src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
                width={170}
                height={100}
                alt="Bidclover"
              />
            </div>
          </div>

          <div className="grid place-items-center">
            <Image
              className="rounded-full w-32 h-32"
              src="/images/avatar.jpg"
              width={170}
              height={170}
              alt="profile photo"
            />

            <p className="text-pry-color mt-5 mb-3 text-sm">
              You’re about to go{" "}
              <span className="text-red-800 font-bold">Confirm</span> this
              seller <span className="font-bold">Samara James</span>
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
              {loading ? "Loading..." : "Confirm Seller"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default VerifyModal;
