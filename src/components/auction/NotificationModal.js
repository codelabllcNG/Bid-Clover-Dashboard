import React, { useState } from "react";
import { auctionStore } from "@/zustand-store/auctionStore";
import Image from "next/image";
import toast from "react-hot-toast";

const NotificationModal = ({ isOpen, onClose, id }) => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const { pushNotification, loading } = auctionStore((state) => state);

  const pushNotificationHandler = () => {
    if (!title || !message) {
      toast.error("Both fields are required!");
      return;
    }

    pushNotification(id, title, message, () => {
      onClose();
      setTitle("");
      setMessage("");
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
        <div className="relative z-10 w-[35rem] h-fit bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          <Image
            src="/images/BidClover Brand Identity Guidelines-24 1 1.png"
            width={70}
            height={30}
            alt="Bidclover"
          />

          <section className="mx-2">
            <h2 className="text-xl font-semibold my-4">
              Send Push Notification
            </h2>
            <form>
              <div className="mb-6">
                <label
                  htmlFor="title"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Title
                </label>

                <input
                  type="text"
                  id="title"
                  onChange={(e) => setTitle(e.target.value)}
                  value={title}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                  placeholder="Enter title"
                />
              </div>

              <div className="mb-6">
                <label
                  className="block mb-1 text-md font-normal text-gray-90"
                  htmlFor="message"
                >
                  message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  onChange={(e) => setMessage(e.target.value)}
                  value={message}
                  className="block p-2.5 w-full text-sm text-gray-900 border border-solid border-gray-300 outline-none rounded-md resize-none"
                  placeholder="Write message here..."
                ></textarea>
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
              onClick={pushNotificationHandler}
              className={`w-full rounded text-white px-3 py-2 font-semibold ${
                loading
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : "bg-pry-color text-white"
              }`}
            >
              {loading ? "Loading..." : "Send"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotificationModal;
