import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { userStore } from "./userStore";
import baseUrl from "@/utils/baseUrl";
import toast from "react-hot-toast";
import { auctionStore } from "./auctionStore";

export const useDeliveryStore = create(
  devtools((set) => ({
    pickUpDays: {},
    loading: false,

    confirmPickup: (id) => {
      const { token, email } = userStore.getState();
      const { getWonItems } = auctionStore.getState();

      fetch(`${baseUrl}/confirm-pickup`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bid_id: id,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          getWonItems();
          toast.success("Item picked up.");
        })
        .catch((err) => {
          toast.error("Failed to confirm pick up!");
          console.log(err);
        });
    },

    appointmentSetup: (
      selectedDays,
      startTime,
      endTime,
      location,
      redirect
    ) => {
      set({ loading: true });
      const { token, email } = userStore.getState();
      console.log(location);

      fetch(`${baseUrl}/set-pickup-instruction`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pickup_days: `${selectedDays}`,
          pickup_start_time: startTime,
          pickup_end_time: endTime,
          pickup_location:
            location || "8425 Old Statesville Rd Charlotte, NC 28269",
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          set({ loading: false });
          toast.success("Appointment dates updated.");
          redirect && redirect();
        })
        .catch((err) => {
          set({ loading: false });
          toast.error("Failed to setup appointment days!");
          console.log(err);
        });
    },

    getAppointmentSetup: (redirect) => {
      const { token, email } = userStore.getState();

      fetch(`${baseUrl}/get-pickup-instruction`, {
        method: "GET",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
      })
        .then((res) => res.json())
        .then((res) => {
          set({ pickUpDays: res });
          redirect && redirect();
        })
        .catch((err) => {
          toast.error("Failed to fetch appointment days!");
          console.log(err);
        });
    },
  }))
);
