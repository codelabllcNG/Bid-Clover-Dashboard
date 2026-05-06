import Image from "next/image";
import React from "react";

const CompletedTable = () => {
  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg max-w-[1100px] mt-8">
      <table className="w-full text-sm text-left text-black">
        <thead className="text-xs text-gray-900 uppercase bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Winner
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Product name
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Claim ID
            </th>

            <th scope="col" className="px-6 py-3">
              Delivery Address
            </th>
            <th scope="col" className="px-6 py-3">
              Rider
            </th>
            <th scope="col" className="px-6 py-3">
              status
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap">
              Delivery Date & Time
            </th>
            <th scope="col" className="px-6 py-3 whitespace-nowrap min-w-32">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="flex items-center gap-2 w-max">
                <Image
                  className="rounded-full"
                  src="/images/avatar.jpg"
                  width={50}
                  height={50}
                  alt="profile avatar"
                />
                <span>Jane Doe</span>
              </div>
            </td>
            <th scope="row" className="px-6 py-4 font-normal min-w-32">
              Buzz lightyear limited edition action figure
            </th>
            <td className="px-6 py-4">#233423</td>
            <td className="px-6 py-4 whitespace-nowrap">
              2464 Royal Ln. Mesa, New Jersey 45463
            </td>
            <td className="px-6 py-4 whitespace-nowrap min-w-32">
              Jeremy Jones
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                Confirmed
              </span>
            </td>
            <td className="px-6 py-4">12/3/2023 - 2:30pm</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <button className="bg-pry-color py-2 px-5 text-white rounded-md">
                View Review
              </button>
            </td>
          </tr>
          <tr className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="flex items-center gap-2 w-max">
                <Image
                  className="rounded-full"
                  src="/images/avatar.jpg"
                  width={50}
                  height={50}
                  alt="profile avatar"
                />
                <span>Jane Doe</span>
              </div>
            </td>
            <th scope="row" className="px-6 py-4 font-normal min-w-32">
              Buzz lightyear limited edition action figure
            </th>
            <td className="px-6 py-4">#233423</td>
            <td className="px-6 py-4 whitespace-nowrap">
              2464 Royal Ln. Mesa, New Jersey 45463
            </td>
            <td className="px-6 py-4 whitespace-nowrap min-w-32">
              Jeremy Jones
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                Confirmed
              </span>
            </td>
            <td className="px-6 py-4">12/3/2023 - 2:30pm</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <button className="bg-pry-color py-2 px-5 text-white rounded-md">
                View Review
              </button>
            </td>
          </tr>
          <tr className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="flex items-center gap-2 w-max">
                <Image
                  className="rounded-full"
                  src="/images/avatar.jpg"
                  width={50}
                  height={50}
                  alt="profile avatar"
                />
                <span>Jane Doe</span>
              </div>
            </td>
            <th scope="row" className="px-6 py-4 font-normal min-w-32">
              Buzz lightyear limited edition action figure
            </th>
            <td className="px-6 py-4">#233423</td>
            <td className="px-6 py-4 whitespace-nowrap">
              2464 Royal Ln. Mesa, New Jersey 45463
            </td>
            <td className="px-6 py-4 whitespace-nowrap min-w-32">
              Jeremy Jones
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                Confirmed
              </span>
            </td>
            <td className="px-6 py-4">12/3/2023 - 2:30pm</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <button className="bg-pry-color py-2 px-5 text-white rounded-md">
                View Review
              </button>
            </td>
          </tr>
          <tr className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="flex items-center gap-2 w-max">
                <Image
                  className="rounded-full"
                  src="/images/avatar.jpg"
                  width={50}
                  height={50}
                  alt="profile avatar"
                />
                <span>Jane Doe</span>
              </div>
            </td>
            <th scope="row" className="px-6 py-4 font-normal min-w-32">
              Buzz lightyear limited edition action figure
            </th>
            <td className="px-6 py-4">#233423</td>
            <td className="px-6 py-4 whitespace-nowrap">
              2464 Royal Ln. Mesa, New Jersey 45463
            </td>
            <td className="px-6 py-4 whitespace-nowrap min-w-32">
              Jeremy Jones
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                Confirmed
              </span>
            </td>
            <td className="px-6 py-4">12/3/2023 - 2:30pm</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <button className="bg-pry-color py-2 px-5 text-white rounded-md">
                View Review
              </button>
            </td>
          </tr>
          <tr className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="flex items-center gap-2 w-max">
                <Image
                  className="rounded-full"
                  src="/images/avatar.jpg"
                  width={50}
                  height={50}
                  alt="profile avatar"
                />
                <span>Jane Doe</span>
              </div>
            </td>
            <th scope="row" className="px-6 py-4 font-normal min-w-32">
              Buzz lightyear limited edition action figure
            </th>
            <td className="px-6 py-4">#233423</td>
            <td className="px-6 py-4 whitespace-nowrap">
              2464 Royal Ln. Mesa, New Jersey 45463
            </td>
            <td className="px-6 py-4 whitespace-nowrap min-w-32">
              Jeremy Jones
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE]">
                Confirmed
              </span>
            </td>
            <td className="px-6 py-4">12/3/2023 - 2:30pm</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <button className="bg-pry-color py-2 px-5 text-white rounded-md">
                View Review
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default CompletedTable;
