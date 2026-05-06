import React, { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { FiChevronsRight } from "react-icons/fi";
import Image from "next/image";
import { useRouter } from "next/router";
import { RiSearchLine } from "react-icons/ri";
import { LuListFilter } from "react-icons/lu";
import AuctionItemsTable from "@/components/auction/AuctionItemsTable";
import LotCard from "@/components/auction/LotCard";
import AddLotModal from "@/components/auction/AddLotModal";
import { auctionStore } from "@/zustand-store/auctionStore";
import WonItemsTable from "@/components/auction/WonItemsTable";

const Auction = () => {
  const [currentTab, setCurrentTab] = useState("auctionItems");
  const [isLotModalOpen, setIsLotModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchedList, setSearchedList] = useState([]);
  const [wonSearchedList, setWonSearchedList] = useState([]);

  const { auctions, getAuctions, getLoading } = auctionStore((state) => state);

  const { auctionBids, getAuctionBids, auctionBidsLoading, setSelectedLot } =
    auctionStore((state) => state);

  const { getWonItems, wonItems } = auctionStore((state) => state);

  const openLotModal = () => {
    setIsLotModalOpen(true);
  };
  const closeLotModal = () => {
    setIsLotModalOpen(false);
  };

  useEffect(() => {
    getAuctions();
    const interval = setInterval(() => {
      getAuctions();
    }, 10000);
    return () => clearInterval(interval);
  }, [getAuctions]);

  useEffect(() => {
    getAuctionBids();
    const interval = setInterval(() => {
      getAuctionBids();
    }, 10000);
    return () => clearInterval(interval);
  }, [getAuctionBids]);

  useEffect(() => {
    getWonItems();
  }, [getWonItems]);

  // search function
  useEffect(() => {
    let searchedArray = [...auctionBids];

    if (searchTerm) {
      const escapedSearchTerm = searchTerm.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );
      const searchRegex = new RegExp(escapedSearchTerm, "i");

      searchedArray = searchedArray.filter((bid) => {
        const idMatch = searchRegex.test(bid?.bid_id.toString());
        const bidcloverMatch = searchRegex.test(
          bid?.inventory_bidclover_id.toString()
        );
        const nameMatch = searchRegex.test(bid?.bid_title?.toLowerCase());

        return idMatch || nameMatch || bidcloverMatch;
      });
    }

    if (!searchTerm) {
      setSearchedList(auctionBids);
    } else {
      setSearchedList(searchedArray);
    }
  }, [searchTerm, auctionBids]);

  // won search function
  useEffect(() => {
    let searchedArray = [...wonItems];

    if (searchTerm) {
      const escapedSearchTerm = searchTerm.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );
      const searchRegex = new RegExp(escapedSearchTerm, "i");

      searchedArray = searchedArray.filter((bid) => {
        const idMatch = searchRegex.test(bid?.bid_id.toString());
        const bidcloverMatch = searchRegex.test(
          bid?.inventory_bidclover_id.toString()
        );
        const nameMatch = searchRegex.test(bid?.bid_title?.toLowerCase());

        return idMatch || nameMatch || bidcloverMatch;
      });
    }

    if (!searchTerm) {
      setWonSearchedList(wonItems);
    } else {
      setWonSearchedList(searchedArray);
    }
  }, [searchTerm, wonItems]);

  return (
    <Layout page="Auctions">
      <AddLotModal isOpen={isLotModalOpen} onClose={closeLotModal} />
      <div className="w-full">
        <section className="flex items-center justify-between my-8">
          <div className="flex items-center py-1 px-1 rounded-full border border-solid border-pry-color">
            <button
              onClick={() => {
                setCurrentTab("auctionItems");
                setSearchTerm("");
              }}
              className={`border-solid border-pry-color py-1 px-4 text-lg font-medium mr-4 ${
                currentTab === "auctionItems" ? "bg-[#95C08B] rounded-full" : ""
              }`}
            >
              Auction Items
            </button>
            <div className="border-x border-solid border-pry-color">
              <button
                onClick={() => {
                  setCurrentTab("wonItems");
                  setSearchTerm("");
                }}
                className={`py-1 px-4 text-lg font-medium mx-4 ${
                  currentTab === "wonItems" ? "bg-[#95C08B] rounded-full" : ""
                }`}
              >
                Won Items
              </button>
            </div>
            <button
              onClick={() => {
                setCurrentTab("auctionLots");
                setSearchTerm("");
              }}
              className={`border-solid border-pry-color py-1 px-4 text-lg font-medium ${
                currentTab === "auctionLots"
                  ? "bg-[#95C08B] rounded-full ml-4"
                  : ""
              }`}
            >
              Auction Lot
            </button>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center w-fit h-9 bg-white rounded-full">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1  rounded-l-full pl-4 h-7 text-sm border border-solid border-gray-300 focus:outline-none"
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

        {currentTab === "auctionItems" ? (
          <AuctionItemsTable auctionBids={searchedList} />
        ) : null}

        {currentTab === "wonItems" ? (
          <WonItemsTable wonItems={wonSearchedList} />
        ) : null}

        {currentTab === "auctionLots" ? (
          <section>
            <button
              onClick={openLotModal}
              className={`w-fit rounded text-white px-6 py-3 my-8 font-semibold bg-pry-color`}
            >
              New Auction Lot
            </button>
            <div className="grid gap-4 grid-cols-3">
              {auctions?.map((auction) => (
                <LotCard key={auction.auction_id} auction={auction} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </Layout>
  );
};

export default Auction;
