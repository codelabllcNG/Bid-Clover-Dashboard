import Layout from "@/components/Layout";
import React, { useState, useEffect } from "react";
import { FaCalendar } from "react-icons/fa";
import { MdOutlineAccessTimeFilled } from "react-icons/md";
import { FaBitbucket } from "react-icons/fa";
import { useRouter } from "next/router";
import { RiSearchLine } from "react-icons/ri";
import { LuListFilter } from "react-icons/lu";
import { auctionStore } from "@/zustand-store/auctionStore";
import AuctionDetailsTable from "@/components/auction/AuctionDetailsTable";

const AuctionDetails = () => {
  const [auction, setAuction] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [searchedList, setSearchedList] = useState([]);

  const {
    getAuctions,
    auctions,
    singleAuctionBids,
    getSingleAuctionBids,
    getLoading,
  } = auctionStore((state) => state);

  const router = useRouter();
  const lot = router.query.id;

  useEffect(() => {
    getAuctions();
  }, [getAuctions]);

  useEffect(() => {
    getSingleAuctionBids(lot);
    const interval = setInterval(() => {
      getSingleAuctionBids(lot);
    }, 10000);
    return () => clearInterval(interval);
  }, [lot, getSingleAuctionBids]);

  useEffect(() => {
    if (!getLoading && auctions.length > 0) {
      const found = auctions?.find((auction) => {
        return auction.auction_lot === lot;
      });

      setAuction(found);
    }
  }, [lot, auctions, getLoading]);

  // search function
  useEffect(() => {
    let searchedArray = [...singleAuctionBids];

    if (searchTerm) {
      const escapedSearchTerm = searchTerm.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );
      const searchRegex = new RegExp(escapedSearchTerm, "i");

      searchedArray = searchedArray.filter((bid) => {
        const bidcloverMatch = searchRegex.test(
          bid?.inventory_bidclover_id.toString()
        );

        const idMatch = searchRegex.test(bid?.bid_id.toString());

        const nameMatch = searchRegex.test(bid?.bid_title?.toLowerCase());

        return idMatch || nameMatch || bidcloverMatch;
      });
    }

    if (!searchTerm) {
      setSearchedList(singleAuctionBids);
    } else {
      setSearchedList(searchedArray);
    }
  }, [searchTerm, singleAuctionBids]);
  return (
    <Layout page={`Lot ${lot}`} back={true}>
      <div className="mt-5 flex bg-pry-color text-white gap-x-8 gap-y-8 justify-between items-center py-5 px-2 flex-wrap">
        <div>
          <p className="text-xs sm:text-base ">
            <span className="underline decoration-2 underline-offset-8">
              PRE-IN
            </span>
            SPECTED
          </p>
          <h1 className="text-xl font-extrabold mt-3">
            AUCTION {auction?.auction_lot}
          </h1>
        </div>

        <div className="flex items-center  justify-between gap-x-8 gap-y-8 flex-wrap">
          <div>
            <p className="text-xs sm:text-base ">
              <span className="underline decoration-2 underline-offset-8">
                START D
              </span>
              ATE
            </p>
            <div className="flex sm:text-lg text-sm font-medium items-center gap-x-2 mt-3">
              <FaCalendar className="w-4 h-4 text-white" />
              {auction?.auction_start_date}
            </div>
          </div>

          <div>
            <p className="text-xs sm:text-base ">
              <span className="underline decoration-2 underline-offset-8">
                START T
              </span>
              IME
            </p>
            <div className="flex sm:text-lg text-sm font-medium items-center gap-x-2 mt-3">
              <MdOutlineAccessTimeFilled className="w-4 h-4 text-white" />
              {auction?.auction_start_time}
            </div>
          </div>

          <div>
            <p className="text-xs sm:text-base ">
              <span className="underline decoration-2 underline-offset-8">
                END D
              </span>
              ATE
            </p>
            <div className="flex sm:text-lg text-sm font-medium items-center gap-x-2 mt-3">
              <FaCalendar className="w-4 h-4 text-white" />{" "}
              {auction?.auction_end_date}
            </div>
          </div>

          <div>
            <p className="text-xs sm:text-base ">
              <span className="underline decoration-2 underline-offset-8">
                END T
              </span>
              IME
            </p>
            <div className="flex sm:text-lg text-sm font-medium items-center gap-x-2 mt-3">
              <MdOutlineAccessTimeFilled className="w-4 h-4 text-white" />{" "}
              {auction?.auction_end_time}
            </div>
          </div>

          <div>
            <p className="text-xs sm:text-base ">
              <span className="underline decoration-2 underline-offset-8">
                NUMB
              </span>
              ER OF ITEMS
            </p>
            <div className="flex sm:text-lg text-sm font-medium items-center gap-x-2 mt-3">
              <FaBitbucket className="w-4 h-4 text-white" />
              {auction?.items_number_count}
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-end items-center my-8">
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
      </div>

      <AuctionDetailsTable auctionBids={searchedList} />
    </Layout>
  );
};

export default AuctionDetails;
