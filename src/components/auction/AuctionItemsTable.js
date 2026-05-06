import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Dropdown, Spinner } from "flowbite-react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useRouter } from "next/router";
import Pagination from "../Pagination";
import CountDown from "../CountDown";
import { auctionStore } from "@/zustand-store/auctionStore";
import EditAuctionBidModal from "./EditAuctionBidModal";
import NotificationModal from "./NotificationModal";

const AuctionItemsTable = ({ auctionBids }) => {
  const [editBidModal, setEditBidModal] = useState(false);
  const [isNotModalOpen, setIsNotModalOpen] = useState(false);
  const [selectedBid, setSelectedBid] = useState({});
  const [notId, setNotId] = useState("");
  const router = useRouter();

  const openModal = (bid) => {
    setSelectedBid(bid);
    setEditBidModal(true);
  };
  const closeModal = () => {
    setEditBidModal(false);
  };

  // const { editAuctionBid, pushNotification } = auctionStore((state) => state);

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentItems = auctionBids.slice(firstIndex, lastIndex);

  const openNotificationModal = (id) => {
    setNotId(id);
    setIsNotModalOpen(true);
  };
  const closeNotificationModal = () => {
    setIsNotModalOpen(false);
  };

  function timeToSeconds(timeString) {
    const [hours, minutes, seconds] = timeString.split(":").map(Number);
    if (isNaN(hours) || isNaN(minutes) || isNaN(seconds)) {
      return 0;
    }
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;
    return totalSeconds;
  }

  return (
    <>
      {/* {auctionBidsLoading ? (
        <div className="flex justify-center">
          <Spinner aria-label="Extra large spinner example" size="xl" />
        </div>
      ) : (
        
      )} */}
      <EditAuctionBidModal
        isOpen={editBidModal}
        onClose={closeModal}
        selectedBid={selectedBid}
      />
      <NotificationModal
        isOpen={isNotModalOpen}
        onClose={closeNotificationModal}
        id={notId}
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
                Lot Number
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Status
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Duration
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Curr. Bid Price
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Curr. Bidders
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Post Time
              </th>
              <th scope="col" className="px-6 py-3">
                Action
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
                <td className="px-6 py-4 whitespace-nowrap min-w-32 cursor-pointer">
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
                <td
                  onClick={() => {
                    router.push(
                      `/auction/auction-details/${bid.auction_lot
                        .split("")
                        .slice(1)
                        .join("")}`
                    );
                  }}
                  className="px-6 py-4 cursor-pointer"
                >
                  Lot {bid.auction_lot}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                    {bid.bid_status || "Bidding"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {/* //* COUNTDOWN */}
                  <p className="w-24 text-red-700 font-medium">
                    {/* <Countdown
                      key={bidKey}
                      date={Date.now() + timeToMilliseconds(bid.bid_countdown)}
                    /> */}
                    <CountDown seconds={timeToSeconds(bid.bid_countdown)} />
                  </p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-center">${bid.current_bid}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-center">{bid.total_bidders || 0}</p>
                </td>
                <td className="px-6 py-4">{bid.bid_start_time}</td>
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
                      onClick={() => openModal(bid)}
                      className="cursor-pointer"
                    >
                      <span className="flex justify-center w-full">Edit</span>
                    </Dropdown.Item>
                    <Dropdown.Item
                      onClick={() => openNotificationModal(bid.bid_id)}
                      className="cursor-pointer"
                    >
                      Push Notification
                    </Dropdown.Item>
                  </Dropdown>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination
        totalPosts={auctionBids.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </>
  );
};

export default AuctionItemsTable;
