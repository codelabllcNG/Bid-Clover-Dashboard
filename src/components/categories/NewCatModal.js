import { categoryStore } from "@/zustand-store/categoryStore";
import Image from "next/image";
import React, { useState } from "react";
import toast from "react-hot-toast";

const NewCatModal = ({ isOpen, onClose, categories }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");

  const { addCategory, loading } = categoryStore((state) => state);

  const newCategoryHandler = () => {
    if (!name || !description || !image) {
      toast.error("All fields are required!");
      return;
    }

    addCategory(name, description, category, image, () => {
      onClose();
      setName("");
      setDescription("");
      setCategory("");
      setImage("");
    });
  };

  const closeHandler = () => {
    onClose();
    setName("");
    setDescription("");
    setCategory("");
    setImage("");
  };

  return (
    <>
      <div
        className={`custom-scrollbar overflow-y-auto fixed inset-0 z-50 flex items-center justify-center ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div
          onClick={closeHandler}
          className="fixed inset-0 bg-black opacity-50"
        ></div>
        <div className="relative z-10 h-5/6 w-[35rem] bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          <Image
            src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <h2 className="text-xl font-semibold my-4">New Category</h2>
            <form>
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Category Name
                </label>

                <input
                  type="text"
                  id="name"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Enter name"
                />
              </div>

              <div className="w-full mb-6">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="category"
                >
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-11 px-2.5"
                >
                  <option value="0">Select category</option>
                  {categories?.categories?.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="description"
                >
                  Category Description
                </label>
                <textarea
                  id="description"
                  rows="4"
                  onChange={(e) => setDescription(e.target.value)}
                  value={description}
                  className="block p-2.5 w-full text-sm text-gray-900 border border-solid border-gray-300 outline-none rounded-md resize-none"
                  placeholder="Write description here..."
                ></textarea>
              </div>

              <div>
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="image"
                >
                  Category Image
                </label>
                <div className="grid place-items-center w-full h-32 bg-[#fafafa] border border-dashed border-green-300 rounded-lg">
                  <input
                    onChange={(e) => setImage(e.target.files[0])}
                    type="file"
                    name="image"
                    id="image"
                  />
                </div>
              </div>
            </form>
          </section>

          <div className="w-[80%] mx-auto flex items-center gap-5 mt-6">
            <button
              className="w-full text-pry-color font-semibold text-lg"
              onClick={closeHandler}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              onClick={newCategoryHandler}
              className={`w-full rounded text-white px-3 py-2 font-semibold ${
                loading
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : "bg-pry-color text-white"
              }`}
            >
              {loading ? "Loading..." : "Approve"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewCatModal;
