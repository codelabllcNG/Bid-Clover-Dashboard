import React from "react";
import Layout from "@/components/Layout";
import { MdEdit } from "react-icons/md";
import Image from "next/image";
import { BsFillEnvelopeFill } from "react-icons/bs";
import { PiPhoneCallFill } from "react-icons/pi";

const PreviewListing = () => {
  return (
    <Layout page="Preview Listing" back={true}>
      <div className="w-[80%] mx-auto border border-solid border-gray-400 p-4 rounded-md mt-10">
        <div className="flex justify-between items-center mb-2">
          <h2 className="mb-4 text-lg font-semibold">
            Warehousing & Inventory
          </h2>
          <button className="bg-[#487354] text-white w-44 rounded-md py-2 flex items-center justify-center gap-2">
            <MdEdit /> Edit Listing
          </button>
        </div>
        <p className="mb-1.5">Buzz lightyear limited edition action figure</p>
        <div className="flex gap-3">
          <Image
            className="rounded-lg"
            src="/images/pexels-clem-onojeghuo-175754.jpg"
            width={170}
            height={90}
            objectFit="cover"
            alt="Product"
          />
          <Image
            className="rounded-lg"
            src="/images/pexels-keegan-evans-105588.jpg"
            width={170}
            height={90}
            objectFit="cover"
            alt="Product"
          />
          <Image
            className="rounded-lg"
            src="/images/pexels-clem-onojeghuo-175754.jpg"
            width={170}
            height={90}
            objectFit="cover"
            alt="Product"
          />
        </div>
        <div className="grid grid-cols-2 mt-8 gap-8">
          <div className="flex flex-col">
            <h5 className="font-semibold">Category</h5>
            <p className="text-sm mt-2 justify-self-end">Fashion</p>
          </div>
          <div className="flex flex-col">
            <h5 className="font-semibold">Seller</h5>
            <p className="flex gap-2 items-center text-sm mt-2">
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
                <BsFillEnvelopeFill color="#fff" />
              </span>
            </p>
          </div>

          <div className="flex flex-col">
            <h5 className="font-semibold">Product Name</h5>
            <p className="text-sm mt-2">Buzz lightyear</p>
          </div>
          <div className="flex flex-col">
            <h5 className="font-semibold">Product Condition</h5>
            <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-1 text-center rounded-full w-fit mt-2 border border-solid border-[#3367FE]">
              Like New
            </span>
          </div>
          <div className="flex flex-col">
            <h5 className="font-semibold">MSRP</h5>
            <p className="text-sm mt-2">$300</p>
          </div>
          <div className="flex flex-col">
            <h5 className="font-semibold">Time</h5>
            <p>8:00</p>
          </div>
        </div>

        <div className="mt-4">
          <h5 className="font-semibold">Product Description</h5>
          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad corporis
            voluptatem alias consequuntur quo saepe voluptatibus dolor quaerat
            sequi cumque assumenda esse autem, ab earum, fugiat voluptates porro
            placeat minima nostrum omnis blanditiis pariatur! Molestias
            consectetur suscipit iste dolorum atque.
          </p>
        </div>
        <div className="flex justify-center mt-16">
          <button className="bg-[#487354] text-white w-96 rounded-md py-2">
            GO LIVE
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default PreviewListing;
