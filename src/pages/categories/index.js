import React, { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { RiSearchLine } from "react-icons/ri";
import { LuListFilter } from "react-icons/lu";
import CategoriesCard from "@/components/categories/CategoriesCard";
import NewCatModal from "@/components/categories/NewCatModal";
import { categoryStore } from "@/zustand-store/categoryStore";
import { userStore } from "@/zustand-store/userStore";
import { Spinner } from "flowbite-react";

const Categories = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };

  const { categories, getCategories, getLoading } = categoryStore(
    (state) => state
  );

  const { token, email } = userStore.getState();

  // useEffect(() => {
  //   if (token && email) {
  //     getCategories();
  //   }
  // }, [getCategories, email, token]);
  useEffect(() => {
    getCategories();
  }, [getCategories]);

  return (
    <Layout page="Categories">
      <NewCatModal
        isOpen={isModalOpen}
        onClose={closeModal}
        categories={categories}
      />
      <div>
        <section className="flex items-center justify-between my-8">
          <button
            onClick={openModal}
            className="py-2 text-white px-6 rounded-md bg-pry-color"
          >
            New Category
          </button>

          <div className="flex gap-6">
            <div className="flex items-center w-fit h-9 bg-white rounded-full">
              <input
                className="flex-1  rounded-l-full pl-4 h-7 text-sm border border-solid border-gray-300 focus:outline-none"
                type="text"
                placeholder="Search"
              />
              <div className="px-2 pt-1 cursor-pointer bg-pry-color h-7 rounded-r-full">
                <span className="mt-0.5 inline-block">
                  <RiSearchLine color="#fff" size="1rem" />
                </span>
              </div>
            </div>
            <span className="flex items-center text-pry-color gap-1 text-sm">
              <span>Sort by</span>
              <LuListFilter size="1.1em" />
            </span>
          </div>
        </section>

        {getLoading ? (
          <div className="flex justify-center">
            <Spinner aria-label="Extra large spinner example" size="xl" />
          </div>
        ) : (
          <section className="w-full grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-6">
            {categories?.categories?.map((category) => (
              <CategoriesCard
                key={category.id}
                name={category.name}
                id={category.id}
                image={category.image}
                child={category.child}
                listing={category.listing}
                activeItems={category.active_items}
              />
            ))}
          </section>
        )}
      </div>
    </Layout>
  );
};

export default Categories;
