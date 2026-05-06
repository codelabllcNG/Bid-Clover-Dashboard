import React, { useEffect } from "react";
import Image from "next/image";
import { BsThreeDotsVertical } from "react-icons/bs";
import { Dropdown } from "flowbite-react";
import { useRouter } from "next/router";
import { useListingStore } from "@/zustand-store/listingStore";

const LiveTable = () => {
  const { listings, getListings } = useListingStore((state) => state);

  useEffect(() => {
    getListings();
  }, [getListings]);

  const router = useRouter();

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg max-w-full mt-8">
      <table className="w-full text-sm text-left text-black">
        <thead className="text-xs text-gray-900 uppercase bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Listing No
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Product name
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Category
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              condition
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Inventory ID
            </th>
            <th scope="col" className="px-6 py-3">
              Seller
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Lot Number
            </th>
            <th scope="col" className="px-6 py-3">
              Duration
            </th>
            <th scope="col" className="px-6 py-3">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {listings?.map((listing) => (
            <tr
              className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50"
              key={listing.bid_id}
            >
              <td className="px-6 py-4 whitespace-nowrap">{listing.bid_id}</td>
              <th scope="row" className="px-6 py-4 font-normal min-w-32">
                {listing.bid_title}
              </th>
              <td className="px-6 py-4">{listing.bid_category[0]?.name}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                  Like New
                </span>
              </td>
              <td className="px-6 py-4">{listing.bid_bidclover_id}</td>
              <td className="px-6 py-4 flex justify-between items-center gap-8">
                <div className="flex items-center gap-2 w-max">
                  <Image
                    className="rounded-full"
                    src="/images/avatar.jpg"
                    width={50}
                    height={50}
                    alt="profile avatar"
                  />
                  <span className="text-pry-color">Jane Doe</span>
                </div>
              </td>
              <td className="px-6 py-4">{listing.auction_lot}</td>
              <td className="px-6 py-4 text-red-700">
                {listing.bid_countdown}
              </td>

              <td className="px-6 py-4">
                <Dropdown
                  className="p-2"
                  dismissOnClick={false}
                  renderTrigger={() => (
                    <span>
                      <BsThreeDotsVertical />
                    </span>
                  )}
                >
                  <Dropdown.Item
                    onClick={() => router.push("listings/listing-details")}
                    className="cursor-pointer"
                  >
                    More Details
                  </Dropdown.Item>
                </Dropdown>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LiveTable;
