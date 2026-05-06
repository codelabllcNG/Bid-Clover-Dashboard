import React, { useState } from "react";
import Layout from "@/components/Layout";
import { FiChevronsRight } from "react-icons/fi";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaBars, FaCalendar, FaChevronDown } from "react-icons/fa";
import Image from "next/image";
import { useRouter } from "next/router";
import { RiSearchLine } from "react-icons/ri";
import { LuListFilter } from "react-icons/lu";
import { useDeliveryStore } from "@/zustand-store/deliveryStore";

const AppointmentSetup = () => {
  const [monday, setMonday] = useState(0);
  const [tuesday, setTuesday] = useState(0);
  const [wednesday, setWednesday] = useState(0);
  const [thursday, setThursday] = useState(0);
  const [friday, setFriday] = useState(0);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [location, setLocation] = useState("");
  const [currentTab, setCurrentTab] = useState("pickup");
  const router = useRouter();

  const { appointmentSetup, loading } = useDeliveryStore((state) => state);

  const submitHandler = () => {
    const days = [monday, tuesday, wednesday, thursday, friday];
    const selectedDays = days.filter((day) => {
      return day !== 0;
    });

    appointmentSetup(selectedDays, startTime, endTime, location, () => {
      router.push("/delivery/pickup");
    });
  };
  return (
    <Layout page="Pickup">
      <div className="w-full">
        <section className="flex items-center justify-between mb-4 mt-8">
          <div className="flex items-center px-1 py-1 rounded-full border border-solid border-pry-color">
            <button
              onClick={() => router.push("/delivery")}
              className="border-r border-solid border-pry-color py-1 px-4 text-lg font-medium"
            >
              Delivery
            </button>
            <button className="bg-[#95C08B] rounded-full py-1 px-4 ml-4 text-lg font-medium">
              Pickup
            </button>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center w-fit h-9 bg-white rounded-full">
              <input
                className="flex-1  rounded-l-full pl-4 h-7 text-sm border border-solid border-gray-300 focus:outline-none"
                type="text"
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
              <LuListFilter size="1rem" />
            </span>
          </div>
        </section>

        <div className="w-1/2 mx-auto border border-solid border-gray-400 min-h-60 rounded-md p-4 mt-8">
          <h2 className="text-xl font-medium mb-3 text-center">
            Appointment Setup
          </h2>
          <section className="flex items-center justify-center gap-5">
            <button
              className={`${
                currentTab === "pickup"
                  ? "border-b-2 border-solid border-gray-300"
                  : ""
              } pb-[2px]`}
            >
              Pickup Setup
            </button>
            <button
              className={`${
                currentTab === "dropoff"
                  ? "border-b-2 border-solid border-gray-300"
                  : ""
              } pb-[2px]`}
            >
              Dropoff Setup
            </button>
          </section>
          <form>
            <section>
              <p>Pickup Days</p>
              <div className="mb-4 border border-solid border-gray-300 p-3">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-gray-500 text-xs">Pick Days</p>
                  <FaChevronDown size="0.6rem" color="#808080" />
                </div>

                <ul className="w-full text-sm font-medium text-gray-900 bg-white h-32 overflow-y-auto">
                  <li className="w-full rounded-t-lg dark:border-gray-600">
                    <div className="flex items-center">
                      <input
                        id="monday"
                        type="checkbox"
                        className="w-4 h-4 cursor-pointer"
                        onChange={() =>
                          setMonday((prev) => (prev === 0 ? 1 : 0))
                        }
                      />
                      <label
                        htmlFor="monday"
                        className="w-full py-3 ml-2 text-sm font-medium text-gray-900 dark:text-gray-300 cursor-pointer"
                      >
                        Monday
                      </label>
                    </div>
                  </li>
                  <li className="w-full rounded-t-lg dark:border-gray-600">
                    <div className="flex items-center">
                      <input
                        id="tuesday"
                        type="checkbox"
                        className="w-4 h-4 cursor-pointer"
                        onChange={() =>
                          setTuesday((prev) => (prev === 0 ? 2 : 0))
                        }
                      />
                      <label
                        htmlFor="tuesday"
                        className="w-full py-3 ml-2 text-sm font-medium text-gray-900 dark:text-gray-300 cursor-pointer"
                      >
                        Tuesday
                      </label>
                    </div>
                  </li>
                  <li className="w-full rounded-t-lg dark:border-gray-600">
                    <div className="flex items-center">
                      <input
                        id="wednesday"
                        type="checkbox"
                        className="w-4 h-4 cursor-pointer"
                        onChange={() =>
                          setWednesday((prev) => (prev === 0 ? 3 : 0))
                        }
                      />
                      <label
                        htmlFor="wednesday"
                        className="w-full py-3 ml-2 text-sm font-medium text-gray-900 dark:text-gray-300 cursor-pointer"
                      >
                        Wednesday
                      </label>
                    </div>
                  </li>
                  <li className="w-full rounded-t-lg dark:border-gray-600">
                    <div className="flex items-center">
                      <input
                        id="thursday"
                        type="checkbox"
                        className="w-4 h-4 cursor-pointer"
                        onChange={() =>
                          setThursday((prev) => (prev === 0 ? 4 : 0))
                        }
                      />
                      <label
                        htmlFor="thursday"
                        className="w-full py-3 ml-2 text-sm font-medium text-gray-900 dark:text-gray-300 cursor-pointer"
                      >
                        Thursday
                      </label>
                    </div>
                  </li>
                  <li className="w-full rounded-t-lg dark:border-gray-600">
                    <div className="flex items-center">
                      <input
                        id="friday"
                        type="checkbox"
                        className="w-4 h-4 cursor-pointer"
                        onChange={() =>
                          setFriday((prev) => (prev === 0 ? 5 : 0))
                        }
                      />
                      <label
                        htmlFor="friday"
                        className="w-full py-3 ml-2 text-sm font-medium text-gray-900 dark:text-gray-300 cursor-pointer"
                      >
                        Friday
                      </label>
                    </div>
                  </li>
                </ul>
              </div>
            </section>

            <div className="flex items-center justify-between gap-4">
              <div className="mb-6 w-full">
                <label
                  htmlFor="startTime"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  Start Time
                </label>

                <input
                  type="time"
                  id="startTime"
                  onChange={(e) => setStartTime(e.target.value)}
                  value={startTime}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                />
              </div>
              <div className="mb-6 w-full">
                <label
                  htmlFor="endTime"
                  className="block mb-1 text-md font-normal text-gray-90"
                >
                  End Time
                </label>

                <input
                  type="time"
                  id="endTime"
                  onChange={(e) => setEndTime(e.target.value)}
                  value={endTime}
                  className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="location">Pickup Location</label>
              <input
                name="location"
                id="location"
                className="w-full border border-solid border-gray-400 p-2 rounded-md"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            {/* <div className="mb-4">
              <label htmlFor="">Pickup Instructions</label>
              <textarea
                id="message"
                rows="4"
                className="block p-2.5 w-full text-sm text-gray-900 border border-solid border-gray-400 outline-none rounded-md resize-none"
                placeholder="Write your thoughts here..."
              ></textarea>
            </div> */}
          </form>
          {/* <button
            onClick={submitHandler}
            className="w-full p-2 rounded-md bg-pry-color text-white mt-4 font-normal"
          >
            Setup Appointment
          </button> */}
          <button
            type="submit"
            disabled={loading}
            onClick={submitHandler}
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
    </Layout>
  );
};

export default AppointmentSetup;
