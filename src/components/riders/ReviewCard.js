import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa";

const ReviewCard = () => {
  return (
    <div className="border border-solid border-gray-300 p-2 my-4">
      <div className="flex ">
        <div className="flex gap-2">
          <div className="w-10 h-10 flex flex-col text-center rounded-full bg-red-500">
            <Image
              className="w-28 h-28 rounded-full"
              src="/images/avatar2.jpg"
              width={200}
              height={200}
              alt="profile photo"
            />
          </div>
          <div className="flex flex-col">
            <span>Jess Hopkins</span>
            <span>Feb 13, 2021</span>
          </div>
        </div>
        <div class="flex p-1 gap-1 text-orange-300">
          <FaStar color="#F2C94C" />
          <FaStar color="#F2C94C" />
          <FaStar color="#F2C94C" />
          <FaStar color="#F2C94C" />
          <FaStar />
        </div>
      </div>

      <div>
        Gorgeous design! Even more responsive than the previous version. A
        pleasure to use! Lorem ipsum dolor sit amet consectetur adipisicing
        elit. Ea, mollitia. Lorem ipsum dolor sit amet consectetur adipisicing
        elit. Quasi, ad.
      </div>
    </div>
  );
};

export default ReviewCard;
