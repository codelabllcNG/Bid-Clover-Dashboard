import Image from "next/image";
import React, { useEffect, useState } from "react";
import { BsBell } from "react-icons/bs";
import { BiChevronDown } from "react-icons/bi";
import { RiMenu2Line, RiSearchLine } from "react-icons/ri";
import { BsArrowLeft } from "react-icons/bs";
import { useRouter } from "next/router";
import { Dropdown } from "flowbite-react";
import { userStore } from "@/zustand-store/userStore";
import { useGlobalStore } from "@/zustand-store/globalStore";
import NotificationCard from "./notifications/NotificationCards";

const Header = ({ page, back }) => {
  const [newNot, setNewNot] = useState(0);
  const { toggleMenu, getNotification, notifications } = useGlobalStore(
    (state) => state
  );

  const { userInfo, logout, token, email } = userStore((state) => state);

  useEffect(() => {
    const unread = notifications?.filter((not) => {
      return not.status === "unread";
    });

    setNewNot(unread?.length);
  }, [notifications]);

  useEffect(() => {
    if (token && email) {
      getNotification();
      const interval = setInterval(() => {
        getNotification();
      }, 100000);
      return () => clearInterval(interval);
    }
  }, [token, email, getNotification]);

  const router = useRouter();

  const logoutHandler = () => {
    logout(() => {
      router.push("/login");
    });
  };

  const formatDate = (inputDate) => {
    const date = new Date(inputDate);

    // Get the day and month from the Date object
    const day = date.getDate();
    const monthIndex = date.getMonth();

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    // Format the date in the desired format
    const formattedDate = `${day} ${months[monthIndex]}`;
    return formattedDate;
  };

  return (
    <div className="w-full flex justify-between items-center">
      <button
        onClick={toggleMenu}
        type="button"
        className="inline-flex items-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
      >
        <RiMenu2Line size="1.2rem" />
      </button>
      {back ? (
        <h3
          className="flex items-center gap-2 font-bold text-2xl cursor-pointer"
          onClick={() => router.back()}
        >
          <BsArrowLeft />
          {page}
        </h3>
      ) : (
        <h3 className="font-semibold text-xl lg:text-3xl">{page}</h3>
      )}
      <div className="flex items-center gap-4">
        <div className="flex items-center w-fit h-9 bg-white rounded-full">
          <input
            className="flex-1 rounded-br-lg  rounded-l-full pl-4 h-7 text-sm 
            focus:outline-none border border-solid border-white max-w-7"
            type="text"
          />
          <div className="px-2 pt-1 cursor-pointer bg-pry-color h-7 rounded-bl-full rounded-r-full">
            <span className="mt-0.5 inline-block">
              <RiSearchLine color="#fff" size="1rem" />
            </span>
          </div>
        </div>

        {/* bell */}
        <div className="relative w-fit h-fit rounded-full justify-center items-center p-2 cursor-pointer">
          <div
            className={`px-[0.3rem] text-white font-semibold text-[10px] ${
              newNot > 0 ? "bg-red-600" : "bg-transparent"
            } rounded-full absolute top-[0.1rem] right-1`}
          >
            {newNot}
          </div>

          <Dropdown
            label="Dropdown bottom"
            placement="bottom"
            className="p-2 z-[110]"
            dismissOnClick={false}
            renderTrigger={() => (
              <div className="flex items-center gap-2 cursor-pointer">
                <BsBell
                  size="1.2rem"
                  className={`${newNot > 0 ? "shake" : ""} w-6 h-6`}
                />
              </div>
            )}
          >
            <Dropdown.Item className="flex cursor-default whitespace-nowrap border-b border-solid border-gray-300 justify-center font-semibold text-lg">
              Notifications
            </Dropdown.Item>

            {notifications?.slice(0, 4)?.map((data, index) => (
              <Dropdown.Item
                key={index}
                className="flex whitespace-nowrap border-b border-solid border-gray-300 justify-start font-medium cursor-default"
              >
                <NotificationCard
                  platform="Bidclover"
                  time={formatDate(data.date)}
                  title={data.type}
                  description={
                    data.message.length > 40
                      ? `${data.message.substring(0, 40)}...`
                      : data.message
                  }
                />
              </Dropdown.Item>
            ))}

            <Dropdown.Item className="cursor-pointer flex whitespace-nowrap justify-center font-medium">
              <button onClick={() => router.push("/notifications")}>
                View All
              </button>
            </Dropdown.Item>
          </Dropdown>

          {/* <audio ref={audioRef}>
            <source
              src="/images/notifications-sound-127856.mp3"
              type="audio/mpeg"
            />
          </audio> */}
        </div>

        {/* bell */}

        <Dropdown
          className="p-2"
          dismissOnClick={false}
          renderTrigger={() => (
            <div className="flex items-center gap-2 cursor-pointer">
              <Image
                className="rounded-full w-10 h-10 object-cover"
                width={50}
                height={50}
                src={userInfo?.img || "/images/dummy-profile-image.png"}
                alt="User profile"
              />

              <div className="flex items-center gap-2">
                <p suppressHydrationWarning>{userInfo.fullname}</p>
                <BiChevronDown />
              </div>
            </div>
          )}
        >
          <Dropdown.Item
            onClick={() => router.push("/account")}
            className="cursor-pointer"
          >
            My Account
          </Dropdown.Item>
          <Dropdown.Item className="cursor-pointer">Bids</Dropdown.Item>
          <Dropdown.Item className="cursor-pointer">Settings</Dropdown.Item>
          <Dropdown.Item
            onClick={logoutHandler}
            className="text-red-600 rounded-md border-t border-solid border-gray-300 mt-1"
          >
            Logout
          </Dropdown.Item>
        </Dropdown>
      </div>
    </div>
  );
};

export default Header;
