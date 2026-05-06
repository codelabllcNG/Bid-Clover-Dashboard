import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { userStore } from "./userStore";
import baseUrl from "@/utils/baseUrl";
import toast from "react-hot-toast";

export const useGlobalStore = create(
  devtools((set, get) => ({
    isMenuOpen: false,
    notifications: [],
    loading: false,

    toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),

    getNotification: () => {
      const { token, email } = userStore.getState();
      set({ loading: true });
// console.log(token, email)
      fetch(`${baseUrl}/get-notifications`, {
        method: "GET",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
      })
        .then((res) => res.json())
        .then((res) => {
          set({ loading: false });
          if (res.status === "success") {
            set({ notifications: res.notifications });
          } else {
            console.log(res);
          }
        })
        .catch((err) => {
          set({ loading: false });
          toast.error("Failed to fetch notifications!");
          // console.log(err);
        });
    },

    updateNotification: (id) => {
      const { token, email } = userStore.getState();
      const { getNotification } = get();
      // set({ loading: true });

      fetch(`${baseUrl}/update-notification`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          notification_id: id,
          status: "read",
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          // set({ loading: false });
          console.log(res);
          getNotification();
          toast.success("Notification updated!");
        })
        .catch((err) => {
          // set({ loading: false });
          toast.error("Failed to update notification!");
          console.log(err);
        });
    },
  }))
);
