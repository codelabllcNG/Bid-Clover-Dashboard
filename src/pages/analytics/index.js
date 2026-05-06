import React, { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { categoryStore } from "@/zustand-store/categoryStore";
import { RiLiveFill } from "react-icons/ri";
import { GiReceiveMoney } from "react-icons/gi";
import { HiUserGroup } from "react-icons/hi";
import { BsCashCoin } from "react-icons/bs";
import { Spinner } from "flowbite-react";
import BidStatCard from "@/components/overview/BidStatCard";
import { auctionStore } from "@/zustand-store/auctionStore";
import PieChart from "@/components/analytics/PieChart";
import BidCatBarChart from "@/components/analytics/BidCatBarChart";
import BidDateBarChart from "@/components/analytics/BidDateBarChart";

const Analytics = () => {
  const [activeBidders, setActiveBidders] = useState(0);
  const [totalNoOfBids, setTotalNoOfBids] = useState(0);
  const [highestBid, setHighestBid] = useState(0);
  const [names, setNames] = useState({});
  const [claimedItems, setClaimedItems] = useState(0);
  const [paid, setPaid] = useState([]);
  const [unpaid, setUnpaid] = useState([]);
  const [paidRev, setPaidRev] = useState("");
  const [unpaidRev, setUnpaidRev] = useState("");

  const { categories, getCategories } = categoryStore((state) => state);

  const {
    getAuctions,
    auctionBids,
    getAuctionBids,
    auctionBidsLoading,
    getWonItems,
    wonItems,
  } = auctionStore((state) => state);

  useEffect(() => {
    getAuctionBids();
  }, [getAuctionBids]);

  // useEffect(() => {
  //   getAuctions();
  // }, [getAuctions]);

  useEffect(() => {
    getWonItems();
  }, [getWonItems]);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  // get paid and unpaid
  useEffect(() => {
    const paidFound = wonItems.filter((item) => {
      return item.bid_payment == "1" && item.bid_paid;
    });
    const unpaidFound = wonItems.filter((item) => {
      return item.bid_payment != "1" && !item.bid_paid;
    });

    setPaid(paidFound);
    setUnpaid(unpaidFound);
  }, [wonItems]);

  // get revenue
  useEffect(() => {
    const paidRev = paid?.reduce((acc, curr) => {
      return acc + +curr.bid_paid;
    }, 0);

    const unpaidRev = unpaid?.reduce((acc, curr) => {
      return acc + +curr.bid_paid;
    }, 0);

    setPaidRev(paidRev);
    setUnpaidRev(unpaidRev);
  }, [paid, unpaid]);

  useEffect(() => {
    const paidFound = wonItems.filter((item) => {
      return item.bid_payment == "1" && item.bid_paid;
    });

    const active = auctionBids?.reduce((acc, curr) => {
      return acc + +curr.total_bidders;
    }, 0);

    const totalBids = wonItems?.reduce((acc, curr) => {
      return acc + +curr.total_bidders;
    }, 0);

    const highestArray = paidFound?.map((bid) => {
      return bid.bid_paid;
    });

    const claimed = wonItems?.filter((item) => {
      return item.claim_id != "";
    });

    const names = wonItems?.map((item) => {
      return item.bid_title;
    });

    let maxBid = Math.max(...highestArray);

    setNames(topThreeOccurrences(names));

    setActiveBidders(active);
    setTotalNoOfBids(totalBids + active);
    setHighestBid(maxBid);
    setClaimedItems(claimed);
  }, [auctionBids, wonItems]);

  function topThreeOccurrences(arr) {
    const occurrenceCount = {};
    arr.forEach((item) => {
      if (occurrenceCount[item]) {
        occurrenceCount[item]++;
      } else {
        occurrenceCount[item] = 1;
      }
    });

    // Sort items by occurrence count in descending order
    const sortedItems = Object.keys(occurrenceCount).sort(
      (a, b) => occurrenceCount[b] - occurrenceCount[a]
    );

    // Get the top 3 items with highest occurrences and their counts
    const topItems = sortedItems.slice(0, 3);
    const topItemsCounts = topItems.map((item) => occurrenceCount[item]);

    return { topItems, topItemsCounts };
  }

  return (
    <Layout page="Analytics">
      {auctionBidsLoading ? (
        <div className="flex justify-center mt-28">
          <Spinner aria-label="Extra large spinner example" size="xl" />
        </div>
      ) : (
        <div>
          <section className="border border-solid border-[#929191ab] rounded-md py-4 mt-10 w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 gap-y-8">
            <BidStatCard
              icon={HiUserGroup}
              title="Total No of bids"
              amount={totalNoOfBids}
              percent="30"
            />
            <BidStatCard
              icon={HiUserGroup}
              title="Active bidders"
              amount={activeBidders}
              percent="30"
            />
            <BidStatCard
              icon={RiLiveFill}
              title="Total Live Items"
              amount={auctionBids?.length}
              percent="30"
            />
            <BidStatCard
              icon={BsCashCoin}
              title="Highest Bid"
              amount={`$${highestBid}`}
              percent="30"
            />
            <BidStatCard
              icon={GiReceiveMoney}
              title="Claimed Items"
              amount={claimedItems.length}
              percent="30"
            />
            {/* <BidStatCard
              icon={HiUserGroup}
              title="Total inventory"
              amount={0}
              percent="30"
            /> */}
          </section>
          <section className="flex items-center gap-6 my-8">
            <PieChart
              chartData={names?.topItemsCounts}
              label="All Won Items"
              labels={names?.topItems}
            />
            <div>
              <h4 className="text-center font-medium text-lg mb-4">
                Popular Items
              </h4>
              {/* {names?.map((name, index) => (
                <li className="list-none" key={index}>
                  {name}
                </li>
              ))} */}
              {names?.topItems?.map((name, index) => (
                <li
                  className="list-none transition duration-300 ease-in-out transform hover:scale-105 hover:bg-gray-100 rounded-md p-2 my-1"
                  key={index}
                >
                  {name}
                </li>
              ))}
            </div>
          </section>
          <hr />
          <section className="mt-8 flex items-center justify-between">
            <PieChart
              chartData={[paid.length, unpaid.length]}
              label="All Won Items"
              labels={["Paid", "Unpaid"]}
              text="items won"
            />
            <PieChart
              chartData={[paidRev, unpaidRev]}
              label="All Revenue"
              labels={["Paid", "Unpaid"]}
              text="as total revenue"
              money
            />
          </section>
          <section className="mt-8">
            <BidCatBarChart data={wonItems} />
          </section>
          <section>
            <BidDateBarChart bids={wonItems} />
          </section>
        </div>
      )}
    </Layout>
  );
};

export default Analytics;
