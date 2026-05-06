import Image from "next/image";
import React from "react";

const HotCategories = ({ number, img, title, listings, active, sellers }) => {
  return (
    <div className="flex items-center gap-4 mb-3">
      <div className="flex items-center">
        <span>{number}</span>
        <Image
          className="rounded-lg mx-2 w-8 h-8"
          src={img}
          width={70}
          height={70}
          alt={title}
        />
        <span className="text-sm text-pry-color">{title}</span>
      </div>
      <div>
        <span className="text-xs px-2 border-r border-gray-300 last:border-r-0">
          {listings} listings
        </span>
        <span className="text-xs px-2 border-r border-gray-300 last:border-r-0">
          {active} active
        </span>
        {/* <span className="text-xs px-2">{sellers} sellers</span> */}
      </div>
    </div>
  );
};

export default HotCategories;
