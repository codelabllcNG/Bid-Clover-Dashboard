import React, { useState } from "react";
import Image from "next/image";
import Select from "react-select";
import { useInventoryStore } from "@/zustand-store/inventoryStore";
import toast from "react-hot-toast";

const ReceiptModal = ({ isOpen, onClose, inventories }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [paymentTerms, setPaymentTerms] = useState("");
  const [balDue, setBalDue] = useState("");
  const [amountPaid, setAmountPaid] = useState("");
  const [tax, setTax] = useState("");

  const { generateReceipt, receiptLoading } = useInventoryStore(
    (state) => state
  );

  const options = inventories?.map((inventory) => {
    return { value: inventory.inventory_id, label: inventory.inventory_name };
  });

  const [inputFields, setInputFields] = useState([
    { id: 1, option: "", quantity: 1, rate: "", amount: "" },
  ]);

  const handleChangeInput = (index, selectedOption, field) => {
    const fields = [...inputFields];
    fields[index][field] = selectedOption;
    setInputFields(fields);
  };

  const handleAddFields = () => {
    const fields = [...inputFields];
    fields.push({
      id: fields.length + 1,
      option: "",
      quantity: 1,
      rate: "",
      amount: "",
    });
    setInputFields(fields);
  };

  const handleRemoveFields = (index) => {
    const fields = [...inputFields];
    fields.splice(index, 1);
    fields.forEach((field, idx) => {
      field.id = idx + 1;
    });
    setInputFields(fields);
  };

  const handleSubmit = () => {
    if (
      !name ||
      !email ||
      !phone ||
      !dueDate ||
      !paymentTerms ||
      !balDue ||
      !amountPaid ||
      !tax
    ) {
      toast.error("Please fill all the fields");
      return;
    }

    const itemDetails = inputFields?.map((item) => {
      return {
        inventory_id: item.option.value,
        qty: item.quantity,
        rate: item.rate,
        amount: item.amount,
      };
    });

    generateReceipt(
      itemDetails,
      name,
      email,
      phone,
      dueDate,
      paymentTerms,
      balDue,
      amountPaid,
      tax,
      onClose
    );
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
        <div className="relative z-10 w-[35rem] h-[95%] bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          <Image
            src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <h2 className="text-xl font-semibold my-4">Generate Receipt</h2>

            <form>
              {inputFields.map((inputField, index) => (
                <div key={inputField.id} className="mb-4">
                  <h3 className="text-center mt-6 mb-2 text-lg font-medium">
                    Item {inputField.id}
                  </h3>
                  <div className="mb-3">
                    <label
                      htmlFor="name"
                      className="block mb-1 text-md font-normal text-gray-90"
                    >
                      Select Item
                    </label>

                    <Select
                      // className="w-full mb-3"
                      options={options}
                      onChange={(selectedOption) =>
                        handleChangeInput(index, selectedOption, "option")
                      }
                      value={inputField.option}
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="qty"
                      className="block mb-1 text-md font-normal text-gray-90"
                    >
                      Quantity
                    </label>

                    <select
                      className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                      onChange={(e) =>
                        handleChangeInput(index, e.target.value, "quantity")
                      }
                      value={inputField.quantity}
                    >
                      {[...Array(10)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="rate"
                      className="block mb-1 text-md font-normal text-gray-90"
                    >
                      Rate
                    </label>

                    <input
                      type="text"
                      id="rate"
                      placeholder="Rate"
                      value={inputField.rate}
                      onChange={(e) =>
                        handleChangeInput(index, e.target.value, "rate")
                      }
                      className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="amount"
                      className="block mb-1 text-md font-normal text-gray-90"
                    >
                      Amount
                    </label>
                    <input
                      type="text"
                      id="amount"
                      className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                      placeholder="Amount"
                      value={inputField.amount}
                      onChange={(e) =>
                        handleChangeInput(index, e.target.value, "amount")
                      }
                    />
                  </div>

                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded"
                    type="button"
                    onClick={() => handleRemoveFields(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
              <div className="mt-4 flex justify-center">
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                  type="button"
                  onClick={handleAddFields}
                >
                  Add Inventory Item
                </button>
              </div>
              {/* End of dynamic input field */}
              <div className="mt-10">
                <h3 className="font-semibold text-lg text-center">
                  Customer Info
                </h3>

                <div className="mb-6">
                  <label
                    htmlFor="name"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Name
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
                    htmlFor="email"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Email
                  </label>

                  <input
                    type="email"
                    id="email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                    placeholder="Enter email"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="phone"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Phone Number
                  </label>

                  <input
                    type="text"
                    id="phone"
                    onChange={(e) => setPhone(e.target.value)}
                    value={phone}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                    placeholder="Enter phone"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="dueDate"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Due Date
                  </label>

                  <input
                    type="date"
                    id="dueDate"
                    onChange={(e) => setDueDate(e.target.value)}
                    value={dueDate}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="paymentTerms"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Payment Terms
                  </label>

                  <input
                    type="text"
                    id="paymentTerms"
                    onChange={(e) => setPaymentTerms(e.target.value)}
                    value={paymentTerms}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                    placeholder="Enter Payment Terms"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="balDue"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Balance Due
                  </label>

                  <input
                    type="text"
                    id="balDue"
                    onChange={(e) => setBalDue(e.target.value)}
                    value={balDue}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                    placeholder="Enter balance due"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="amountPaid"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Amount Paid
                  </label>

                  <input
                    type="text"
                    id="amountPaid"
                    onChange={(e) => setAmountPaid(e.target.value)}
                    value={amountPaid}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                    placeholder="Enter Amount"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="tax"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Tax
                  </label>

                  <input
                    type="text"
                    id="tax"
                    onChange={(e) => setTax(e.target.value)}
                    value={tax}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                    placeholder="Enter tax"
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
              disabled={receiptLoading}
              onClick={handleSubmit}
              className={`w-full rounded text-white px-3 py-2 font-semibold ${
                receiptLoading
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : "bg-pry-color text-white"
              }`}
            >
              {receiptLoading ? "Loading..." : "Download"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReceiptModal;
