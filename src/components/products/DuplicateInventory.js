import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Image from "next/image";
import React, { useState } from "react";
import toast from "react-hot-toast";

const DuplicateInventory = ({ isOpen, onClose, duplicate }) => {
  const [quantity, setQuantity] = useState("");

  const { duplicateInventory, duplicateLoading } = useInventoryStore(
    (state) => state
  );

  const duplicateHandler = (e) => {
    e.preventDefault();

    if (!quantity) {
      toast.error("Enter a quantity");
      return;
    }

    duplicateInventory(duplicate.id, duplicate.images, quantity, () => {
      setQuantity("");
      onClose();
    });
  };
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
        <div className="relative z-10 w-[35rem] h-fit bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          <Image
            src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <h2 className="text-xl font-semibold my-4">Duplicate Inventory </h2>

            <form>
              <div className="w-full mb-6">
                <label
                  className="block mb-1 text-sm font-semibold text-[#333232]"
                  htmlFor="quantity"
                >
                  Quantity
                </label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-11 px-2.5"
                />
              </div>
            </form>
            <div className="w-[80%] mx-auto flex items-center gap-5 mt-6">
              <button
                className="w-full text-pry-color font-semibold text-lg"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={duplicateLoading}
                onClick={duplicateHandler}
                className={`w-full rounded text-white px-3 py-2 font-semibold ${
                  duplicateLoading
                    ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                    : "bg-pry-color text-white"
                }`}
              >
                {duplicateLoading ? "Loading..." : "Approve"}
              </button>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default DuplicateInventory;
