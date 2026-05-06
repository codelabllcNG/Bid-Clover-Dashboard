import React from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

const Pagination = ({
  totalPosts,
  itemsPerPage,
  currentPage,
  setCurrentPage,
}) => {
  let pages = [];
  const totalPages = Math.ceil(totalPosts / itemsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  const displayPages = () => {
    if (totalPages <= 5) {
      return pages;
    }

    const pageWindow = 2; // Number of pages to show before and after ellipsis

    if (currentPage <= pageWindow + 2) {
      return [...pages.slice(0, 3 + pageWindow), "...", totalPages];
    }

    if (currentPage >= totalPages - pageWindow - 1) {
      return [1, "...", ...pages.slice(-3 - pageWindow)];
    }

    return [
      1,
      "...",
      ...pages.slice(currentPage - pageWindow, currentPage + pageWindow),
      "...",
      totalPages,
    ];
  };

  return (
    <div>
      <div className="flex items-center justify-start mt-4">
        <button
          className="mx-3 px-3 pl-1 py-1 rounded-lg border border-solid border-pry-color flex items-center"
          onClick={() =>
            setCurrentPage(currentPage - 1 > 0 ? currentPage - 1 : 1)
          }
        >
          <MdChevronLeft /> Prev
        </button>

        {displayPages().map((page, index) => (
          <button
            key={index}
            disabled={page === "..." || currentPage === page}
            onClick={() => setCurrentPage(page)}
            className={`w-8 h-8 m-2 border border-solid border-pry-color text-sm rounded-lg ${
              currentPage === page
                ? "bg-pry-color text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          className="mx-3 px-3 pr-1 py-1 rounded-lg border border-solid border-pry-color flex items-center"
          onClick={() =>
            setCurrentPage(
              currentPage + 1 < totalPages ? currentPage + 1 : totalPages
            )
          }
        >
          Next <MdChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
