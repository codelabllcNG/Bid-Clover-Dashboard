import React, { useEffect, useState } from "react";
import { useInventoryStore } from "@/zustand-store/inventoryStore";
import Image from "next/image";
import { userStore } from "@/zustand-store/userStore";
import toast from "react-hot-toast";

const MoveToSoldModal = ({ isOpen, onClose, id }) => {
  const [amountSold, setAmountSold] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [quantitySold, setQuantitySold] = useState("");
  const [platform, setPlatform] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const {
    inventoryInfo,
    getInventoryInfo,
    inventoryInfoLoading,
    moveProductToSold,
  } = useInventoryStore((state) => state);

  const { email, token } = userStore((state) => state);

  const moveToSoldHandler = () => {
    if (
      !amountSold ||
      !platform ||
      !paymentMethod ||
      !customerEmail ||
      !customerEmail ||
      !quantitySold
    ) {
      toast.error("All fields are required");
      return;
    }

    moveProductToSold({
      id,
      platform,
      paymentMethod,
      amountSold,
      onClose,
      customerEmail,
      customerName,
      quantitySold,
      reset: () => {
        setAmountSold("");
        setPlatform("");
        setPaymentMethod("");
        setCustomerName("");
        setCustomerEmail("");
        setQuantitySold("");
      },
    });
  };

  useEffect(() => {
    if (token && email) {
      getInventoryInfo();
    }
  }, [getInventoryInfo, token, email]);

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
        <div className="relative z-10 w-[35rem] h-fit bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          <Image
            src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <h2 className="text-xl font-semibold my-4">Move Product to Sold</h2>
            <form>
              {/* //> Amount Sold */}
              <div className="mb-6">
                <label
                  htmlFor="amountSold"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Amount Sold
                </label>

                <input
                  type="number"
                  id="amountSold"
                  onChange={(e) => setAmountSold(e.target.value)}
                  value={amountSold}
                  placeholder="e.g 22.00"
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                />
              </div>

              {/* //>Customer Name */}
              <div className="mb-6">
                <label
                  htmlFor="customer_name"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Customer Name
                </label>

                <input
                  type="text"
                  id="customer_name"
                  onChange={(e) => setCustomerName(e.target.value)}
                  value={customerName}
                  placeholder="e.g John Doe"
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                />
              </div>

              {/* //>Customer Email */}
              <div className="mb-6">
                <label
                  htmlFor="customer_email"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Customer Email
                </label>

                <input
                  type="text"
                  id="customer_email"
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  value={customerEmail}
                  placeholder="e.g example@email.com"
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                />
              </div>

              {/* //> Quantity Sold */}
              <div className="mb-6">
                <label
                  htmlFor="quantity"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Quantity Sold
                </label>

                <input
                  type="number"
                  id="quantity"
                  onChange={(e) => setQuantitySold(e.target.value)}
                  value={quantitySold}
                  placeholder="e.g 6"
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                />
              </div>

              {/* //> Platform  */}
              <div className="mb-6">
                <label
                  htmlFor="platform"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Platform
                </label>

                <select
                  id="platform"
                  onChange={(e) => setPlatform(e.target.value)}
                  value={platform}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-9 px-2.5"
                >
                  <option>Select Platform</option>
                  {inventoryInfo?.platform?.map((platform, index) => (
                    <option key={index} value={platform}>
                      {platform}
                    </option>
                  ))}
                </select>
              </div>

              {/* //>  Payment Method */}
              <div className="mb-6">
                <label
                  htmlFor="paymentMethod"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Payment Method
                </label>

                <select
                  id="paymentMethod"
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  value={paymentMethod}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-9 px-2.5"
                >
                  <option>Select Payment Method</option>
                  {inventoryInfo?.paymentMethod?.map((method, index) => (
                    <option key={index} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                disabled={inventoryInfoLoading}
                onClick={moveToSoldHandler}
                className={`w-full rounded text-white px-3 py-2 font-semibold ${
                  inventoryInfoLoading
                    ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                    : "bg-pry-color text-white"
                }`}
              >
                {inventoryInfoLoading ? "Moving..." : "Move to Sold"}
              </button>
            </form>
          </section>
        </div>
      </div>
    </>
  );
};

export default MoveToSoldModal;
