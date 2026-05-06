import React, { useCallback, useEffect, useState } from "react";
import { utils, writeFile } from "xlsx";
import { BsThreeDotsVertical } from "react-icons/bs";
import { Dropdown, Spinner } from "flowbite-react";
import Image from "next/image";
import Layout from "@/components/Layout";
import NewInventoryModal from "@/components/inventory/NewInventoryModal";
import { RiSearchLine } from "react-icons/ri";
import { LuListFilter } from "react-icons/lu";
import EditInventoryModal from "@/components/inventory/EditInventoryModal";
import { useInventoryStore } from "@/zustand-store/inventoryStore";
import ViewInventoryModal from "@/components/inventory/ViewInventoryModal";
import DuplicateInventory from "@/components/inventory/DuplicateInventory";
import Pagination from "@/components/Pagination";
import { userStore } from "@/zustand-store/userStore";
import GoLiveModal from "@/components/inventory/GoLiveModal";
import ReceiptModal from "@/components/inventory/ReceiptModal";
import UploadProductsModal from "@/components/products/UploadProductsModal";
import EditProductModal from "@/components/products/EditProductModal";
import ViewProductModal from "@/components/products/ViewProductModal";
import MoveToSoldModal from "@/components/products/MoveToSoldModal";

const Inventory = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDuplicateModalOpen, setIsDuplicateModalOpen] = useState(false);
  const [isGoLiveModalOen, setIsGoLiveModalOen] = useState(false);
  const [isMoveToSoldOpen, setMoveToSoldOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [duplicate, setDuplicate] = useState(null);

  const [currentProduct, setCurrentProduct] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchedList, setSearchedList] = useState([]);
  const [currentTab, setCurrentTab] = useState("all");
  const [soldId, setSoldId] = useState("");

  const {
    getProducts,
    products,
    deleteProduct,
    getLoading,
    getInventoryInfo,
    retire,
    unretire,
  } = useInventoryStore((state) => state);

  const { token, email } = userStore((state) => state);

  // useEffect(() => {
  //   getInventoryInfo();
  // }, [getInventoryInfo]);

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;

  const currentItems = searchedList.slice(firstIndex, lastIndex);

  const openUploadModal = () => {
    setIsModalOpen(true);
  };
  const closeUploadModal = () => {
    setIsModalOpen(false);
  };
  const openEditModal = (prod) => {
    setIsEditModalOpen(true);
    setCurrentProduct(prod);
  };
  const closeEditModal = () => {
    setIsEditModalOpen(false);
  };
  const openViewModal = (prod) => {
    setIsViewModalOpen(true);
    setCurrentProduct(prod);
  };
  const closeViewModal = () => {
    setIsViewModalOpen(false);
  };
  const openDuplicateModal = (id, images) => {
    setIsDuplicateModalOpen(true);
    setDuplicate({ id, images });
  };
  const closeDuplicateModal = () => {
    setIsDuplicateModalOpen(false);
  };
  const openGoLiveModal = (inventory) => {
    setIsGoLiveModalOen(true);
    setCurrentProduct(inventory);
  };
  const closeGoLiveModal = () => {
    setIsGoLiveModalOen(false);
  };
  const openMoveToSold = (id) => {
    setMoveToSoldOpen(true);
    setSoldId(id);
  };
  const closeMoveToSold = () => {
    setMoveToSoldOpen(false);
  };
  const openReceiptModal = (id) => {
    setIsReceiptOpen(true);
    setSoldId(id);
  };
  const closeRecieptModal = () => {
    setIsReceiptOpen(false);
  };

  const deleteProductHandler = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete?");
    if (confirmed) {
      deleteProduct(id);
    }
  };

  const retireProduct = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to retire product?"
    );
    if (confirmed) {
      retire(id);
    }
  };

  const returnProductToLive = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to return product to live?"
    );
    if (confirmed) {
      unretire(id);
    }
  };

  useEffect(() => {
    if (token && email) {
      getProducts();
    }
  }, [getProducts, email, token, isModalOpen]);

  const [inStock, setInStock] = useState(0);
  const [outOfStock, setOutOfStock] = useState(0);
  const [retired, setRetired] = useState(0);

  ////> search function
  useEffect(() => {
    let searchedArray = [...products];

    setInStock(
      products.filter((prod) => {
        return prod.stock_status === "instock" && prod.status === "publish";
      })
    );
    setOutOfStock(
      products.filter((prod) => {
        return prod.stock_status === "outofstock";
      })
    );
    setRetired(
      products.filter((prod) => {
        return prod.status === "retired";
      })
    );

    if (searchTerm) {
      // Escape special characters in the searchTerm
      const escapedSearchTerm = searchTerm.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );
      const searchRegex = new RegExp(escapedSearchTerm, "i");

      searchedArray = searchedArray.filter((prod) => {
        const idMatch = searchRegex.test(prod?.id.toString());
        const nameMatch = searchRegex.test(prod?.name?.toLowerCase());

        return idMatch || nameMatch;
      });
    }

    if (!searchTerm) {
      if (currentTab === "all") {
        setSearchedList(products);
      } else if (currentTab === "instock") {
        const searchedArray = products.filter((prod) => {
          return prod.stock_status === "instock" && prod.status === "publish";
        });
        setSearchedList(searchedArray);
      } else if (currentTab === "outofstock") {
        const searchedArray = products.filter((prod) => {
          return prod.stock_status === "outofstock";
        });
        setSearchedList(searchedArray);
      } else if (currentTab === "retired") {
        const searchedArray = products.filter((prod) => {
          return prod.status === "retired";
        });
        setSearchedList(searchedArray);
      }
      //  else if (currentTab === "publish") {
      //   const searchedArray = products.filter((prod) => {
      //     return prod.status === "publish";
      //   });
      //   setSearchedList(searchedArray);
      // }
    } else {
      if (currentTab === "all") {
        setSearchedList(searchedArray);
      } else if (currentTab === "instock") {
        const searched = searchedArray.filter((prod) => {
          return prod.stock_status === "instock" && prod.status === "publish";
        });
        setSearchedList(searched);
      } else if (currentTab === "outofstock") {
        const searched = searchedArray.filter((prod) => {
          return prod.stock_status === "outofstock";
        });
        setSearchedList(searched);
      } else if (currentTab === "retired") {
        const searched = searchedArray.filter((prod) => {
          return prod.status === "retired";
        });
        setSearchedList(searched);
      }
      // else if (currentTab === "publish") {
      //   const searched = searchedArray.filter((prod) => {
      //     return prod.status === "publish";
      //   });
      //   setSearchedList(searched);
      // }
    }
  }, [searchTerm, products, currentTab]);

  const exportFile = useCallback(() => {
    const ws = utils.json_to_sheet(products);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, "Data");
    writeFile(wb, `product_sheet${Date.now()}.xlsx`);
  }, [products]);

  return (
    <Layout page="Products">
      <UploadProductsModal isOpen={isModalOpen} onClose={closeUploadModal} />
      <EditProductModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        currentProduct={currentProduct}
      />
      <ViewProductModal
        isOpen={isViewModalOpen}
        onClose={closeViewModal}
        currentProduct={currentProduct}
      />
      {/* <GoLiveModal
        isOpen={isGoLiveModalOen}
        onClose={closeGoLiveModal}
        currentProduct={currentProduct}
      /> */}
      {/* <DuplicateInventory
        isOpen={isDuplicateModalOpen}
        onClose={closeDuplicateModal}
        duplicate={duplicate}
      /> */}
      <MoveToSoldModal
        isOpen={isMoveToSoldOpen}
        onClose={closeMoveToSold}
        id={soldId}
      />
      {/* <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={closeRecieptModal}
        products={products}
      /> */}

      <section className="flex items-center justify-between my-8">
        <button
          onClick={openUploadModal}
          className="py-2 text-white px-6 rounded-md bg-pry-color"
        >
          Upload Products
        </button>

        <div className="flex gap-6">
          <div className="flex items-center w-fit h-9 bg-white rounded-full">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1  rounded-l-full pl-4 h-7 text-sm border border-solid border-gray-300 focus:outline-none"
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

      {/* //>TABS */}
      {/* here  */}
      <div
        className={`w-fit flex items-center py-1 px-1 rounded-full border border-solid border-pry-color relative ${
          isReceiptOpen ||
          isModalOpen ||
          isMoveToSoldOpen ||
          isDuplicateModalOpen ||
          isGoLiveModalOen ||
          isViewModalOpen ||
          isEditModalOpen
            ? "z-0"
            : "z-[100]"
        }`}
      >
        <button
          onClick={() => {
            setCurrentTab("all");
            setSearchTerm("");
          }}
          className={`border-solid border-pry-color py-1 px-4 text-lg font-medium mr-4 ${
            currentTab === "all" ? "bg-[#95C08B] rounded-full" : ""
          }`}
        >
          All Products ({products?.length})
        </button>
        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("instock");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-lg font-medium mx-4 ${
              currentTab === "instock" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            In Stock ({inStock?.length})
          </button>
        </div>
        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("retired");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-lg font-medium mx-4 ${
              currentTab === "retired" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Retired ({retired?.length})
          </button>
        </div>
        {/* <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("publish");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-lg font-medium mx-4 ${
              currentTab === "publish" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Published
          </button>
        </div> */}
        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("outofstock");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-lg font-medium mx-4 ${
              currentTab === "outofstock" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Out of Stock ({outOfStock?.length})
          </button>
        </div>
      </div>
      <button
        onClick={exportFile}
        className="bg-pry-color font-normal rounded-md text-white py-1.5 px-3 mt-8"
      >
        Export to Excel
      </button>

      {getLoading && products.length === 0 ? (
        <div className="flex justify-center mt-5">
          <Spinner aria-label="Extra large spinner example" size="xl" />
        </div>
      ) : (
        <>
          {/* <div className="flex justify-between items-center">
            <button
              // onClick={exportFile}
              className="bg-pry-color font-normal rounded-md text-white py-1.5 px-3 mt-8"
            >
              Export to Excel
            </button>
            <button
              onClick={openReceiptModal}
              className="bg-pry-color font-normal rounded-md text-white py-1.5 px-3 mt-8"
            >
              Generate Receipt
            </button>
          </div>  */}
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg max-w-full mt-3 min-h-[80vh]">
            <table className="w-full text-sm text-left text-black">
              <thead className="text-xs text-gray-900 uppercase bg-gray-50 h-12">
                <tr>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Product ID
                  </th>

                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Product Name
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Stock Status
                  </th>

                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Publish Status
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Quantity
                  </th>

                  <th scope="col" className="px-6 py-3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentItems?.map((prod) => (
                  <tr
                    key={prod.id}
                    className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">#{prod.id}</td>

                    <td
                      onClick={() => {
                        // console.log("first")
                        openViewModal(prod);
                      }}
                      className="px-6 py-4 whitespace-nowrap min-w-32 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 w-max">
                        {/* <Image
                          className="rounded-sm w-12 h-10 object-cover"
                          src={prod.inventory_images[0]}
                          width={50}
                          height={50}
                          alt="prod image"
                        /> */}
                        <img
                          src={
                            prod.product_images[prod.product_images.length - 1]
                          }
                          className="rounded-sm w-12 h-10 object-cover"
                          alt="prod item"
                        />
                        <span>
                          {prod.name.length > 50
                            ? `${prod.name.substring(0, 50)}...`
                            : prod.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={` text-xs py-1 px-3 rounded-full border border-solid   ${
                          prod.stock_status === "instock"
                            ? "bg-green-100 text-green-600 border-green-600"
                            : "bg-red-100 text-red-600 border-red-600"
                        }`}
                      >
                        {prod.stock_status === "instock"
                          ? "In Stock"
                          : prod.stock_status === "outofstock"
                          ? "Out of Stock"
                          : ""}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={` text-xs py-1 px-3 rounded-full border border-solid  capitalize ${
                          prod.status === "publish"
                            ? "bg-green-100 text-green-600 border-green-600"
                            : "bg-red-100 text-red-600 border-red-600"
                        }`}
                      >
                        {prod.status === "retired"
                          ? "Retired"
                          : prod.status === "publish"
                          ? "Can Show Live If In Stock"
                          : ""}
                      </span>
                    </td>
                    <td className="px-6 py-4">${prod.price}</td>
                    <td className="px-6 py-4">{prod.stock} Items</td>

                    <td className="px-6 py-4">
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
                          onClick={() => openEditModal(prod)}
                          className="cursor-pointer"
                        >
                          Edit
                        </Dropdown.Item>

                        {prod.status === "publish" && (
                          <Dropdown.Item
                            onClick={() => retireProduct(prod.id)}
                            className="cursor-pointer"
                          >
                            Retire
                          </Dropdown.Item>
                        )}

                        {prod.status === "retired" && (
                          <Dropdown.Item
                            onClick={() => returnProductToLive(prod.id)}
                            className="cursor-pointer"
                          >
                            Return Live
                          </Dropdown.Item>
                        )}

                        <Dropdown.Item
                          onClick={() => openMoveToSold(prod.id)}
                          className="cursor-pointer"
                        >
                          Move to Sold
                        </Dropdown.Item>

                        <Dropdown.Item
                          onClick={() => deleteProductHandler(prod.id)}
                          className="cursor-pointer text-red-700"
                        >
                          Delete
                        </Dropdown.Item>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            totalPosts={searchedList.length}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </>
      )}
    </Layout>
  );
};

export default Inventory;
