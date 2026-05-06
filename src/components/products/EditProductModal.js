import { categoryStore } from "@/zustand-store/categoryStore";
import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Select from "react-select";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BsCalendarDate } from "react-icons/bs";

const EditProductModal = ({ isOpen, onClose, currentProduct }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] = useState("");
  const [description, setDescription] = useState("");
  const [section, setSection] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);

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
    setName(currentProduct.name);
    setPrice(currentProduct.price);
    setQuantity(currentProduct.stock);
    setStatus(currentProduct.stock_status);
    setDescription(currentProduct.description);
    setSelectedOption(currentProduct.displayedCategory);

    setDate(currentProduct.inventory_arrival_date);
    setTime(currentProduct.inventory_arrival_time);
    setSection(currentProduct.inventory_warehouse_section);

    setSelected1(currentProduct.images?.[0] || null);
    setSelected2(currentProduct.images?.[1] || null);
    setSelected3(currentProduct.images?.[2] || null);

    setImage1(currentProduct.images?.[0]);
    setImage2(currentProduct.images?.[1]);
    setImage3(currentProduct.images?.[2]);
  }, [currentProduct]);

  const { getCategories, categories } = categoryStore((state) => state);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  const { updateProduct, loading } = useInventoryStore((state) => state);

  var newImages;
  var deletedImages = [];
  const updateProductHandler = () => {
    if (
      (!name && !currentProduct?.name) ||
      (!description && !currentProduct?.description) ||
      (!price && !currentProduct?.price)
    ) {
      toast.error("All fields are required!");
      return;
    }

    if (quantity === 0 && status === "instock") {
      toast.error("Quantity must be more than 0 when a product is in stock.");
      return;
    }
    // if (!image1 && !image2 && !image3) {
    //   toast.error("At least one image is required!");
    //   return;
    // }

    if (selectedOption?.length < 1 || selectedOption === null) {
      toast.error("Select a category!");
      return;
    }

    const ids = selectedOption?.map((option) => {
      return option.value;
    });

    const indexes = [index1, index2, index3];
    const imgs = [new1, new2, new3];

    const changed = indexes.filter((index) => index !== null);

    newImages = imgs.filter((img) => img !== null);

    if (changed.length > 0) {
      deletedImages = changed.map(
        (index) => currentProduct.product_images[index]
      );
    }

    console.log(ids.join(","));
    // return

    updateProduct({
      id: currentProduct.id,
      name: name || currentProduct?.name,
      description: description || currentProduct?.description,
      images: newImages,
      deleted_urls: deletedImages,
      price: price || currentProduct?.price,
      quantity: quantity || currentProduct?.stock,
      status: status || currentProduct?.stock_status,
      catIDs: ids.join(","),
      reset: () => {
        onClose();
        setName("");
        setDescription("");
        setSection("");
        setStatus("");
        setDate("");
        setTime("");
        newImages = [];
        deletedImages = [];
        setNew1(null);
        setNew2(null);
        setNew3(null);
        setImage1("");
        setImage2("");
        setImage3("");
        setIndex1(null);
        setIndex2(null);
        setIndex3(null);
      },
    });
  };

  const closeHandler = () => {
    onClose();
    setName("");
    setDescription("");
    setSection("");
    setStatus("");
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
          onClick={() => {
            onClose();
            newImages = [];
            deletedImages = [];
            setNew1(null);
            setNew2(null);
            setNew3(null);
            setImage1("");
            setImage2("");
            setImage3("");
            setIndex1(null);
            setIndex2(null);
            setIndex3(null);
          }}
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
            <h2 className="text-xl font-semibold my-4">Edit Product</h2>
            <form>
              <div className="mb-6">
                <label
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
                  placeholder="Enter product amount"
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
                  placeholder="Product count"
                />
              </div>

              {/* <div className="mb-6">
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
              </div> */}

              {/* <div className="mb-6">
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
              </div> */}

              {/* <div className="mb-6">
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
              </div> */}

              <div className="mb-6">
                <label
                  htmlFor="status"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Stock Status
                </label>

                <select
                  id="status"
                  onChange={(e) => setStatus(e.target.value)}
                  value={status}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-9 px-2.5"
                >
                  {/* <option>Select Status</option> */}
                  <option value="instock">In Stock</option>
                  <option value="outofstock">Out of Stock</option>
                </select>
              </div>
              {/* //>categories */}
              <div className="w-full mb-6">
                <label
                  onMouseMove={() => {
                    console.log(selectedOption);
                  }}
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

              <div className="mb-6">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="description"
                >
                  Product Description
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
                    Product Image1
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
                    Product Image2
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
                    Product Image3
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
                  {selected1 || currentProduct?.product_images?.length > 0 ? (
                    <Image
                      src={
                        selected1 ||
                        currentProduct?.product_images[
                          currentProduct?.product_images?.length - 1
                        ]
                      }
                      alt="Selected"
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                </div>

                <div className="bg-gray-50 rounded-md w-full h-24">
                  {selected2 || currentProduct?.product_images?.length > 1 ? (
                    <Image
                      src={
                        selected2 ||
                        currentProduct?.product_images[
                          currentProduct?.product_images?.length - 2
                        ]
                      }
                      alt="Selected"
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                </div>

                <div className="bg-gray-50 rounded-md w-full h-24">
                  {selected3 || currentProduct?.product_images?.length > 2 ? (
                    <Image
                      src={
                        selected3 ||
                        currentProduct?.product_images[
                          currentProduct?.product_images?.length - 3
                        ]
                      }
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
              onClick={updateProductHandler}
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

export default EditProductModal;
