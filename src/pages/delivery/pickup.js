import React, { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { FiChevronsRight } from "react-icons/fi";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaBars, FaCalendar } from "react-icons/fa";
import Image from "next/image";
import { useRouter } from "next/router";
import { RiSearchLine } from "react-icons/ri";
import { LuListFilter } from "react-icons/lu";
import { auctionStore } from "@/zustand-store/auctionStore";
import { Dropdown } from "flowbite-react";
import { useDeliveryStore } from "@/zustand-store/deliveryStore";

const Pickup = () => {
  const [pickUp, setPickUp] = useState([]);
  const [availableDays, setAvailableDays] = useState([]);
  const { getWonItems, wonItems } = auctionStore((state) => state);

  const { confirmPickup, getAppointmentSetup, pickUpDays } = useDeliveryStore(
    (state) => state
  );

  const confirmPickupHandler = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to confirm pick up?"
    );
    if (confirmed) {
      confirmPickup(id);
    }
  };

  useEffect(() => {
    getWonItems();
  }, [getWonItems]);

  useEffect(() => {
    getAppointmentSetup();
  }, [getAppointmentSetup]);

  useEffect(() => {
    const pickup = wonItems.filter((item) => {
      return item.claim_id && item.pick_up;
    });

    setPickUp(pickup);
  }, [wonItems]);

  useEffect(() => {
    const days = pickUpDays?.pickup_days?.map((day) => {
      const dayNames = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      return dayNames[day];
    });

    setAvailableDays(days);
  }, [pickUpDays]);

  console.log("...........??????", availableDays);

  const router = useRouter();
  return (
    <Layout page="Pickup">
      <div className="w-full">
        <section className="flex items-center justify-between mb-4 mt-8">
          <div className="flex items-center px-1 py-1 rounded-full border border-solid border-pry-color">
            <button
              onClick={() => router.push("/delivery")}
              className="border-r border-solid border-pry-color py-1 px-4 text-lg font-medium"
            >
              Delivery
            </button>
            <button className="bg-[#95C08B] rounded-full py-1 px-4 ml-4 text-lg font-medium">
              Pickup
            </button>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center w-fit h-9 bg-white rounded-full">
              <input
                className="flex-1  rounded-l-full pl-4 h-7 text-sm border border-solid border-gray-300 focus:outline-none"
                type="text"
                placeholder="Search"
              />
              <div className="px-2 pt-1 cursor-pointer bg-pry-color h-7 rounded-r-full">
                <span className="mt-0.5 inline-block">
                  <RiSearchLine color="#fff" size="1rem" />
                </span>
              </div>
            </div>
            <span className="flex items-center text-pry-color gap-1 text-sm">
              <span>Sort by</span>
              <LuListFilter size="1em" />
            </span>
          </div>
        </section>

        <section className="flex my-8 w-full gap-6 justify-center">
          <div className="flex flex-col">
            <p className="relative uppercase text-[#222] text-xs pb-1 mb-2 before:block before:content-[''] before:w-12 before:h-0.5 before:bg-[#95C08B] before:absolute before:bottom-0 before:left-0 font-medium">
              Pick up days
            </p>
            <p className="text-xs">{availableDays?.join(", ")}</p>
          </div>

          <div className="flex flex-col ">
            <p className="relative uppercase text-[#222] text-xs pb-1 mb-2 before:block before:content-[''] before:w-12 before:h-0.5 before:bg-[#95C08B] before:absolute before:bottom-0 before:left-0 whitespace-nowrap font-medium">
              pickup time
            </p>
            <p className="text-xs">
              {pickUpDays?.pickup_start_time} - {pickUpDays?.pickup_end_time}
            </p>
          </div>
          <div className="flex flex-col">
            <p className="relative uppercase text-[#222] text-xs pb-1 mb-2 before:block before:content-[''] before:w-12 before:h-0.5 before:bg-[#95C08B] before:absolute before:bottom-0 before:left-0 font-medium">
              Pick up location
            </p>
            <p className="text-xs">{pickUpDays?.pickup_location}</p>
          </div>

          <div>
            <button
              onClick={() => router.push("/delivery/appointment-setup")}
              className="bg-pry-color text-white py-2 px-4 rounded-md"
            >
              Appointment Setup
            </button>
          </div>
        </section>

        <div className="flex items-center justify-end gap-2">
          <button className="bg-pry-color py-1 px-2 text-white">
            <FaBars />
          </button>
          <button className="bg-gray-100 py-1 px-2 text-black">
            <FaCalendar />
          </button>
        </div>

        {/* table */}
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg max-w-[1100px] mt-8">
          <table className="w-full text-sm text-left text-black">
            <thead className="text-xs text-gray-900 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Winner
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Product name
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Appointment Time & Date
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Payment status
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Claim ID
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Win amount
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Auction lot
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Inventory ID
                </th>
                <th scope="col" className="px-6 py-3">
                  status
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 whitespace-nowrap min-w-32"
                >
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {pickUp?.map((item) => (
                <tr
                  key={item.bid_id}
                  className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 w-max">
                      {/* <Image
                        className="rounded-full"
                        src="/images/avatar.jpg"
                        width={50}
                        height={50}
                        alt="profile avatar"
                      /> */}
                      <span>{item?.bid_won_user?.full_name}</span>
                    </div>
                  </td>
                  <th
                    scope="row"
                    className="px-6 py-4 font-normal min-w-32 whitespace-nowrap"
                  >
                    <span>
                      {item.bid_title?.length > 50
                        ? `${item.bid_title?.substring(0, 50)}...`
                        : item.bid_title}
                    </span>{" "}
                  </th>
                  <td className="px-6 py-4">{item.pick_up}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`text-xs py-1 px-3 inline-block text-center w-24 rounded-full border border-solid font-semibold ${
                        item.bid_payment == "1" && item.bid_paid
                          ? "bg-[#DBEEFF] text-[#3367FE] border-[#3367FE] "
                          : "bg-red-100 text-red-500 border-red-500"
                      }`}
                    >
                      {item.bid_payment == "1" && item.bid_paid
                        ? "Paid"
                        : "Unpaid"}
                    </span>
                  </td>{" "}
                  <td className="px-6 py-4">{item.claim_id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    ${item.bid_paid}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {item.auction_lot}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap min-w-32">
                    {item.inventory_bidclover_id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`text-xs py-1 px-3 inline-block text-center w-24 rounded-full border border-solid font-semibold ${
                        item.pickup_status == "waiting"
                          ? "bg-[#DBEEFF] text-[#3367FE] border-[#3367FE] "
                          : "bg-green-100 text-green-500 border-green-500"
                      }`}
                    >
                      {item.pickup_status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <Dropdown
                      className="px-2"
                      dismissOnClick={false}
                      renderTrigger={() => (
                        <span className="cursor-pointer">
                          <BsThreeDotsVertical />
                        </span>
                      )}
                    >
                      <Dropdown.Item
                        disabled={item.pickup_status != "waiting"}
                        onClick={() => confirmPickupHandler(item.bid_id)}
                        className={`${
                          item.pickup_status == "waiting"
                            ? "cursor-pointer"
                            : "cursor-not-allowed"
                        }`}
                      >
                        Confirm Pickup
                      </Dropdown.Item>
                    </Dropdown>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default Pickup;
