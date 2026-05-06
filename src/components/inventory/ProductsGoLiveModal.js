import { auctionStore } from "@/zustand-store/auctionStore";
import { categoryStore } from "@/zustand-store/categoryStore";
import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Select from "react-select";

const ProductsGoLiveModal = ({ isOpen, onClose, currInventory }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [bidPrice, setBidPrice] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [msrp, setMsrp] = useState("");
  const [auctionLot, setAuctionLot] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);

  const { productGoLive, loading } = useInventoryStore((state) => state);

  const { getAuctions, auctions } = auctionStore((state) => state);
  const { getCategories, categories } = categoryStore((state) => state);

  useEffect(() => {
    setName(currInventory.inventory_name);
    setDescription(currInventory.inventory_description);
  }, [currInventory]);

  useEffect(() => {
    getAuctions();
  }, [getAuctions]);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  useEffect(() => {
    if (!currInventory.inventory_description) {
      console.log("No msrp");
      return;
    }

    const amount = currInventory.inventory_description.match(/\$\d+(\.\d+)?/);

    if (amount) {
      const extractedAmount = amount[0].replace(/\$/, "");

      setMsrp(extractedAmount);
      setBidPrice(extractedAmount);
    } else {
      console.log("No amount found.");
    }
  }, [currInventory]);

  const goLiveHandler = () => {
    if (
      !price ||
      selectedOption?.length < 1 ||
      selectedOption === null ||
      !quantity
    ) {
      toast.error("All fields are required!");
      return;
    }

    if (selectedOption?.length < 1 || selectedOption === null) {
      toast.error("Select a category!");
      return;
    }

    const ids = selectedOption?.map((option) => {
      return option.value;
    });
    productGoLive({
      price: price,
      id: currInventory.inventory_id,
      msrp: msrp,
      quantity: quantity,
      categoryIds: ids.join(","),
      reset: () => {
        onClose();
        setName("");

        setPrice("");
        setQuantity("");
        setMsrp("");

        setSelectedOption(null);
      },
    });
  };

  const closeHandler = () => {
    onClose();
    setName("");

    setPrice("");
  };

  // Function to extract names from categories
  function extractNames(category) {
    const result = [{ id: category.id, name: category.name }];
    if (category.child && category.child.length > 0) {
      category.child.forEach((child) => {
        result.push({ id: child.id, name: child.name });
      });
    }

    return result;
  }

  // Generate a new array with all category names
  const resultArray = categories?.categories?.reduce((acc, category) => {
    return acc.concat(extractNames(category));
  }, []);

  const options = resultArray?.map((name) => {
    return { value: name.id, label: name.name };
  });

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
            <h2 className="text-xl font-semibold my-4">Go Live</h2>
            <form>
              <div className="mb-6">
                <label
                  disabled
                  htmlFor="name"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Product Name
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

              {/* <div className="mb-6">
                <label
                  htmlFor="msrp"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  MSRP
                </label>

                <input
                  type="text"
                  id="msrp"
                  onChange={(e) => setMsrp(e.target.value)}
                  value={msrp}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Enter msrp"
                />
              </div> */}

              {/* <div className="w-full mb-6">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="auctionLot"
                >
                  Auction Lot
                </label>
                <select
                  id="auctionLot"
                  name="auctionLot"
                  value={auctionLot}
                  onChange={(e) => setAuctionLot(e.target.value)}
                  className="border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-11 px-2.5"
                >
                  <option>Select Lot</option>
                  {auctions?.map((lot) => (
                    <option key={lot.auction_id} value={lot.auction_lot}>
                      {lot.auction_lot}
                    </option>
                  ))}
                </select>
              </div> */}

              {/* // * here */}
              <div className="w-full mb-6">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="auctionLot"
                >
                  Product Categories
                </label>
                <Select
                  // defaultValue={selectedOption}
                  value={selectedOption}
                  onChange={setSelectedOption}
                  options={options}
                  isMulti
                  name="categories"
                />
              </div>
              {/* //>Price */}
              <div className="mb-6">
                <label
                  htmlFor="price"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Price
                </label>

                <input
                  type="number"
                  id="price"
                  onChange={(e) => setPrice(e.target.value)}
                  value={price}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Enter current price"
                />
              </div>

              {/* //>Quantity */}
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
                  placeholder="Enter quantity"
                />
              </div>

              {/* //>MSRP */}
              <div className="mb-6">
                <label
                  htmlFor="msrp"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  MSRP
                </label>

                <input
                  type="number"
                  id="msrp"
                  onChange={(e) => setMsrp(e.target.value)}
                  value={msrp}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Enter msrp"
                />
              </div>

              {/* <div className="mb-6">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="description"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  rows="4"
                  onChange={(e) => setDescription(e.target.value)}
                  value={description}
                  className="block p-2.5 w-full text-sm text-gray-900 border border-solid border-gray-300 outline-none rounded-md resize-none"
                  placeholder="Write description here..."
                ></textarea>
              </div> */}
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
              onClick={() => {
                const confirmed = window.confirm(
                  "Are you sure you want to go live?"
                );
                if (confirmed) {
                  goLiveHandler();
                }
              }}
              className={`w-full rounded text-white px-3 py-2 font-semibold ${
                loading
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : "bg-pry-color text-white"
              }`}
            >
              {loading ? "Loading..." : "Go Live"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductsGoLiveModal;
