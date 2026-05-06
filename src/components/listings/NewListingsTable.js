import { useListingStore } from "@/zustand-store/listingStore";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { BsChevronDoubleRight } from "react-icons/bs";

const NewListingsTable = () => {
  const { listings, getListings } = useListingStore((state) => state);

  useEffect(() => {
    getListings();
  }, [getListings]);

  const router = useRouter();

  const routeHandler = () => {
    router.push("/listings/listing-verification");
  };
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
              Status
            </th>
            <th scope="col" className="px-6 py-3">
              Request time & Date
            </th>
            <th scope="col" className="px-6 py-3">
              Seller
            </th>
          </tr>
        </thead>
        <tbody>
          {listings?.map((listing) => (
            <tr
              className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50"
              key={listing.listingNo}
            >
              <td className="px-6 py-4 whitespace-nowrap">
                {listing.listingNo}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {listing.productName}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {listing.category}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                  Confirmed
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">{listing.date}</td>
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
                <button onClick={() => routeHandler()}>
                  <BsChevronDoubleRight color="#487354" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default NewListingsTable;
