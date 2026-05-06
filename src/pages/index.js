import { useEffect, useState } from "react";
import Image from "next/image";
import Layout from "@/components/Layout";
import { IoMdAddCircle } from "react-icons/io";
import { FiChevronsRight } from "react-icons/fi";
import BidStatCard from "@/components/overview/BidStatCard";
import HotCategories from "@/components/overview/HotCategories";
import { LuListFilter } from "react-icons/lu";
import { RiSearchLine } from "react-icons/ri";
import { HiUserGroup } from "react-icons/hi";
import { BsCashCoin } from "react-icons/bs";
import TopListings from "@/components/overview/TopListings";
import TrendingLots from "@/components/overview/TrendingLots";
import VerifyModal from "@/components/overview/VerifyModal";
import Pagination from "@/components/overview/Pagination";
import { useRouter } from "next/router";
import { auctionStore } from "@/zustand-store/auctionStore";
import { userStore } from "@/zustand-store/userStore";
import { categoryStore } from "@/zustand-store/categoryStore";

export default function Home() {
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

  const router = useRouter();
  const { userInfo } = userStore((state) => state);
  const { trendingBids, getTrendingBids } = auctionStore((state) => state);

  const { categories, getCategories, getLoading } = categoryStore(
    (state) => state
  );

  useEffect(() => {
    getTrendingBids();
  }, [getTrendingBids]);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  // modal functions
  const openModal = () => {
    setIsVerifyModalOpen(true);
  };
  const closeModal = () => {
    setIsVerifyModalOpen(false);
  };
  const verifySellerHandler = () => {
    openModal();
  };

  return (
    <Layout page="Overview">
      <VerifyModal isOpen={isVerifyModalOpen} onClose={closeModal} />
      <section className="border border-solid border-[#929191ab] rounded-md py-4 mt-10 w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 gap-y-8">
        <BidStatCard
          icon={HiUserGroup}
          title="Active bids"
          amount="200"
          percent="30"
        />
        <BidStatCard
          icon={HiUserGroup}
          title="Active bidders"
          amount="500"
          percent="30"
        />
        <BidStatCard
          icon={HiUserGroup}
          title="Total sellers"
          amount="8,000"
          percent="30"
        />
        <BidStatCard
          icon={BsCashCoin}
          title="Total revenue"
          amount="80,000"
          percent="30"
        />
        <BidStatCard
          icon={HiUserGroup}
          title="Total inventory"
          amount="800,000"
          percent="30"
        />
      </section>

      {/* two sections */}
      <div className="flex gap-5 mt-10 flex-col lg:flex-row">
        {/* 70% width column */}
        <div className="w-full lg:w-[65%]">
          <div>
            <section className="border border-solid border-[#929191ab] p-4 rounded-md">
              <h3 className="font-semibold text-lg">Hero bidding items</h3>
              <p>
                Select the live bid items you want to displace on the hero
                section of the website
              </p>
              <div className="w-fit flex items-center gap-3 mt-6">
                <div className="small-box min-w-fit border border-pry-color rounded-md grid place-items-center bg-[#FCFCFC]">
                  <div className="text-center">
                    <p className="flex justify-center">
                      <IoMdAddCircle size="2.3em" />
                    </p>
                    <p className="text-sm">Hero bidding item 1</p>
                  </div>
                </div>
                <div className="smaller-box min-w-fit border border-pry-color rounded-md grid place-items-center bg-[#FCFCFC]">
                  <div className="text-center">
                    <p className="flex justify-center">
                      <IoMdAddCircle size="2.3em" />
                    </p>
                    <p className="text-sm">Hero bidding item 2</p>
                  </div>
                </div>
                <div className="smallest-box min-w-fit border border-pry-color rounded-md grid place-items-center bg-[#FCFCFC]">
                  <div className="text-center">
                    <p className="flex justify-center">
                      <IoMdAddCircle size="2.3em" />
                    </p>
                    <p className="text-sm">Hero bidding item 3</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-10">
              <div className="flex flex-col md:flex-row items-center gap-4 justify-between">
                <h3 className="text-lg font-semibold">New Listings</h3>
                <div className="flex gap-3 items-center">
                  <div className="flex items-center w-fit h-9 bg-white rounded-full">
                    <input
                      className="flex-1  rounded-l-full pl-4 h-7 text-sm 
                      border border-solid border-gray-300
                      focus:outline-none"
                      type="text"
                      placeholder="Search"
                    />
                    <div className="px-2 pt-1 cursor-pointer bg-pry-color h-7 rounded-r-full">
                      <span className="mt-0.5 inline-block">
                        <RiSearchLine color="#fff" size="1rem" />
                      </span>
                    </div>
                  </div>
                  <span className="flex items-center cursor-pointer text-sm">
                    Sort by &nbsp; <LuListFilter />
                  </span>
                  <span className="flex items-center cursor-pointer text-sm text-pry-color">
                    See All &nbsp; <FiChevronsRight size="1.3em" />
                  </span>
                </div>
              </div>

              {/* table */}
              <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                <table className="w-full text-sm text-left text-black">
                  <thead className="text-xs uppercase bg-[#F7F7F7] border h-12">
                    <tr>
                      <th scope="col" className="px-6 py-3 whitespace-nowrap">
                        Listing No
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Product name
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Categories
                      </th>
                      <th scope="col" className="px-6 py-3">
                        status
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Request Time & Date
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 whitespace-nowrap min-w-32"
                      >
                        Seller
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white border-b">
                      <td className="px-6 py-4 whitespace-nowrap">#345645</td>
                      <th
                        scope="row"
                        className="px-6 py-4 font-normal min-w-32"
                      >
                        Buzz lightyear limited edition action figure
                      </th>
                      <td className="px-6 py-4">Fashion</td>
                      <td className="px-6 py-4">
                        <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                          NEW
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        22/09/2023 - 12:03pm
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap min-w-32">
                        <div className="flex items-center gap-2 w-max">
                          <Image
                            className="rounded-full"
                            src="/images/avatar.jpg"
                            width={50}
                            height={50}
                            alt="profile avatar"
                          />
                          <span className="flex items-center text-pry-color gap-1">
                            <span>See All</span>
                            <FiChevronsRight size="1.3em" />
                          </span>
                        </div>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-6 py-4 whitespace-nowrap">#345645</td>
                      <th
                        scope="row"
                        className="px-6 py-4 font-normal whitespace-nowrap"
                      >
                        Apple MacBook Pro 17
                      </th>
                      <td className="px-6 py-4">Fashion</td>
                      <td className="px-6 py-4">
                        <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                          NEW
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        22/09/2023 - 12:03pm
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap min-w-32">
                        <div className="flex items-center gap-2 w-max">
                          <Image
                            className="rounded-full"
                            src="/images/avatar.jpg"
                            width={50}
                            height={50}
                            alt="profile avatar"
                          />
                          <span className="flex items-center text-pry-color gap-1">
                            <span>See All</span>
                            <FiChevronsRight size="1.3em" />
                          </span>
                        </div>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-6 py-4 whitespace-nowrap">#345645</td>
                      <th
                        scope="row"
                        className="px-6 py-4 font-normal whitespace-nowrap"
                      >
                        Apple MacBook Pro 17
                      </th>
                      <td className="px-6 py-4">Fashion</td>
                      <td className="px-6 py-4">
                        <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                          NEW
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        22/09/2023 - 12:03pm
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap min-w-32">
                        <div className="flex items-center gap-2 w-max">
                          <Image
                            className="rounded-full"
                            src="/images/avatar.jpg"
                            width={50}
                            height={50}
                            alt="profile avatar"
                          />
                          <span className="flex items-center text-pry-color gap-1">
                            <span>See All</span>
                            <FiChevronsRight size="1.3em" />
                          </span>
                        </div>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-6 py-4 whitespace-nowrap">#345645</td>
                      <th
                        scope="row"
                        className="px-6 py-4 font-normal whitespace-nowrap"
                      >
                        Apple MacBook Pro 17
                      </th>
                      <td className="px-6 py-4">Fashion</td>
                      <td className="px-6 py-4">
                        <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                          NEW
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        22/09/2023 - 12:03pm
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap min-w-32">
                        <div className="flex items-center gap-2 w-max">
                          <Image
                            className="rounded-full"
                            src="/images/avatar.jpg"
                            width={50}
                            height={50}
                            alt="profile avatar"
                          />
                          <span className="flex items-center text-pry-color gap-1">
                            <span>See All</span>
                            <FiChevronsRight size="1.3em" />
                          </span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Pagination />
            </section>

            {/* NEW SELLERS */}
            <section className="mt-10">
              <div className="flex flex-col md:flex-row items-center gap-4 justify-between">
                <h3 className="text-lg font-semibold">New Sellers</h3>
                <div className="flex gap-3 items-center">
                  <div className="flex items-center w-fit h-9 bg-white rounded-full">
                    <input
                      className="flex-1  rounded-l-full pl-4 h-7 text-sm 
                      border border-solid border-gray-300
                      focus:outline-none"
                      type="text"
                      placeholder="Search"
                    />
                    <div className="px-2 pt-1 cursor-pointer bg-pry-color h-7 rounded-r-full">
                      <span className="mt-0.5 inline-block">
                        <RiSearchLine color="#fff" size="1rem" />
                      </span>
                    </div>
                  </div>
                  <span className="flex items-center cursor-pointer text-sm">
                    Sort by &nbsp; <LuListFilter />
                  </span>
                  <span className="flex items-center cursor-pointer text-sm text-pry-color">
                    See All &nbsp; <FiChevronsRight size="1.3em" />
                  </span>
                </div>
              </div>

              {/* table */}
              <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
                <table className="w-full text-sm text-left text-black">
                  <thead className="text-xs uppercase bg-[#F7F7F7] border h-12">
                    <tr>
                      <th scope="col" className="px-6 py-3 whitespace-nowrap">
                        Name
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Email
                      </th>
                      <th scope="col" className="px-6 py-3 whitespace-nowrap">
                        Phone Number
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Country
                      </th>
                      <th scope="col" className="px-6 py-3">
                        KYC Status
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
                    <tr className="bg-white border-b">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2 w-max">
                          <Image
                            className="rounded-full"
                            src="/images/avatar.jpg"
                            width={50}
                            height={50}
                            alt="profile avatar"
                          />
                          <span className="flex items-center text-pry-color gap-1">
                            Jane Doe
                          </span>
                        </div>
                      </td>
                      <th
                        scope="row"
                        className="px-6 py-4 font-normal min-w-32"
                      >
                        jane@example.com
                      </th>
                      <td className="px-6 py-4">+12744536473</td>
                      <td className="px-6 py-4">USA</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="bg-[#EAFFF0] text-pry-color py-1 px-2 rounded-full border border-solid border-pry-color">
                          Completed
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap min-w-32">
                        <button
                          className="rounded-md text-white bg-pry-color py-2 px-3 font-medium"
                          onClick={verifySellerHandler}
                        >
                          Verify Seller
                        </button>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2 w-max">
                          <Image
                            className="rounded-full"
                            src="/images/avatar.jpg"
                            width={50}
                            height={50}
                            alt="profile avatar"
                          />
                          <span className="flex items-center text-pry-color gap-1">
                            Jane Doe
                          </span>
                        </div>
                      </td>
                      <th
                        scope="row"
                        className="px-6 py-4 font-normal min-w-32"
                      >
                        jane@example.com
                      </th>
                      <td className="px-6 py-4">+12744536473</td>
                      <td className="px-6 py-4">USA</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="bg-[#EAFFF0] text-pry-color py-1 px-2 rounded-full border border-solid border-pry-color">
                          Completed
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap min-w-32">
                        <button className="rounded-md text-white bg-pry-color py-2 px-3 font-medium">
                          Verify Seller
                        </button>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2 w-max">
                          <Image
                            className="rounded-full"
                            src="/images/avatar.jpg"
                            width={50}
                            height={50}
                            alt="profile avatar"
                          />
                          <span className="flex items-center text-pry-color gap-1">
                            Jane Doe
                          </span>
                        </div>
                      </td>
                      <th
                        scope="row"
                        className="px-6 py-4 font-normal min-w-32"
                      >
                        jane@example.com
                      </th>
                      <td className="px-6 py-4">+12744536473</td>
                      <td className="px-6 py-4">USA</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="bg-[#EAFFF0]  text-pry-color py-1 px-2 rounded-full border border-solid border-pry-color">
                          Completed
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap min-w-32">
                        <button className="rounded-md text-white bg-pry-color py-2 px-3 font-medium">
                          Verify Seller
                        </button>
                      </td>
                    </tr>
                    <tr className="bg-white border-b">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2 w-max">
                          <Image
                            className="rounded-full"
                            src="/images/avatar.jpg"
                            width={50}
                            height={50}
                            alt="profile avatar"
                          />
                          <span className="flex items-center text-pry-color gap-1">
                            Jane Doe
                          </span>
                        </div>
                      </td>
                      <th
                        scope="row"
                        className="px-6 py-4 font-normal min-w-32"
                      >
                        jane@example.com
                      </th>
                      <td className="px-6 py-4">+12744536473</td>
                      <td className="px-6 py-4">USA</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="bg-[#EAFFF0]  text-pry-color py-1 px-2 rounded-full border border-solid border-pry-color">
                          Completed
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap min-w-32">
                        <button className="rounded-md text-white bg-pry-color py-2 px-3 font-medium">
                          Verify Seller
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Pagination />
            </section>
          </div>
        </div>

        {/* Right section */}
        <div className="w-full lg:w-[35%]">
          <div className="border border-solid border-[#929191ab] py-4 px-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Hot Categories</h3>
              <span
                onClick={() => router.push("/categories")}
                className="flex items-center text-pry-color gap-1 text-sm cursor-pointer"
              >
                <span>See All</span>
                <FiChevronsRight size="1.3em" />
              </span>
            </div>
            {categories?.categories?.slice(0, 5)?.map((category, index) => (
              <HotCategories
                key={category.id}
                number={index + 1}
                img={category.image}
                title={category.name}
                listings={category.listing}
                active={category.active_items}
              />
            ))}
          </div>
          {/* Top listings */}
          <div className="border border-solid border-[#929191ab] py-4 px-2 mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Top Listings</h3>
              <span className="flex items-center text-pry-color gap-1 text-sm">
                <span>See All</span>
                <FiChevronsRight size="1.3em" />
              </span>
            </div>
            {trendingBids?.bids?.slice(0, 5)?.map((bid, index) => (
              <TopListings
                key={bid.bid_id}
                number={index + 1}
                img={bid.bid_image}
                title={bid.bid_title}
                status="Bidding"
                time={bid.bid_countdown}
                amount={bid.bid_price}
              />
            ))}
          </div>

          {/* Trending lots */}
          <div className="border border-solid border-[#929191ab] py-4 px-2 mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Trending Lots</h3>
              <span className="flex items-center text-pry-color gap-1 text-sm">
                <span>See All</span>
                <FiChevronsRight size="1.3em" />
              </span>
            </div>
            <TrendingLots
              number="1"
              img={"/images/avatar.jpg"}
              auction="Auction 3245"
              status="Open"
              time="12h:30m:20s"
              date="Aug 15, 2023 - Aug 15, 2023"
              amount={40}
            />
            <TrendingLots
              number="2"
              img={"/images/avatar.jpg"}
              auction="Auction 3245"
              status="Open"
              time="12h:30m:20s"
              date="Aug 15, 2023 - Aug 15, 2023"
              amount={40}
            />
            <TrendingLots
              number="3"
              img={"/images/avatar.jpg"}
              auction="Auction 3245"
              status="Open"
              time="12h:30m:20s"
              date="Aug 15, 2023 - Aug 15, 2023"
              amount={40}
            />
            <TrendingLots
              number="1"
              img={"/images/avatar.jpg"}
              auction="Auction 3245"
              status="Open"
              time="12h:30m:20s"
              date="Aug 15, 2023 - Aug 15, 2023"
              amount={40}
            />
            <TrendingLots
              number="1"
              img={"/images/avatar.jpg"}
              auction="Auction 3245"
              status="Open"
              time="12h:30m:20s"
              date="Aug 15, 2023 - Aug 15, 2023"
              amount={40}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
