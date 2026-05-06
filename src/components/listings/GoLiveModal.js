import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { MdWavingHand } from "react-icons/md";
import BiddingRulesModal from "./BiddingRulesModal";

const GoLiveModal = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [isBiddingRulesModalOpen, setIsBiddingRulesModalOpen] = useState(false);
  const router = useRouter();

  const openModal = () => {
    setIsBiddingRulesModalOpen(true);
    onClose();
  };
  const closeModal = () => {
    setIsBiddingRulesModalOpen(false);
  };

  return (
    <>
      <BiddingRulesModal
        isOpen={isBiddingRulesModalOpen}
        onClose={closeModal}
      />
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black opacity-50"
        ></div>
        <div className="relative z-10 w-[35rem] bg-white p-4 rounded-lg shadow-lg">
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

            <p className="text-pry-color mt-5 mb-3 text-sm text-center">
              You’re about to go{" "}
              <span className="text-red-800 font-bold">LIVE</span> Claim
              <span className="font-bold">
                {" "}
                #1375963 - Buzz lightyear limited edition action figure
              </span>
            </p>
          </div>

          <div className="w-[80%] mx-auto flex items-center gap-5">
            <button
              className="w-full text-pry-color font-semibold text-md"
              onClick={() => router.push("/listings/preview-listing")}
            >
              Preview Approved Listing
            </button>
            <button
              type="submit"
              onClick={openModal}
              className={`w-full mt-3 rounded text-md text-white px-3 py-2 font-semibold ${
                loading
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : "bg-pry-color text-white"
              }`}
            >
              {loading ? "Loading..." : "Set Bidding Rules"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default GoLiveModal;
