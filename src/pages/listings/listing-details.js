import React from "react";
import Layout from "@/components/Layout";
import { BsFillEnvelopeAtFill, BsFillPencilFill } from "react-icons/bs";
import Image from "next/image";
import { PiPhoneCallFill } from "react-icons/pi";

const ListingDetails = () => {
  return (
    <Layout page="Listing Details" back={true}>
      <div className="w-[80%] mx-auto border border-solid border-gray-400 p-4 rounded-md mt-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-medium">Listing #74732</h2>
          <button className="bg-pry-color py-2 px-5 rounded-md text-white flex items-center gap-2">
            <BsFillPencilFill /> Edit Details
          </button>
        </div>
        <section className="flex gap-4 justify-between">
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Product Name</p>
            <span className="text-sm">Buzz lightyear amazing toy</span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Lot Number</p>
            <span className="text-sm">Lot 4</span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Status</p>
            <span className="bg-[#DBEEFF] text-[#3367FE] text-sm py-1 px-3 rounded-full border border-solid border-[#3367FE]">
              Bidding
            </span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Product Condition</p>
            <span className="bg-sec-color text-pry-color text-sm py-1 px-3 rounded-full border border-solid w-fit border-pry-color">
              Like New
            </span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Category</p>
            <span className="text-sm">Fashion</span>
          </div>
        </section>
        <section className="my-7">
          <p className="font-medium text-md mb-2">Product Image</p>
          <div className="flex gap-3">
            <Image
              className="rounded-lg h-40 w-40"
              src="/images/pexels-clem-onojeghuo-175754.jpg"
              width={170}
              height={90}
              objectFit="cover"
              alt="Product"
            />
            <Image
              className="rounded-lg h-40 w-40"
              src="/images/pexels-keegan-evans-105588.jpg"
              width={170}
              height={90}
              objectFit="cover"
              alt="Product"
            />
            <Image
              className="rounded-lg h-40 w-40"
              src="/images/pexels-clem-onojeghuo-175754.jpg"
              width={170}
              height={90}
              objectFit="cover"
              alt="Product"
            />
          </div>
        </section>
        <section>
          <p className="font-medium text-md mb-1">Product Description</p>
          <p className="text-sm">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Unde illo
            omnis eum eligendi inventore autem minus repellat? Quidem inventore,
            explicabo placeat ipsam nesciunt totam veritatis atque! Ab placeat
            itaque, officiis necessitatibus consectetur ipsa tenetur amet
            eligendi explicabo illo sit illum possimus esse hic voluptatibus
            facilis adipisci maxime alias. Minus, dolorem?
          </p>
        </section>

        <section className="flex gap-4 my-7 justify-between">
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Bidding Duration</p>
            <span className="text-sm">10:34:90</span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Start Time</p>
            <span className="text-sm">12:00</span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">End Time</p>
            <span className="text-sm">22:00</span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Start Date</p>
            <span className="text-sm">22:00</span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">End Date</p>
            <span className="text-sm">03/04/2023</span>
          </div>
        </section>
        <section className="flex gap-4 my-7 justify-between">
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Current Bidders</p>
            <span className="text-sm">90</span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Review</p>
            <span className="text-sm">N/A</span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">MSRP</p>
            <span className="text-sm">22:00</span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Link</p>
            <span className="text-sm">22:00</span>
          </div>
          <div className="flex flex-col gap-2 ">
            <p className="font-medium text-md">Seller</p>
            <span className="text-sm">
              <div className="flex gap-2 items-center text-sm mt-2">
                <Image
                  className="rounded-full"
                  src="/images/avatar.jpg"
                  width={40}
                  height={40}
                  alt="Samantha Smith"
                />{" "}
                Samantha Smith
                <span className="bg-[#27ae60] h-6 w-6 rounded-full flex items-center justify-center">
                  <PiPhoneCallFill color="#fff" />
                </span>
                <span className="bg-[#3367fe] h-6 w-6 rounded-full flex items-center justify-center">
                  <BsFillEnvelopeAtFill color="#fff" />
                </span>
              </div>
            </span>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default ListingDetails;
