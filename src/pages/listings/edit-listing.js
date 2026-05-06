import React from "react";
import Layout from "@/components/Layout";
import Image from "next/image";

const EditListing = () => {
  return (
    <Layout page="Edit Listing" back={true}>
      <div className="w-[80%] mx-auto border border-solid border-gray-400 p-4 rounded-md mt-10">
        <h2 className="mb-4 text-lg font-semibold">Listing Verification</h2>
        <h3 className="mb-4 text-md font-semibold">
          Quality Control Check List
        </h3>
        <div className="flex gap-6 mb-6">
          <div className="w-full">
            <label
              htmlFor="countries"
              className="block mb-1 text-md font-normal text-gray-90"
            >
              Product Condition
            </label>
            <select
              id="countries"
              className="border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-11 px-2.5"
            >
              <option>Select time frame</option>
              <option value="US">John Boyega</option>
              <option value="CA">Sara March</option>
              <option value="FR">Cassy Luke</option>
              <option value="DE">Jenny Fae</option>
            </select>
          </div>
          <div className="w-full">
            <label
              className="block mb-1 text-md font-normal text-gray-90"
              htmlFor="startDate"
            >
              Listing Number
            </label>
            <input
              type="date"
              className="focus:ring-0 rounded-md border-gray-300 w-full text-sm focus:border-pry-color h-11"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <div className="grid place-items-center w-40 h-40 bg-[#fafafa] border border-dashed border-green-400 rounded-lg">
            <p>Click to upload a file</p>
          </div>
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

        <div className="flex gap-4 mt-8">
          <div className="mb-6">
            <label
              htmlFor="biddingIncrements"
              className="block mb-1 text-md font-normal text-gray-90"
            >
              MSRP
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 rounded-l-md text-lg">
                $
              </span>
              <input
                type="text"
                id="date"
                className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                placeholder="Enter amount"
              />
            </div>
          </div>
          <div className="w-full">
            <label
              className="block mb-1 text-md font-normal text-gray-90"
              htmlFor="startDate"
            >
              Link
            </label>
            <input
              type="date"
              className="focus:ring-0 rounded-md border-gray-300 w-full text-sm focus:border-pry-color h-11"
            />
          </div>
        </div>

        <h2 className="my-4 text-lg font-semibold">Product Details</h2>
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
              className="border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full h-9 px-2.5"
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
          <div className="flex items-center border border-solid border-gray-400 rounded-md h-9">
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
          <div className="flex items-center border border-solid border-gray-400 rounded-md h-fit">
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

        <div className="flex justify-center items-center gap-6 mt-8">
          <button className="text-[#E23030] bg-[#FEF3F2] w-52 rounded-md border border-solid border-[#E23030] py-2">
            Failed Quality Control
          </button>
          <button className="bg-[#487354] text-white w-52 rounded-md py-2">
            GO LIVE
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default EditListing;
