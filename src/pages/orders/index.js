import React, { useCallback, useEffect, useState } from "react";
import { utils, writeFile } from "xlsx";
import { BsThreeDotsVertical } from "react-icons/bs";
import { Dropdown, Spinner } from "flowbite-react";
import Image from "next/image";
import Layout from "@/components/Layout";
import { RiSearchLine } from "react-icons/ri";
import { LuListFilter } from "react-icons/lu";
import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Pagination from "@/components/Pagination";
import { userStore } from "@/zustand-store/userStore";
import ViewProductModal from "@/components/orders/ViewProductModal";

const Orders = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDuplicateModalOpen, setIsDuplicateModalOpen] = useState(false);
  const [isGoLiveModalOen, setIsGoLiveModalOen] = useState(false);
  const [isMoveToSoldOpen, setMoveToSoldOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [duplicate, setDuplicate] = useState(null);

  const [currentOrder, setCurrentOrder] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchedList, setSearchedList] = useState([]);
  const [currentTab, setCurrentTab] = useState("all");
  const [soldId, setSoldId] = useState("");

  const {
    getOrders,
    orders,
    deleteProduct,
    getLoading,
    getInventoryInfo,
    retire,
  } = useInventoryStore((state) => state);

  const { token, email } = userStore((state) => state);

  useEffect(() => {
    if (token && email) {
      getOrders();
    }
  }, [getOrders, email, token, isModalOpen]);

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
  const openEditModal = (ord) => {
    setIsEditModalOpen(true);
    setCurrentOrder(ord);
  };
  const closeEditModal = () => {
    setIsEditModalOpen(false);
  };
  const openViewModal = (ord) => {
    setIsViewModalOpen(true);
    setCurrentOrder(ord);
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
    setCurrentOrder(inventory);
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

  ////> search function
  useEffect(() => {
    let searchedArray = [...orders];

    if (searchTerm) {
      // console.log(searchTerm);
      // Escape special characters in the searchTerm
      const escapedSearchTerm = searchTerm.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );
      const searchRegex = new RegExp(escapedSearchTerm, "i");

      searchedArray = searchedArray.filter((ord) => {
        const idMatch = searchRegex.test(ord?.order_id?.toString());
        const nameMatch = searchRegex.test(ord?.product_name?.toLowerCase());
        const customerMatch = searchRegex.test(
          ord?.customer_info?.name?.toLowerCase()
        );

        return idMatch || nameMatch || customerMatch;
      });
      //  console.log(searchedArray)
    }

    if (!searchTerm) {
      if (currentTab === "all") {
        setSearchedList(orders);
      } else if (currentTab === "completed") {
        const searchedArray = orders.filter((ord) => {
          return ord.order_status.toLowerCase() === "completed";
        });
        setSearchedList(searchedArray);
      } else if (currentTab === "pending payment") {
        const searchedArray = orders.filter((ord) => {
          return ord.order_status.toLowerCase() === "pending payment";
        });
        setSearchedList(searchedArray);
      } else if (currentTab === "failed") {
        const searchedArray = orders.filter((ord) => {
          return ord.order_status.toLowerCase() === "failed";
        });
        setSearchedList(searchedArray);
      } else if (currentTab === "processing") {
        const searchedArray = orders.filter((ord) => {
          return ord.order_status.toLowerCase() === "processing";
        });
        setSearchedList(searchedArray);
      } else if (currentTab === "on hold") {
        const searchedArray = orders.filter((ord) => {
          return ord.order_status.toLowerCase() === "on hold";
        });
        setSearchedList(searchedArray);
      } else if (currentTab === "cancelled") {
        const searchedArray = orders.filter((ord) => {
          return ord.order_status.toLowerCase() === "cancelled";
        });
        setSearchedList(searchedArray);
      } else if (currentTab === "refunded") {
        const searchedArray = orders.filter((ord) => {
          return ord.order_status.toLowerCase() === "refunded";
        });
        setSearchedList(searchedArray);
      }
    } else {
      if (currentTab === "all") {
        // console.log({searchedList})
        setSearchedList(searchedArray);
      } else if (currentTab === "completed") {
        const searched = searchedArray.filter((ord) => {
          return ord.order_status === "completed";
        });
        setSearchedList(searched);
      } else if (currentTab === "pending payment") {
        const searched = searchedArray.filter((ord) => {
          return ord.order_status.toLowerCase() === "pending payment";
        });
        setSearchedList(searched);
      } else if (currentTab === "failed") {
        const searched = searchedArray.filter((ord) => {
          return ord.order_status.toLowerCase() === "failed";
        });
        setSearchedList(searched);
      } else if (currentTab === "processing") {
        const searched = searchedArray.filter((ord) => {
          return ord.order_status.toLowerCase() === "processing";
        });
        setSearchedList(searched);
      } else if (currentTab === "on hold") {
        const searched = searchedArray.filter((ord) => {
          return ord.order_status.toLowerCase() === "on hold";
        });
        setSearchedList(searched);
      } else if (currentTab === "cancelled") {
        const searched = searchedArray.filter((ord) => {
          return ord.order_status.toLowerCase() === "cancelled";
        });
        setSearchedList(searched);
      } else if (currentTab === "refunded") {
        const searched = searchedArray.filter((ord) => {
          return ord.order_status.toLowerCase() === "refunded";
        });
        setSearchedList(searched);
      }
    }

    // console.log(currentItems)
  }, [searchTerm, orders, currentTab]);

  return (
    <Layout page="Orders">
      <ViewProductModal
        isOpen={isViewModalOpen}
        onClose={closeViewModal}
        currentOrder={currentOrder}
      />
      {/* <GoLiveModal
        isOpen={isGoLiveModalOen}
        onClose={closeGoLiveModal}
        currentOrder={currentOrder}
      /> */}
      {/* <DuplicateInventory
        isOpen={isDuplicateModalOpen}
        onClose={closeDuplicateModal}
        duplicate={duplicate}
      /> */}
      {/* <MoveToSoldModal
        isOpen={isMoveToSoldOpen}
        onClose={closeMoveToSold}
        id={soldId}
      /> */}
      {/* <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={closeRecieptModal}
        orders={orders}
      /> */}

      <section className="flex items-center justify-end my-8">
        {/* <button
          onClick={openUploadModal}
          className="py-2 text-white px-6 rounded-md bg-pry-color"
        >
          Upload Products
        </button> */}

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
          className={`border-solid border-pry-color py-1 px-4 text-sm font-medium mr-4 ${
            currentTab === "all" ? "bg-[#95C08B] rounded-full" : ""
          }`}
        >
          All Orders ({orders?.length})
        </button>
        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("completed");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-sm font-medium mx-4 ${
              currentTab === "completed" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Completed
          </button>
        </div>
        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("pending payment");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-sm font-medium mx-4 ${
              currentTab === "pending payment"
                ? "bg-[#95C08B] rounded-full"
                : ""
            }`}
          >
            Pending
          </button>
        </div>
        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("failed");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-sm font-medium mx-4 ${
              currentTab === "failed" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Failed
          </button>
        </div>

        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("processing");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-sm font-medium mx-4 ${
              currentTab === "processing" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Processing
          </button>
        </div>

        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("on hold");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-sm font-medium mx-4 ${
              currentTab === "on hold" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            On Hold
          </button>
        </div>

        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("cancelled");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-sm font-medium mx-4 ${
              currentTab === "cancelled" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Cancelled
          </button>
        </div>

        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("refunded");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-sm font-medium mx-4 ${
              currentTab === "refunded" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Refunded
          </button>
        </div>
      </div>

      {getLoading && orders.length === 0 ? (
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
                    Order ID
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Product Name
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Bought From
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Buyer
                  </th>{" "}
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Quantity
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    DELIVERY TYPE
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Date
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Payment Method
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Order Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentItems?.map((ord) => (
                  <tr
                    key={ord.order_id + ord.product_name}
                    className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      #{ord.order_id}
                    </td>
                    <td
                      onClick={() => {
                        // console.log("first")
                        openViewModal(ord);
                      }}
                      className="px-6 py-4 whitespace-nowrap min-w-32 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 w-max">
                        {/* <Image
                          className="rounded-sm w-12 h-10 object-cover"
                          src={ord.inventory_images[0]}
                          width={50}
                          height={50}
                          alt="ord image"
                        /> */}
                        <img
                          src={ord.product_image}
                          className="rounded-sm w-12 h-10 object-cover"
                          alt="ord item"
                        />
                        <span>
                          {ord.product_name.length > 50
                            ? `${ord.product_name.substring(0, 50)}...`
                            : ord.product_name}
                        </span>
                      </div>
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap capitalize">
                      <span className="   ">{ord.platform}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="   ">
                        {ord.customer_info.name.length > 50
                          ? `${ord.customer_info.name.substring(0, 50)}...`
                          : ord.customer_info.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">${ord.product_price}</td>
                    <td className="px-6 py-4">{ord.product_qty} Items</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {ord.shipping === "pick-up"
                        ? "Pick up - " + ord.pick_up
                        : ord.shipping === "delivery" ? "Ship to - " + (ord.delivery_address.length > 50
                          ? `${ord.delivery_address.substring(0, 50)}...`
                          : ord.delivery_address) : ""}
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {ord.order_date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap capitalize">
                      {ord.payment_method}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="bg-[#DBEEFF] text-[#3367FE] text-xs py-1 px-3 rounded-full border border-solid border-[#3367FE] capitalize">
                        {ord.order_status}
                      </span>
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

export default Orders;
