import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Image from "next/image";
import React, { useState } from "react";
import { Carousel } from "flowbite-react";

const ViewInventoryModal = ({ isOpen, onClose, currInventory }) => {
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
              {currInventory?.inventory_name}
            </h2>

            {currInventory?.inventory_images?.length > 0 ? (
              <div className="h-56 sm:h-64 xl:h-80 2xl:h-96">
                <Carousel>
                  {currInventory?.inventory_images?.map((image, index) => (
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
              <p>{currInventory.inventory_description}</p>
            </div>

            <div className="mt-4">
              <h5 className="font-medium">Amazon link</h5>
              <p>{currInventory.inventory_amazon_link}</p>
            </div>

            <section className="mt-4 flex justify-between">
              <div>
                <h5 className="font-medium">Arrival Date</h5>
                <p>{currInventory.inventory_arrival_date}</p>
              </div>
              <div>
                <h5 className="font-medium">Arrival Time</h5>
                <p>{currInventory.inventory_arrival_time}</p>
              </div>
              <div>
                <h5 className="font-medium">Inventory Status</h5>
                <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                  {currInventory.inventory_status}
                </span>
              </div>
            </section>

            <section className="mt-4 flex justify-between">
              <div>
                <h5 className="font-medium">Barcode</h5>
                <p>{currInventory.inventory_barcode}</p>
              </div>
              <div>
                <h5 className="font-medium">Brand</h5>
                <p>{currInventory.inventory_brand}</p>
              </div>
              <div>
                <h5 className="font-medium">Warehouse Section</h5>
                <p>{currInventory.inventory_warehouse_section}</p>
              </div>
            </section>
          </section>
        </div>
      </div>
    </>
  );
};

export default ViewInventoryModal;
