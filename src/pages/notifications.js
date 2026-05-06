import Layout from "@/components/Layout";
import React, { useEffect } from "react";
import { BsFillFlagFill, BsThreeDotsVertical } from "react-icons/bs";
import { useGlobalStore } from "@/zustand-store/globalStore";
import AllNotificationsCard from "@/components/notifications/AllNotificationsCard";
import { Spinner } from "flowbite-react";
import { userStore } from "@/zustand-store/userStore";

const Notifications = () => {
  const { getNotification, notifications, updateNotification, loading } =
    useGlobalStore((state) => state);

  const { token, email } = userStore((state) => state);

  useEffect(() => {
    if (token && email) {
      getNotification();
      const interval = setInterval(() => {
        getNotification();
      }, 900000);
      return () => clearInterval(interval);
    }
  }, [token, email, getNotification]);

  const updateNotificationHandler = (id) => {
    updateNotification(id);
  };

  const formatDate = (inputDate) => {
    const date = new Date(inputDate);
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
    <Layout page="Notifications">
      {loading ? (
        <div className="flex justify-center mt-5">
          <Spinner aria-label="Extra large spinner example" size="xl" />
        </div>
      ) : (
        <section>
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-4 p-6">
            {notifications?.map((data) => (
              <div
                key={data.id}
                className="flex border-b border-solid border-gray-300 justify-start flex-col font-medium cursor-default mb-4 p-4"
              >
                <AllNotificationsCard
                  id={data.id}
                  platform="Bidclover"
                  date={formatDate(data.date)}
                  time={data.time}
                  title={data.type}
                  description={data.message}
                  updateNotificationHandler={updateNotificationHandler}
                  status={data.status}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </Layout>
  );
};

export default Notifications;
