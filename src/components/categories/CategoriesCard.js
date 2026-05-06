import Image from "next/image";
import React from "react";
import { BsThreeDotsVertical, BsTrash3 } from "react-icons/bs";
import { Dropdown } from "flowbite-react";
import { categoryStore } from "@/zustand-store/categoryStore";

const CategoriesCard = ({ name, id, image, child, listing, activeItems }) => {
  const { deleteCategory } = categoryStore((state) => state);

  return (
    <div className="min-w-36 p-2 h-fit text-center pt-1 pb-2 px-2 rounded-md grid place-items-center border border-solid border-gray-300 relative">
      <span className="absolute right-2 top-2">
        <Dropdown
          className="p-2"
          dismissOnClick={false}
          renderTrigger={() => (
            <span className="cursor-pointer">
              <BsThreeDotsVertical />
            </span>
          )}
        >
          <Dropdown.Item
            onClick={() => router.push("listings/listing-details")}
            className="cursor-pointer border-b border-solid border-gray-300 text-xs flex justify-center"
          >
            Edit Details
          </Dropdown.Item>
          <Dropdown.Item className="cursor-pointer border-b border-solid border-gray-300 text-xs flex justify-center whitespace-nowrap">
            New Subcategory
          </Dropdown.Item>
          <Dropdown.Item
            onClick={() => deleteCategory(id)}
            className="cursor-pointer border-b border-solid border-gray-300 text-xs flex justify-center text-red-600 last:border-b-0 items-center gap-2 whitespace-nowrap"
          >
            <BsTrash3 /> Delete category
          </Dropdown.Item>
        </Dropdown>
      </span>
      <div className="min-w-36 p-4">
        <div className="flex justify-center mb-3">
          <img
            src={image || "/images/pexels-clem-onojeghuo-175754.jpg"}
            className="rounded-lg w-10 h-10"
            height={60}
            width={60}
            alt="product categoty"
          />
        </div>
        <p className="text-md text-pry-color text-center capitalize">{name}</p>
        <p className="text-pry-color text-center text-xs pb-4">
          Subcategories:{" "}
          <span className="text-black text-md font-medium">
            {child?.length}
          </span>
        </p>
        <section className="flex justify-between gap-5 pt-4 border-t border-dashed border-pry-color">
          <div>
            <p className="text-[0.67rem] font-medium text-pry-color mb-1">
              Listings
            </p>
            <p className="text-xs">{listing}</p>
          </div>
          <div>
            <p className="text-[0.67rem] font-medium text-pry-color mb-1">
              Active Items
            </p>
            <p className="text-xs">{activeItems}</p>
          </div>
          {/* <div>
            <p className="text-[0.67rem] font-medium text-pry-color mb-1">
              Sellers
            </p>
            <p className="text-xs">30</p>
          </div> */}
        </section>
      </div>
    </div>
  );
};

export default CategoriesCard;
