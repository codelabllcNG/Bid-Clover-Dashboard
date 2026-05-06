import React, { useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { Dropdown } from "flowbite-react";
import WonItemModal from "./WonItemModal";
import Pagination from "../Pagination";

const WonItemsTable = ({ wonItems }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selected, setSelected] = useState({});

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentItems = wonItems.slice(firstIndex, lastIndex);

  const openModal = (bid) => {
    setSelected(bid);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div>
      <WonItemModal
        isOpen={isModalOpen}
        onClose={closeModal}
        selected={selected}
      />
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg max-w-full mt-8 min-h-[80vh]">
        <table className="w-full text-sm text-left text-black">
          <thead className="text-xs text-gray-900 uppercase bg-gray-50 h-12">
            <tr>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Listing No
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Bidclover No
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Product name
              </th>

              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Payment status
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Lot Number
              </th>

              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Bid Price
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Total Bidders
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Post Time
              </th>
            </tr>
          </thead>
          <tbody>
            {currentItems?.map((bid) => (
              <tr
                key={bid.bid_id}
                className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50"
              >
                <td className="px-6 py-4 whitespace-nowrap">#{bid.bid_id}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {bid.inventory_bidclover_id}
                </td>
                <td
                  onClick={() => openModal(bid)}
                  className="px-6 py-4 whitespace-nowrap min-w-32 cursor-pointer"
                >
                  <div className="flex items-center gap-2 w-max">
                    <img
                      className="rounded-sm w-12 h-10 object-cover"
                      src={bid.bid_image || "/images/pot.png"}
                      width={50}
                      height={50}
                      alt="profile avatar"
                    />
                    <span>
                      {bid.bid_title?.length > 50
                        ? `${bid.bid_title?.substring(0, 50)}...`
                        : bid.bid_title}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`text-xs py-1 px-3 inline-block text-center w-24 rounded-full border border-solid font-semibold ${
                      bid.bid_payment == "1" && bid.bid_paid
                        ? "bg-[#DBEEFF] text-[#3367FE] border-[#3367FE] "
                        : "bg-red-100 text-red-500 border-red-500"
                    }`}
                  >
                    {bid.bid_payment == "1" && bid.bid_paid ? "Paid" : "Unpaid"}
                  </span>
                </td>
                <td className="px-6 py-4 cursor-pointer">
                  Lot {bid.auction_lot}
                </td>

                <td className="px-6 py-4">
                  <p className="text-center">${bid.current_bid}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-center">{bid.total_bidders || 0}</p>
                </td>
                <td className="px-6 py-4">{bid.bid_start_time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination
        totalPosts={wonItems.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default WonItemsTable;
