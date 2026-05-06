import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BsCalendarDate } from "react-icons/bs";

const EditInventoryModal = ({ isOpen, onClose, currInventory }) => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [brand, setBrand] = useState("");
  const [quantity, setQuantity] = useState("");
  const [loadNumber, setLoadNumber] = useState("");
  const [description, setDescription] = useState("");
  const [section, setSection] = useState("");

  const [image1, setImage1] = useState("");
  const [image2, setImage2] = useState("");
  const [image3, setImage3] = useState("");

  const [selected1, setSelected1] = useState(null);
  const [selected2, setSelected2] = useState(null);
  const [selected3, setSelected3] = useState(null);

  const [new1, setNew1] = useState(null);
  const [new2, setNew2] = useState(null);
  const [new3, setNew3] = useState(null);

  const [index1, setIndex1] = useState(null);
  const [index2, setIndex2] = useState(null);
  const [index3, setIndex3] = useState(null);

  useEffect(() => {
    setName(currInventory.inventory_name);
    setDate(currInventory.inventory_arrival_date);
    setTime(currInventory.inventory_arrival_time);
    setSection(currInventory.inventory_warehouse_section);
    setDescription(currInventory.inventory_description);
    setSelected1(currInventory.inventory_images?.[0] || null);
    setSelected2(currInventory.inventory_images?.[1] || null);
    setSelected3(currInventory.inventory_images?.[2] || null);

    setImage1(currInventory.inventory_images?.[0]);
    setImage2(currInventory.inventory_images?.[1]);
    setImage3(currInventory.inventory_images?.[2]);
  }, [currInventory]);

  const { editInventory, loading } = useInventoryStore((state) => state);

  const editInventoryHandler = () => {
    if (!name || !description || !section || !date || !time) {
      toast.error("All fields are required!");
      return;
    }
    if (!image1) {
      toast.error("At least one image is required!");
      return;
    }

    const indexes = [index1, index2, index3];
    const imgs = [new1, new2, new3];

    const changed = indexes.filter((index) => index !== null);

    const newImages = imgs.filter((img) => img !== null);

    let deletedImages;

    if (changed.length > 0) {
      deletedImages = changed.map(
        (index) => currInventory.inventory_images[index]
      );
    }

    editInventory({
      id: currInventory.inventory_id,
      name: name,
      description: description,
      images: newImages,
      deleted_urls: deletedImages,
      section: section,
      date: date,
      time: time,
      brand: brand,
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
          onClick={onClose}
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
            <h2 className="text-xl font-semibold my-4">Edit Inventory Item</h2>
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

              {/* <div className="mb-6">
                <label
                  htmlFor="brand"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Status
                </label>

                <select
                  id="brand"
                  onChange={(e) => setBrand(e.target.value)}
                  value={brand}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-9 px-2.5"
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
                        setNew1(e.target.files[0]);
                        setIndex1(0);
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
                        setNew2(e.target.files[0]);
                        setIndex2(1);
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
                        setNew3(e.target.files[0]);
                        setIndex3(2);
                        handleImageChange(e, setImage3, setSelected3);
                      }}
                      type="file"
                      name="image3"
                      id="image3"
                    />
                  </div>
                </div>
              </div>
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
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              onClick={editInventoryHandler}
              className={`w-full rounded text-white px-3 py-2 font-semibold ${
                loading
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : "bg-pry-color text-white"
              }`}
            >
              {loading ? "Loading..." : "Update"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditInventoryModal;
