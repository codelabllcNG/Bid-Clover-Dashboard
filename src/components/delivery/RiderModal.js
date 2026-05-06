import Image from "next/image";
import React, { useState } from "react";
import { MdWavingHand } from "react-icons/md";

const RiderModal = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [riderSelection, setRiderSelection] = useState(false);

  const closeHandler = () => {
    onClose();
    setRiderSelection(false);
  };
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
        <div className="relative z-10 min-h-[400px] w-[35rem] bg-white p-4 rounded-lg shadow-lg">
          {riderSelection ? (
            <section className="w-full relative">
              <div>
                <h2 className="text-xl font-semibold my-7 flex justify-center items-center gap-2">
                  Rider Selection
                </h2>
                <div
                  onClick={onClose}
                  className="absolute cursor-pointer top-[-2rem] left-1"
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
                <div className="w-full">
                  <div className="flex justify-between items-center mb-2">
                    <label
                      htmlFor="countries"
                      className="block text-sm font-medium"
                    >
                      Rider
                    </label>
                    <p className="text-xs text-red-600">
                      *Only available riders will be displayed
                    </p>
                  </div>
                  <select
                    id="countries"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-9 px-2.5"
                  >
                    <option>Select a rider</option>
                    <option value="US">John Boyega</option>
                    <option value="CA">Sara March</option>
                    <option value="FR">Cassy Luke</option>
                    <option value="DE">Jenny Fae</option>
                  </select>
                </div>
              </div>

              <div className="w-[80%] mx-auto flex items-center gap-5 absolute bottom-[-200px] left-1/2 transform -translate-x-1/2">
                <button
                  className="w-full text-pry-color font-semibold text-lg"
                  onClick={closeHandler}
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
                  {loading ? "Loading..." : "Approve"}
                </button>
              </div>
            </section>
          ) : (
            <section>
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
                  src="/images/Messenger-pana 1.png"
                  width={140}
                  height={140}
                  alt="Bidclover"
                />

                <p className="text-black mt-5 mb-3 text-lg text-center">
                  A rider is being assigned to this delivery, you will be
                  notified once one accepts
                </p>
              </div>

              <div className="w-[80%] mt-6 mx-auto flex items-center gap-5">
                <button
                  className="w-full text-pry-color font-semibold text-lg"
                  onClick={closeHandler}
                >
                  Cancel
                </button>
                <button
                  onClick={() => setRiderSelection(true)}
                  type="submit"
                  className={`w-full mt-3 rounded text-white px-3 py-2 font-semibold bg-pry-color`}
                >
                  Select Rider
                </button>
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
};

export default RiderModal;
