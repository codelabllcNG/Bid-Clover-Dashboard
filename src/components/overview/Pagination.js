import React, { useState } from "react";
import { MdChevronRight } from "react-icons/md";
import { MdChevronLeft } from "react-icons/md";

function Pagination() {
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageClick = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="flex items-center justify-start mt-4">
      <button className="mx-3 px-3 pl-1 py-1 rounded-lg border border-solid border-pry-color flex items-center">
        <MdChevronLeft /> Prev
      </button>{" "}
      {Array.from({ length: 5 }, (_, index) => (
        <button
          key={index}
          className={`w-8 h-8 m-2 border border-solid border-pry-color text-sm rounded-lg ${
            currentPage === index + 1
              ? "bg-pry-color text-white"
              : "bg-white text-gray-600 hover:bg-gray-100"
          }`}
          onClick={() => handlePageClick(index + 1)}
        >
          {index + 1}
        </button>
      ))}
      <button className="mx-3 px-3 pr-1 py-1 rounded-lg border border-solid border-pry-color flex items-center">
        Next <MdChevronRight />
      </button>
    </div>
  );
}

export default Pagination;
