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
import MoveToSoldModal from "@/components/inventory/MoveToSoldModal";
import ReceiptModal from "@/components/inventory/ReceiptModal";
import ProductsGoLiveModal from "@/components/inventory/ProductsGoLiveModal";

const Inventory = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDuplicateModalOpen, setIsDuplicateModalOpen] = useState(false);
  const [isGoLiveModalOen, setIsGoLiveModalOen] = useState(false);
  const [isMoveToSoldOpen, setMoveToSoldOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [duplicate, setDuplicate] = useState(null);

  const [currInventory, setCurrInventory] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchedList, setSearchedList] = useState([]);
  const [currentTab, setCurrentTab] = useState("all");
  const [soldId, setSoldId] = useState("");

  const {
    getInventories,
    inventories,
    deleteInventory,
    getLoading,
    getInventoryInfo,
  } = useInventoryStore((state) => state);

  const { token, email } = userStore((state) => state);

  // useEffect(() => {
  //   getInventoryInfo();
  // }, [getInventoryInfo]);

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;

  const currentItems = searchedList.slice(firstIndex, lastIndex);

  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const openEditModal = (inventory) => {
    setIsEditModalOpen(true);
    setCurrInventory(inventory);
  };
  const closeEditModal = () => {
    setIsEditModalOpen(false);
  };
  const openViewModal = (inventory) => {
    setIsViewModalOpen(true);
    setCurrInventory(inventory);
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
    setCurrInventory(inventory);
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

  const deleteInventoryHandler = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete?");
    if (confirmed) {
      deleteInventory(id);
    }
  };

  useEffect(() => {
    if (token && email) {
      getInventories();
    }
  }, [getInventories, email, token]);

  const [availableItems, setAvailableItems] = useState(0);
  const [soldItems, setSoldItems] = useState(0);
  const [productsItems, setProductItems] = useState(0);
  const [liveItems, setLiveItems] = useState(0);
  const [notLiveItems, setNotLiveItems] = useState(0);

  // search function
  useEffect(() => {
    let searchedArray = [...inventories];
    setAvailableItems(
      inventories.filter((inventory) => {
        return inventory.inventory_sale_status === "available";
      })
    );
    setSoldItems(
      inventories.filter((inventory) => {
        return inventory.inventory_sale_status === "sold";
      })
    );
    setProductItems(
      inventories.filter((inventory) => {
        return inventory.inventory_type === "product";
      })
    );

    setLiveItems(
      inventories.filter((inventory) => {
        return inventory.inventory_status === "live";
      })
    );

    setNotLiveItems(
      inventories.filter((inventory) => {
        return inventory.inventory_status === "publish";
      })
    );

    if (searchTerm) {
      // Escape special characters in the searchTerm
      const escapedSearchTerm = searchTerm.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );
      const searchRegex = new RegExp(escapedSearchTerm, "i");

      searchedArray = searchedArray.filter((inventory) => {
        const bidcloverMatch = searchRegex.test(
          inventory?.inventory_bidclover_id.toString()
        );
        const idMatch = searchRegex.test(inventory?.inventory_id.toString());
        const nameMatch = searchRegex.test(
          inventory?.inventory_name?.toLowerCase()
        );

        return idMatch || nameMatch || bidcloverMatch;
      });
    }

    if (!searchTerm) {
      if (currentTab === "all") {
        setSearchedList(inventories);
      } else if (currentTab === "available") {
        const searchedArray = inventories.filter((inventory) => {
          return inventory.inventory_sale_status === "available";
        });
        setSearchedList(searchedArray);
      } else if (currentTab === "sold") {
        const searchedArray = inventories.filter((inventory) => {
          return inventory.inventory_sale_status === "sold";
        });
        setSearchedList(searchedArray);
      } else if (currentTab === "products") {
        const searched = inventories.filter((inventory) => {
          return inventory.inventory_type === "product";
        });
        setSearchedList(searched);
      } else if (currentTab === "live") {
        const searched = inventories.filter((inventory) => {
          return inventory.inventory_status === "live";
        });
        setSearchedList(searched);
      } else if (currentTab === "not_live") {
        const searched = inventories.filter((inventory) => {
          return inventory.inventory_status === "publish";
        });
        setSearchedList(searched);
      }
    } else {
      if (currentTab === "all") {
        setSearchedList(searchedArray);
      } else if (currentTab === "available") {
        const searched = searchedArray.filter((inventory) => {
          return inventory.inventory_sale_status === "available";
        });
        setSearchedList(searched);
      } else if (currentTab === "sold") {
        const searched = searchedArray.filter((inventory) => {
          return inventory.inventory_sale_status === "sold";
        });
        setSearchedList(searched);
      } else if (currentTab === "products") {
        const searched = searchedArray.filter((inventory) => {
          return inventory.inventory_type === "product";
        });
        setSearchedList(searched);
      } else if (currentTab === "live") {
        const searched = searchedArray.filter((inventory) => {
          return inventory.inventory_status === "live";
        });
        setSearchedList(searched);
      } else if (currentTab === "not_live") {
        const searched = searchedArray.filter((inventory) => {
          return inventory.inventory_status === "publish";
        });
        setSearchedList(searched);
      }
    }
  }, [searchTerm, inventories, currentTab]);

  const exportFile = useCallback(() => {
    const ws = utils.json_to_sheet(searchedList);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, "Data");
    writeFile(wb, `inventory_sheet${Date.now()}.xlsx`);
  }, [searchedList]);

  return (
    <Layout page="Inventory">
      <NewInventoryModal isOpen={isModalOpen} onClose={closeModal} />
      <EditInventoryModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        currInventory={currInventory}
      />
      <ViewInventoryModal
        isOpen={isViewModalOpen}
        onClose={closeViewModal}
        currInventory={currInventory}
      />
      {/* {currInventory?.inventory_type !== "product" && (
        <GoLiveModal
          isOpen={isGoLiveModalOen}
          onClose={closeGoLiveModal}
          currInventory={currInventory}
        />
      )} */}

      <ProductsGoLiveModal
        isOpen={isGoLiveModalOen}
        onClose={closeGoLiveModal}
        currInventory={currInventory}
      />

      <DuplicateInventory
        isOpen={isDuplicateModalOpen}
        onClose={closeDuplicateModal}
        duplicate={duplicate}
      />
      <MoveToSoldModal
        isOpen={isMoveToSoldOpen}
        onClose={closeMoveToSold}
        id={soldId}
      />
      <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={closeRecieptModal}
        inventories={inventories}
      />

      <section className="flex items-center justify-between my-8">
        <button
          onClick={openModal}
          className="py-2 text-white px-6 rounded-md bg-pry-color"
        >
          New Inventory Item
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
          All Items ({inventories?.length})
        </button>
        <div className="border-x border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("products");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-lg font-medium mx-4 ${
              currentTab === "products" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Products ({productsItems?.length})
          </button>
        </div>
        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("live");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-lg font-medium mx-4 ${
              currentTab === "live" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Live ({liveItems?.length})
          </button>
        </div>

        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("not_live");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-lg font-medium mx-4 ${
              currentTab === "not_live" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            NOT Live ({notLiveItems?.length})
          </button>
        </div>

        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("available");
              setSearchTerm("");
            }}
            className={`py-1 px-4 text-lg font-medium mx-4 ${
              currentTab === "available" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Available ({availableItems?.length})
          </button>
        </div>

        <div className="border-l border-solid border-pry-color">
          <button
            onClick={() => {
              setCurrentTab("sold");
              setSearchTerm("");
            }}
            className={`border-solid border-pry-color py-1 px-4 text-lg font-medium mx-4 ${
              currentTab === "sold" ? "bg-[#95C08B] rounded-full" : ""
            }`}
          >
            Sold ({soldItems?.length})
          </button>
        </div>
        {/* <button
          onClick={() => {
            setCurrentTab("bought");
            setSearchTerm("");
          }}
          className={`border-solid border-pry-color py-1 px-4 text-lg font-medium ml-4 ${
            currentTab === "bought" ? "bg-[#95C08B] rounded-full" : ""
          }`}
        >
          Bought Items
        </button> */}
      </div>

      {getLoading && inventories.length === 0 ? (
        <div className="flex justify-center mt-5">
          <Spinner aria-label="Extra large spinner example" size="xl" />
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <button
              onClick={exportFile}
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
          </div>
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg max-w-full mt-3 min-h-[80vh]">
            <table className="w-full text-sm text-left text-black">
              <thead className="text-xs text-gray-900 uppercase bg-gray-50 h-12">
                <tr>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Inventory ID
                  </th>
                  {/* <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Bidclover ID
                  </th> */}
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Product name
                  </th>

                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Warehouse Section
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Platform
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Sale Status
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Quantity
                  </th>
                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Brand
                  </th>

                  <th scope="col" className="px-6 py-3 whitespace-nowrap">
                    Load Number
                  </th>

                  <th scope="col" className="px-6 py-3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentItems?.map((inventory) => (
                  <tr
                    key={inventory.inventory_id}
                    className="bg-white border-bdark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      #{inventory.inventory_id}
                    </td>
                    {/* <td className="px-6 py-4 whitespace-nowrap">
                      #{inventory.inventory_bidclover_id}
                    </td> */}
                    <td
                      onClick={() => {
                        openViewModal(inventory);
                      }}
                      className="px-6 py-4 whitespace-nowrap min-w-32 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 w-max">
                        {/* <Image
                          className="rounded-sm w-12 h-10 object-cover"
                          src={inventory.inventory_images[0]}
                          width={50}
                          height={50}
                          alt="inventory image"
                        /> */}
                        <img
                          src={inventory.inventory_images[0]}
                          className="rounded-sm w-12 h-10 object-cover"
                          alt="inventory item"
                        />
                        <span>
                          {inventory.inventory_name.length > 50
                            ? `${inventory.inventory_name.substring(0, 50)}...`
                            : inventory.inventory_name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {inventory.inventory_warehouse_section}
                    </td>
                    <td className="px-6 py-4 capitalize">
                      {inventory.inventory_platform}
                    </td>
                    <td className="px-6 py-4 capitalize">
                      {inventory.inventory_sale_status}
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`  text-xs py-1 px-3 rounded-full border border-solid ${
                          inventory.inventory_status === "live"
                            ? "bg-green-100 text-green-600 border-green-600"
                            : "bg-red-100 text-red-600 border-red-600"
                        } `}
                      >
                        {inventory.inventory_status === "live"
                          ? "Moved to Live"
                          : inventory.inventory_status === "publish"
                          ? "NOT Live"
                          : ""}
                      </span>
                    </td>
                    <td className="px-6 py-4">{inventory.inventory_qty}</td>
                    <td className="px-6 py-4 capitalize">
                      {inventory.inventory_brand}
                    </td>
                    <td className="px-6 py-4">
                      {inventory.inventory_load_number}
                    </td>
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
                          onClick={() => openEditModal(inventory)}
                          className="cursor-pointer"
                        >
                          Edit
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() =>
                            openDuplicateModal(
                              inventory.inventory_id,
                              inventory.inventory_images
                            )
                          }
                          className="cursor-pointer"
                        >
                          Duplicate
                        </Dropdown.Item>
                        {inventory.inventory_sale_status !== "sold" && (
                          <Dropdown.Item
                            onClick={() =>
                              openMoveToSold(inventory.inventory_id)
                            }
                            className="cursor-pointer"
                          >
                            Move to Sold
                          </Dropdown.Item>
                        )}

                        <Dropdown.Item
                          onClick={() =>
                            deleteInventoryHandler(inventory.inventory_id)
                          }
                          className="cursor-pointer text-red-700"
                        >
                          Delete
                        </Dropdown.Item>
                        {inventory.inventory_status === "publish" && (
                          <Dropdown.Item
                            onClick={() => openGoLiveModal(inventory)}
                            className="bg-pry-color text-white hover:!bg-pry-color rounded-md flex justify-center mt-1"
                          >
                            Go Live
                          </Dropdown.Item>
                        )}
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
