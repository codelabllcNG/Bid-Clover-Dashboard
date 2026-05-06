import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Image from "next/image";
import React, { useState } from "react";
import { Carousel } from "flowbite-react";

const WonItemModal = ({ isOpen, onClose, selected }) => {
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
        <div className="relative z-10 w-[55rem] h-[90%] bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          <Image
            src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <h2 className="text-xl font-semibold my-4">
              {selected?.bid_title}
            </h2>

            {selected?.bid_images?.length > 0 ? (
              <div className="h-56 sm:h-64 xl:h-80 2xl:h-96">
                <Carousel>
                  {selected?.bid_images?.map((image, index) => (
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

            <section className="my-4">
              <h4 className="font-semibold text-lg">
                This item has been won. The winner is:{" "}
              </h4>
              <p className="text-pry-color font-semibold text-base">
                {selected?.bid_won_user?.full_name}
              </p>
              <p className="text-pry-color font-semibold text-base">
                {selected?.bid_won_user?.email}
              </p>
              <p className="text-pry-color font-semibold text-base">
                {selected?.bid_won_user?.phone_number}
              </p>
            </section>

            <p className="text-sm text-gray-500 mb-4">
              <strong>Bid Id:</strong> {selected?.bid_id}
              <br />
              <strong>Inventory Bidclover Id:</strong>{" "}
              {selected?.inventory_bidclover_id}
              <br />
              <strong>Auction Lot:</strong> {selected?.auction_lot}
              <br />
              <strong>Tax Percentage:</strong> {selected?.tax_percentage}
              <br />
              <strong>Bid Tax:</strong> {selected?.bid_tax}
              <br />
              <strong>Bid MSRP:</strong> {selected?.bid_msrp}
              <br />
            </p>
            <p className="text-sm text-gray-500 mb-4">
              <strong>Bid Description:</strong> {selected?.bid_description}
              <br />
              <strong>Bid Price:</strong> {selected?.bid_price}
              <br />
              <strong>Buy Now Price:</strong> {selected?.buy_now_price}
              <br />
              <strong>Current Bid:</strong> {selected?.current_bid}
              <br />
              <strong>Lot Fee:</strong> {selected?.lot_fee}
              <br />
              <strong>Buyers Premium:</strong> {selected?.buyers_premium}
              <br />
              <strong>Total Bidders:</strong> {selected?.total_bidders}
              <br />
            </p>
            <p className="text-sm text-gray-500 mb-4">
              <strong>Shipping Fee:</strong> {selected?.shipping_fee}
              <br />
              <strong>Shipping:</strong> {selected?.shipping}
              <br />
              <strong>Shipping Date:</strong> {selected?.shipping_date}
              <br />
              <strong>Processing Date:</strong> {selected?.processing_date}
              <br />
              <strong>Shipping Address:</strong> {selected?.shipping_address}
              <br />
              <strong>Bid End Date:</strong> {selected?.bid_end_date}
              <br />
              <strong>Bid End Time:</strong> {selected?.bid_end_time}
              <br />
            </p>

            <p className="text-sm text-gray-500 mb-4">
              <strong>Claim ID:</strong> {selected?.claim_id}
              <br />
              <strong>Pick Up:</strong> {selected?.pick_up}
              <br />
              <strong>Shipping Tax:</strong> {selected?.bid_tax}
              <br />
              <strong>Quick Bid Value:</strong> {selected?.quick_bid_value}
              <br />
              <strong>Bid Condition:</strong> {selected?.bid_condition}
              <br />
              <strong>Bid Start Date:</strong> {selected?.bid_start_date}
              <br />
              <strong>Bid Start Time:</strong> {selected?.bid_start_time}
              <br />
              <strong>Bid Paid:</strong> {selected?.bid_paid}
              <br />
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default WonItemModal;
