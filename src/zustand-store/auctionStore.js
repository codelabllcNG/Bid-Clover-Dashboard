import baseUrl from "@/utils/baseUrl";
import axios from "axios";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { userStore } from "./userStore";
import toast from "react-hot-toast";

export const auctionStore = create(
  devtools((set, get) => ({
    auctions: [],
    auctionBids: [],
    wonItems: [],
    singleAuctionBids: [],
    trendingBids: [],
    error: null,
    getLoading: false,
    loading: false,
    auctionBidsLoading: false,

    getAuctionBids: () => {
      const { token, email } = userStore.getState();
      set({ auctionBidsLoading: true });

      fetch(`${baseUrl}/get-bids`, {
        method: "GET",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
      })
        .then((res) => res.json())
        .then((res) => {
          set({ auctionBidsLoading: false });
          set({ auctionBids: res.bids });
        })
        .catch((err) => {
          set({ auctionBidsLoading: false });
          set({ error: err });
          toast.error("Failed to fetch bids.");
        });
    },

    getWonItems: () => {
      const { token, email } = userStore.getState();
      set({ auctionBidsLoading: true });

      fetch(`${baseUrl}/get-won-bids`, {
        method: "GET",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
      })
        .then((res) => res.json())
        .then((res) => {
          set({ auctionBidsLoading: false });
          set({ wonItems: res.bids });
        })
        .catch((err) => {
          set({ auctionBidsLoading: false });
          set({ error: err });
          toast.error("Failed to fetch won bids.");
        });
    },

    getSingleAuctionBids: (lot) => {
      const { token, email } = userStore.getState();
      set({ auctionBidsLoading: true });

      fetch(`${baseUrl}/get-bids?lot=${lot}`, {
        method: "GET",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
      })
        .then((res) => res.json())
        .then((res) => {
          set({ auctionBidsLoading: false });
          set({ singleAuctionBids: res.bids });
        })
        .catch((err) => {
          set({ auctionBidsLoading: false });
          set({ error: err });
          toast.error("Failed to fetch auction bids.");
        });
    },

    getAuctions: () => {
      const { token, email } = userStore.getState();
      set({ getLoading: true });
      axios
        .get(`${baseUrl}/get-auction`, {
          headers: {
            useremail: email,
            usertoken: token,
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          set({ getLoading: false });
          set({ auctions: res.data.auctions });
        })
        .catch((err) => {
          set({ getLoading: false });
          set({ error: err });
          toast.error("Failed to fetch auctions.");
        });
    },

    getProducts: () => {
      const { token, email } = userStore.getState();
      set({ getLoading: true });
      axios
        .get(`${baseUrl}/products?from=dashboard`, {
          headers: {
            useremail: email,
            usertoken: token,
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          set({ getLoading: false });
          set({ products: res.data.product });
        })
        .catch((err) => {
          set({ getLoading: false });
          set({ error: err });
          toast.error("Failed to fetch products.");
        });
    },

    addAuction: async (
      name,
      description,
      startDate,
      startTime,
      endDate,
      endTime,
      maxBids,
      excelFile,
      reset
    ) => {
      const { token, email } = userStore.getState();
      const { getAuctions } = get();
      set({ loading: true });

      const excelToBase64 = (file) => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            const base64String = reader.result.split(",")[1];
            resolve(base64String);
          };

          reader.onerror = reject;

          reader.readAsDataURL(file);
        });
      };

      try {
        const resAuction = await fetch(`${baseUrl}/add-auction`, {
          method: "POST",
          headers: {
            useremail: email,
            usertoken: token,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            auction_title: name,
            auction_description: description,
            auction_start_date: startDate,
            auction_start_time: startTime,
            auction_end_date: endDate,
            auction_end_time: endTime,
            max_bids: maxBids,
          }),
        });

        const auctionResult = await resAuction.json();

        const base64String = await excelToBase64(excelFile);

        let resCreateBid;
        if (base64String) {
          resCreateBid = await fetch(`${baseUrl}/create-bid`, {
            method: "POST",
            headers: {
              useremail: email,
              usertoken: token,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              auction_lot: name,
              document: `data:@file/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,${base64String}`,
            }),
          });
        }

        const createBidResult = await resCreateBid.json();

        if (
          createBidResult.status === "success" ||
          createBidResult.status === "Success"
        ) {
          set({ loading: false });
          toast.success("Auction created.");
          reset && reset();
          getAuctions();
        } else {
          set({ loading: false });
          toast.error("Error creating bid:", createBidResult.message);
        }
      } catch (error) {
        set({ loading: false });
        toast.error("Error:", error.message || "Failed to create auction!");
        console.error(error);
      }
    },

    uploadProducts: async (
      name,
      description,
      startDate,
      startTime,
      endDate,
      endTime,
      maxBids,
      excelFile,
      reset
    ) => {
      const { token, email } = userStore.getState();
      const { getProducts } = get();
      set({ loading: true });
     
      const excelToBase64 = (file) => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            const base64String = reader.result.split(",")[1];
            resolve(base64String);
          };

          reader.onerror = reject;

          reader.readAsDataURL(file);
        });
      };

    

      try {
            const base64String = await excelToBase64(excelFile);

        let resCreateBid;
        if (base64String) {
          resCreateBid = await fetch(`${baseUrl}/upload-products`, {
            method: "POST",
            headers: {
              useremail: email,
              usertoken: token,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
            
              document: `data:@file/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,${base64String}`,
            }),
          });
        }

        

        const createBidResult = await resCreateBid.json();
        // console.log(createBidResult)

        if (
          createBidResult.status === "success" ||
          createBidResult.status === "Success"
        ) {
          set({ loading: false });
          getProducts();
          toast.success("Products uploaded successfully");
          reset && reset();
        
        } else {
          set({ loading: false });
          toast.error(createBidResult.message);
          return
        }
      } catch (error) {
        set({ loading: false });
        toast.error( error.message || "Failed to upload products!");
        console.error(error);
      }
    },

    editAuctionBid: (
      id,
      startDate,
      startTime,
      endDate,
      endTime,
      buyNow,
      reset
    ) => {
      const { token, email } = userStore.getState();
      const { getAuctionBids } = get();
      set({ loading: true });

      function formatDate(dateString) {
        const [year, month, day] = dateString.split("-");
        return `${day}/${month}/${year}`;
      }

      fetch(`${baseUrl}/edit-bid`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bid_id: id,
          end_date: formatDate(endDate),
          end_time: endTime.endsWith("00") ? endTime : `${endTime}:00`,
          start_date: formatDate(startDate),
          start_time: startTime.endsWith("00") ? startTime : `${startTime}:00`,
          buy_now: buyNow,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          set({ loading: false });
          toast.success("Bid edited.");
          reset && reset();
          getAuctionBids();
        })
        .catch((err) => {
          toast.error("Editing failed!");
          set({ loading: false });
          set({ error: err });
        });
    },

    getTrendingBids: () => {
      const { token, email } = userStore.getState();
      axios
        .get(`${baseUrl}/trending-bids`, {
          headers: {
            useremail: email,
            usertoken: token,
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          set({ trendingBids: res.data });
        })
        .catch((err) => {
          set({ error: err });
          toast.error("Failed to fetch bids.");
        });
    },

    pushNotification: (id, title, message, reset) => {
      const { token, email } = userStore.getState();
      set({ loading: true });

      fetch(`${baseUrl}/closing-bid-notification`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bid_id: id,
          title: title,
          message: message,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          set({ loading: false });
          toast.success("Push notification sent.");
          reset && reset();
        })
        .catch((err) => {
          set({ loading: false });
          toast.error("Sending notification failed!");
          console.log(err);
        });
    },
  }))
);
