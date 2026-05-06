import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Image from "next/image";
import React, { useState } from "react";
import { Carousel } from "flowbite-react";

const ViewProductModal = ({ isOpen, onClose, currentOrder }) => {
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
        <div className="relative z-10 w-[35rem] h-[90%] bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          <Image
            src={currentOrder?.product_image}
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <h2 className="text-xl font-semibold my-4">
              {currentOrder?.product_name}
            </h2>

            <div className="mt-4">
              <h5 className="font-medium">Buyer</h5>
              <p>
                {currentOrder?.customer_info?.name} -{" "}
                {currentOrder?.customer_info?.email}
              </p>
            </div>

            <div className="mt-4">
              <h5 className="font-medium">Delivery Info</h5>
              <p>
                {" "}
                {currentOrder?.shipping === "pick-up"
                  ? "Pick up - " + currentOrder?.pick_up
                  : currentOrder?.shipping === "delivery"
                  ? "Ship to - " + currentOrder?.delivery_address
                  : ""}
              </p>
            </div>

            <div className="mt-4">
              <h5 className="font-medium">Quantity</h5>
              <p>{currentOrder.product_qty}</p>
            </div>

            <section className="mt-4 flex justify-between">
              <div>
                <h5 className="font-medium">Price</h5>
                <p>${currentOrder.product_price}</p>
              </div>{" "}
              <div>
                <h5 className="font-medium">Order Status</h5>
                <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                  {currentOrder.order_status}
                </span>
              </div>
            </section>
          </section>
        </div>
      </div>
    </>
  );
};

export default ViewProductModal;
