import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { userStore } from "./userStore";
import baseUrl from "@/utils/baseUrl";
import axios from "axios";
import toast from "react-hot-toast";

export const useListingStore = create(
  devtools((set) => ({
    listings: [],
    error: null,
    loading: false,

    getListings: () => {
      set({ loading: true });

      const { token, email } = userStore.getState();
      axios
        .get(`${baseUrl}/get-bids`, {
          headers: {
            useremail: email,
            usertoken: token,
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          set({ loading: false });
          set({ listings: res.data.bids });
        })
        .catch((err) => {
          set({ loading: false });
          set({ error: err });
          toast.error("Failed to fetch bids.");
        });
    },
  }))
);
