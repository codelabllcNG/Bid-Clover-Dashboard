import { categoryStore } from "@/zustand-store/categoryStore";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import toast from "react-hot-toast";

const NewSubCatModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const router = useRouter();

  const { addCategory, loading } = categoryStore((state) => state);

  const newCategoryHandler = () => {
    if (!name || !description || !image) {
      toast.error("All fields are required!");
      return;
    }

    addCategory(name, description, image, () => {
      onClose();
      setName("");
      setDescription("");
      setImage("");
    });
  };

  return (
    <>
      <div
        className={`custom-scrollbar overflow-y-auto fixed inset-0 z-50 flex items-center justify-center ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black opacity-50"
        ></div>
        <div className="relative z-10 w-[35rem] bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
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
              onClick={onClose}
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

export default NewSubCatModal;
