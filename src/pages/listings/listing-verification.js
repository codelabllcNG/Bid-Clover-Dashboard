import Layout from "@/components/Layout";
import Image from "next/image";
import React from "react";

const ListingVerification = () => {
  return (
    <Layout page="New Listings" back={true}>
      <div className="w-[80%] mx-auto border border-solid border-gray-400 p-4 rounded-md mt-10">
        <h2 className="mb-4 text-lg font-semibold">
          Listing #74732 verification
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="countries" className="block text-sm font-medium">
                Category
              </label>
              <p className="text-xs text-red-600">*Uploaded by the seller</p>
            </div>
            <select
              id="countries"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-9 px-2.5"
            >
              <option>Choose a country</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
            </select>
          </div>
          <div>
            <p className="block mb-2 text-sm font-medium">Seller</p>
            <div className="flex items-center border border-solid border-gray-400 rounded-md h-9">
              <Image
                className="rounded-full mx-2"
                src="/images/avatar.jpg"
                width={32}
                height={32}
                alt="profile"
              />
              <span className="text-[0.9rem]">testing</span>
            </div>
          </div>
        </div>
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <p className="block text-sm font-medium">Product Name</p>
            <p className="text-xs text-red-600">*Uploaded by the seller</p>
          </div>
          <div className="flex items-center border border-solid border-gray-400 rounded-md h-9 bg-gray-50">
            <span className="text-[0.9rem] p-3">
              Buzz lightyear limited edition action figure
            </span>
          </div>
        </div>
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <p className="block text-sm font-medium">Product Description</p>
            <p className="text-xs text-red-600">*Uploaded by the seller</p>
          </div>
          <div className="flex items-center border border-solid border-gray-400 rounded-md h-fit bg-gray-50">
            <span className="text-[0.9rem] p-3">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Accusantium corrupti quidem neque enim, excepturi porro tenetur
              eaque debitis eveniet quos repellat ex dolore ratione cum rem
              architecto, cupiditate, optio blanditiis tempore a similique
              doloremque! Numquam, rerum. Accusantium expedita magni quaerat
              accusamus qui quia cumque velit eaque, dolor iste tempora.
            </span>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <p className="block text-sm font-medium">Product Images</p>
            <p className="text-xs text-red-600">*Uploaded by the seller</p>
          </div>
          <div className="flex gap-3">
            <Image
              className="rounded-lg"
              src="/images/pexels-keegan-evans-105588.jpg"
              width={130}
              height={90}
              objectFit="cover"
              alt="Product"
            />
            <Image
              className="rounded-lg"
              src="/images/pexels-clem-onojeghuo-175754.jpg"
              width={130}
              height={90}
              objectFit="cover"
              alt="Product"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="block mb-2 text-sm font-medium">Request Date</p>
            <div className="flex items-center border border-solid border-gray-400 rounded-md h-9">
              <span className="text-[0.9rem] px-3">02/08/2023</span>
            </div>
          </div>
          <div>
            <p className="block mb-2 text-sm font-medium">Request Time</p>
            <div className="flex items-center border border-solid border-gray-400 rounded-md h-9">
              <span className="text-[0.9rem] px-3">2:00PM</span>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center gap-6 mt-8">
          <button className="text-[#E23030] bg-[#FEF3F2] w-52 rounded-md border border-solid border-[#E23030] py-2">
            Reject Listing
          </button>
          <button className="bg-[#487354] text-white w-52 rounded-md py-2">
            Approve Listing
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default ListingVerification;
