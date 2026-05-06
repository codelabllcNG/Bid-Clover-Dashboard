import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { Dropdown } from "flowbite-react";
import GoLiveModal from "./GoLiveModal";

const ListedTable = () => {
  const [isLiveModalOpen, setIsLiveModalOpen] = useState(false);
  const router = useRouter();

  const openModal = () => {
    setIsLiveModalOpen(true);
  };
  const closeModal = () => {
    setIsLiveModalOpen(false);
  };

  const routeHandler = () => {
    router.push("/listings/edit-listing");
  };
  return (
    <>
      <GoLiveModal isOpen={isLiveModalOpen} onClose={closeModal} />
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg max-w-full mt-8">
        <table className="w-full text-sm text-left text-black">
          <thead className="text-xs text-gray-900 uppercase bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Listing No
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Product name
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Category
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                condition
              </th>
              <th scope="col" className="px-6 py-3 whitespace-nowrap">
                Inventory ID
              </th>
              <th scope="col" className="px-6 py-3">
                Seller
              </th>
              <th scope="col" className="px-6 py-3">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">#66456</td>
              <th scope="row" className="px-6 py-4 font-normal min-w-32">
                Buzz lightyear limited edition action figure
              </th>
              <td className="px-6 py-4">Technology</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                  Like New
                </span>
              </td>
              <td className="px-6 py-4">15543</td>
              <td className="px-6 py-4 flex justify-between items-center gap-8">
                <div className="flex items-center gap-2 w-max">
                  <Image
                    className="rounded-full"
                    src="/images/avatar.jpg"
                    width={50}
                    height={50}
                    alt="profile avatar"
                  />
                  <span className="text-pry-color">Jane Doe</span>
                </div>
              </td>
              <td className="px-6 py-4">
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
                    onClick={routeHandler}
                    className="cursor-pointer"
                  >
                    Edit Listing
                  </Dropdown.Item>
                  <Dropdown.Item
                    onClick={openModal}
                    className="bg-pry-color text-white hover:!bg-pry-color rounded-md flex justify-center mt-1"
                  >
                    Go Live
                  </Dropdown.Item>
                </Dropdown>
              </td>
            </tr>
            <tr className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">#66456</td>
              <th scope="row" className="px-6 py-4 font-normal min-w-32">
                Buzz lightyear limited edition action figure
              </th>
              <td className="px-6 py-4">Technology</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                  Like New
                </span>
              </td>
              <td className="px-6 py-4">15543</td>
              <td className="px-6 py-4 flex justify-between items-center gap-8">
                <div className="flex items-center gap-2 w-max">
                  <Image
                    className="rounded-full"
                    src="/images/avatar.jpg"
                    width={50}
                    height={50}
                    alt="profile avatar"
                  />
                  <span className="text-pry-color">Jane Doe</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <Dropdown
                  className="p-2"
                  dismissOnClick={false}
                  renderTrigger={() => (
                    <span>
                      <BsThreeDotsVertical />
                    </span>
                  )}
                >
                  <Dropdown.Item>Edit Listing</Dropdown.Item>
                  <Dropdown.Item className="bg-pry-color text-white hover:!bg-pry-color rounded-md flex justify-center mt-1">
                    Go Live
                  </Dropdown.Item>
                </Dropdown>
              </td>
            </tr>
            <tr className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">#66456</td>
              <th scope="row" className="px-6 py-4 font-normal min-w-32">
                Buzz lightyear limited edition action figure
              </th>
              <td className="px-6 py-4">Technology</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                  Like New
                </span>
              </td>
              <td className="px-6 py-4">15543</td>
              <td className="px-6 py-4 flex justify-between items-center gap-8">
                <div className="flex items-center gap-2 w-max">
                  <Image
                    className="rounded-full"
                    src="/images/avatar.jpg"
                    width={50}
                    height={50}
                    alt="profile avatar"
                  />
                  <span className="text-pry-color">Jane Doe</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <Dropdown
                  className="p-2"
                  dismissOnClick={false}
                  renderTrigger={() => (
                    <span>
                      <BsThreeDotsVertical />
                    </span>
                  )}
                >
                  <Dropdown.Item>Edit Listing</Dropdown.Item>
                  <Dropdown.Item className="bg-pry-color text-white hover:!bg-pry-color rounded-md flex justify-center mt-1">
                    Go Live
                  </Dropdown.Item>
                </Dropdown>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ListedTable;
