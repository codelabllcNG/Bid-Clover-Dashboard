import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Image from "next/image";
import React, { useState } from "react";
import { Carousel } from "flowbite-react";

const ViewProductModal = ({ isOpen, onClose, currentProduct }) => {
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
            src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <h2 className="text-xl font-semibold my-4">
              {currentProduct?.name}
            </h2>

            {currentProduct?.product_images?.length > 0 ? (
              <div className="h-56 sm:h-64 xl:h-80 2xl:h-96">
                <Carousel>
                  {currentProduct?.product_images?.map((image, index) => (
                    // <Image
                    //   key={index}
                    //   src={image}
                    //   width={400}
                    //   height={400}
                    //   alt="inventory item"
                    //   priority={true}
                    // />
                    <img
                      key={index}
                      src={image}
                      className="rounded-sm w-full object-cover"
                      alt="inventory item"
                    />
                  ))}
                </Carousel>
              </div>
            ) : null}

            <div className="mt-4">
              <h5 className="font-medium">Description</h5>
              <p>{currentProduct.description}</p>
            </div>

            <div className="mt-4">
              <h5 className="font-medium">Quantity in Stock</h5>
              <p>{currentProduct.stock} product(s)</p>
            </div>

            <section className="mt-4 flex justify-between">
              <div>
                <h5 className="font-medium">Price</h5>
                <p>${currentProduct.price}</p>
              </div>{" "}
              <div>
                <h5 className="font-medium">Product Status</h5>
                <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                  {currentProduct.stock_status}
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
