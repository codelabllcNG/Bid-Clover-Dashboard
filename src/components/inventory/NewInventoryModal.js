import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { BsCalendarDate } from "react-icons/bs";
import { MdWavingHand } from "react-icons/md";

const NewInventoryModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [description, setDescription] = useState("");
  const [section, setSection] = useState("");
  const [brand, setBrand] = useState("");
  const [quantity, setQuantity] = useState("");
  const [loadNumber, setLoadNumber] = useState("");
  const [amazonLink, setAmazonLink] = useState("");

  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);

  const [selected1, setSelected1] = useState(null);
  const [selected2, setSelected2] = useState(null);
  const [selected3, setSelected3] = useState(null);

  const { addInventory, loading } = useInventoryStore((state) => state);

  const newInventoryHandler = () => {
    if (!name || !description || !section || !date || !time || !brand) {
      toast.error("All fields are required!");
      return;
    }

    if (!image1) {
      toast.error("At least one image is required!");
      return;
    }

    const imgArray = [image1, image2, image3];
    const images = imgArray.filter((image) => image !== null);

    addInventory({
      name: name,
      description: description,
      images: images,
      section: section,
      date: date,
      time: time,
      brand: brand,
      amazonLink: amazonLink,
      quantity: quantity,
      loadNumber: loadNumber,
      reset: () => {
        onClose();
        setName("");
        setDescription("");
        setSection("");
        setBrand("");
        setDate("");
        setTime("");
        setAmazonLink("");
        setImage1(null);
        setImage2(null);
        setImage3(null);
        setSelected1(null);
        setSelected2(null);
        setSelected3(null);
      },
    });
  };

  const closeHandler = () => {
    onClose();
    setName("");
    setDescription("");
    setSection("");
    setBrand("");
    setDate("");
    setTime("");
    setAmazonLink("");
    setImage1(null);
    setImage2(null);
    setImage3(null);
    setSelected1(null);
    setSelected2(null);
    setSelected3(null);
  };

  const handleImageChange = (e, setImage, setSelected) => {
    const file = e.target.files[0];

    const allowedFormats = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!allowedFormats.includes(file.type)) {
      toast.error("Invalid image format.");
      return;
    }

    setImage(file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelected(reader.result);
      };
      reader.readAsDataURL(file);
    }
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
        <div className="relative z-10 w-[35rem] h-[90%] bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          <Image
            src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <h2 className="text-xl font-semibold my-4">New Inventory Item</h2>
            <form>
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Inventory Name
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
                  htmlFor="section"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Warehouse Section
                </label>

                <input
                  type="text"
                  id="section"
                  onChange={(e) => setSection(e.target.value)}
                  value={section}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Enter warehouse section"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="date"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Arrival Date
                </label>

                <input
                  type="date"
                  id="date"
                  onChange={(e) => setDate(e.target.value)}
                  value={date}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="time"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Arrival Time
                </label>

                <input
                  type="time"
                  id="time"
                  onChange={(e) => setTime(e.target.value)}
                  value={time}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="amazonLink"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Amazon Link
                </label>

                <input
                  type="text"
                  id="amazonLink"
                  onChange={(e) => setAmazonLink(e.target.value)}
                  value={amazonLink}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Enter an amazon link"
                />
              </div>

              {/* <div className="mb-6">
                <label
                  htmlFor="status"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Status
                </label>

                <select
                  id="status"
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-9 px-2.5"
                  onChange={(e) => setBrand(e.target.value)}
                >
                  <option>Select Status</option>
                  <option value="live">Live</option>
                  <option value="warehoused">Warehoused</option>
                  <option value="listed">Listed</option>
                </select>
              </div> */}

              <div className="mb-6">
                <label
                  htmlFor="brand"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Brand
                </label>

                <input
                  type="text"
                  id="brand"
                  onChange={(e) => setBrand(e.target.value)}
                  value={brand}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Product brand"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="quantity"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Quantity
                </label>

                <input
                  type="number"
                  id="quantity"
                  onChange={(e) => setQuantity(e.target.value)}
                  value={quantity}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Product quantity"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="loadNumber"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Load Number
                </label>

                <input
                  type="text"
                  id="loadNumber"
                  onChange={(e) => setLoadNumber(e.target.value)}
                  value={loadNumber}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Load number"
                />
              </div>

              <div className="mb-6">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="description"
                >
                  Inventory Item Description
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

              {/* //* select images */}
              <div className="flex gap-12">
                <div>
                  <label
                    className="block mb-1 text-md font-normal text-gray-90"
                    htmlFor="image1"
                  >
                    Inventory Image
                  </label>
                  <div className="grid place-items-center w-full h-24 bg-[#fafafa] border border-dashed border-green-300 rounded-lg">
                    <input
                      className="w-full"
                      onChange={(e) => {
                        handleImageChange(e, setImage1, setSelected1);
                      }}
                      type="file"
                      name="image1"
                      id="image1"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block mb-1 text-md font-normal text-gray-90"
                    htmlFor="image2"
                  >
                    Inventory Image
                  </label>
                  <div className="grid place-items-center w-full h-24 bg-[#fafafa] border border-dashed border-green-300 rounded-lg">
                    <input
                      className="w-full"
                      onChange={(e) => {
                        handleImageChange(e, setImage2, setSelected2);
                      }}
                      type="file"
                      name="image2"
                      id="image2"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block mb-1 text-md font-normal text-gray-90"
                    htmlFor="image3"
                  >
                    Inventory Image
                  </label>
                  <div className="grid place-items-center w-full h-24 bg-[#fafafa] border border-dashed border-green-300 rounded-lg">
                    <input
                      className="w-full"
                      onChange={(e) => {
                        handleImageChange(e, setImage3, setSelected3);
                      }}
                      type="file"
                      name="image3"
                      id="image3"
                    />
                  </div>
                </div>
              </div>

              {/* //* display images */}

              <div className="flex gap-12 mt-4">
                <div className="bg-gray-50 rounded-md w-full h-24">
                  {selected1 ? (
                    <Image
                      src={selected1}
                      alt="Selected"
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                </div>

                <div className="bg-gray-50 rounded-md w-full h-24">
                  {selected2 ? (
                    <Image
                      src={selected2}
                      alt="Selected"
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                </div>

                <div className="bg-gray-50 rounded-md w-full h-24">
                  {selected3 ? (
                    <Image
                      src={selected3}
                      alt="Selected"
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  ) : null}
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
              onClick={newInventoryHandler}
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

export default NewInventoryModal;
