import Layout from "@/components/Layout";
import Image from "next/image";
import React from "react";
import { BsFillFlagFill, BsThreeDotsVertical } from "react-icons/bs";
import { FaStar } from "react-icons/fa";
import { Dropdown } from "flowbite-react";
import { useRouter } from "next/router";

const Riders = () => {
  const router = useRouter();
  return (
    <Layout page="Riders">
      <section>
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4">
          <table className="w-full text-sm text-left text-black">
            <thead className="text-xs uppercase bg-[#F7F7F7] border h-12">
              <tr>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Name
                </th>
                <th scope="col" className="px-6 py-3">
                  Rider ID
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Rider status
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Accepted Request
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Rejected Request
                </th>
                <th scope="col" className="px-6 py-3 whitespace-nowrap">
                  Completed Request
                </th>
                <th scope="col" className="px-6 py-3">
                  Review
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
                <td className="px-6 py-4 whitespace-nowrap min-w-32">
                  <div className="flex items-center gap-2 w-max">
                    <Image
                      className="rounded-full"
                      src="/images/avatar.jpg"
                      width={50}
                      height={50}
                      alt="profile avatar"
                    />
                    <span>Sara Fisher</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">#345645</td>
                <td className="px-6 py-4">
                  <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                    Available
                  </span>
                </td>
                <th
                  scope="row"
                  className="px-6 py-4 font-normal whitespace-nowrap"
                >
                  10
                </th>
                <td className="px-6 py-4">28</td>
                <td className="px-6 py-4 whitespace-nowrap">22</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <FaStar color="#F2C94C" />
                    <FaStar color="#F2C94C" />
                    <FaStar color="#F2C94C" />
                    <FaStar color="#F2C94C" />
                    <FaStar />
                  </div>
                </td>

                <td className="px-6 py-4">
                  <p className="text-center cursor-pointer flex justify-center items-end">
                    <Dropdown
                      className="p-2"
                      dismissOnClick={false}
                      renderTrigger={() => (
                        <span>
                          <BsThreeDotsVertical />
                        </span>
                      )}
                    >
                      <Dropdown.Item
                        onClick={() => router.push("riders/rider-profile")}
                        className="cursor-pointer border-b border-solid border-gray-100 text-xs flex justify-center"
                      >
                        View Profile
                      </Dropdown.Item>
                      <Dropdown.Item
                        onClick={() => router.push("listings/listing-details")}
                        className="cursor-pointer border-b border-solid border-gray-100 text-xs flex justify-center"
                      >
                        Freeze Account
                      </Dropdown.Item>
                      <Dropdown.Item
                        onClick={() => router.push("listings/listing-details")}
                        className="cursor-pointer text-xs flex items-center gap-2 justify-center text-red-600"
                      >
                        <BsFillFlagFill />
                        Flag Account
                      </Dropdown.Item>
                    </Dropdown>
                  </p>
                </td>
              </tr>
              <tr className="bg-white border-b">
                <td className="px-6 py-4 whitespace-nowrap min-w-32">
                  <div className="flex items-center gap-2 w-max">
                    <Image
                      className="rounded-full"
                      src="/images/avatar.jpg"
                      width={50}
                      height={50}
                      alt="profile avatar"
                    />
                    <span>Sara Fisher</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">#345645</td>
                <td className="px-6 py-4">
                  <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                    Available
                  </span>
                </td>
                <th
                  scope="row"
                  className="px-6 py-4 font-normal whitespace-nowrap"
                >
                  10
                </th>
                <td className="px-6 py-4">28</td>
                <td className="px-6 py-4 whitespace-nowrap">22</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <FaStar color="#F2C94C" />
                    <FaStar color="#F2C94C" />
                    <FaStar color="#F2C94C" />
                    <FaStar color="#F2C94C" />
                    <FaStar />
                  </div>
                </td>

                <td className="px-6 py-4">
                  <p className="text-center cursor-pointer flex justify-center items-end">
                    <Dropdown
                      className="p-2"
                      dismissOnClick={false}
                      renderTrigger={() => (
                        <span>
                          <BsThreeDotsVertical />
                        </span>
                      )}
                    >
                      <Dropdown.Item
                        onClick={() => router.push("listings/listing-details")}
                        className="cursor-pointer border-b border-solid border-gray-100 text-xs flex justify-center"
                      >
                        View Profile
                      </Dropdown.Item>
                      <Dropdown.Item
                        onClick={() => router.push("listings/listing-details")}
                        className="cursor-pointer border-b border-solid border-gray-100 text-xs flex justify-center"
                      >
                        Freeze Account
                      </Dropdown.Item>
                      <Dropdown.Item
                        onClick={() => router.push("listings/listing-details")}
                        className="cursor-pointer text-xs flex items-center gap-2 justify-center text-red-600"
                      >
                        <BsFillFlagFill />
                        Flag Account
                      </Dropdown.Item>
                    </Dropdown>
                  </p>
                </td>
              </tr>
              <tr className="bg-white border-b">
                <td className="px-6 py-4 whitespace-nowrap min-w-32">
                  <div className="flex items-center gap-2 w-max">
                    <Image
                      className="rounded-full"
                      src="/images/avatar.jpg"
                      width={50}
                      height={50}
                      alt="profile avatar"
                    />
                    <span>Sara Fisher</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">#345645</td>
                <td className="px-6 py-4">
                  <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                    Available
                  </span>
                </td>
                <th
                  scope="row"
                  className="px-6 py-4 font-normal whitespace-nowrap"
                >
                  10
                </th>
                <td className="px-6 py-4">28</td>
                <td className="px-6 py-4 whitespace-nowrap">22</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <FaStar color="#F2C94C" />
                    <FaStar color="#F2C94C" />
                    <FaStar color="#F2C94C" />
                    <FaStar color="#F2C94C" />
                    <FaStar />
                  </div>
                </td>

                <td className="px-6 py-4">
                  <p className="text-center cursor-pointer flex justify-center items-end">
                    <Dropdown
                      className="p-2"
                      dismissOnClick={false}
                      renderTrigger={() => (
                        <span>
                          <BsThreeDotsVertical />
                        </span>
                      )}
                    >
                      <Dropdown.Item
                        onClick={() => router.push("listings/listing-details")}
                        className="cursor-pointer border-b border-solid border-gray-100 text-xs flex justify-center"
                      >
                        View Profile
                      </Dropdown.Item>
                      <Dropdown.Item
                        onClick={() => router.push("listings/listing-details")}
                        className="cursor-pointer border-b border-solid border-gray-100 text-xs flex justify-center"
                      >
                        Freeze Account
                      </Dropdown.Item>
                      <Dropdown.Item
                        onClick={() => router.push("listings/listing-details")}
                        className="cursor-pointer text-xs flex items-center gap-2 justify-center text-red-600"
                      >
                        <BsFillFlagFill />
                        Flag Account
                      </Dropdown.Item>
                    </Dropdown>
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  );
};

export default Riders;
