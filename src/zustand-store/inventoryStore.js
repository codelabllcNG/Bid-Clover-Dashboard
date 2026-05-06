import baseUrl from "@/utils/baseUrl";
import axios from "axios";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { userStore } from "./userStore";
import toast from "react-hot-toast";

export const useInventoryStore = create(
  devtools((set, get) => ({
    inventories: [],
    products: [],
    orders: [],
    inventoryInfo: {},
    error: null,
    loading: false,
    inventoryInfoLoading: false,
    getLoading: false,
    duplicateLoading: false,
    receiptLoading: false,

    getInventories: async () => {
      set({ getLoading: true });

      try {
        const { token, email } = userStore.getState();

        if (token && email) {
          const res = await axios.get(`${baseUrl}/get-inventory`, {
            headers: {
              useremail: email,
              usertoken: token,
              "Content-Type": "application/json",
            },
          });
          set({ getLoading: false });
          set({ inventories: res.data.inventories });
        } else {
          set({ getLoading: false });
          console.log(res);
          // toast.error("Failed to fetch inventories!");
        }
      } catch (err) {
        set({ getLoading: false });
        set({ error: err });
        console.log(err);
        // toast.error("Failed to fetch inventories!");
      }
    },

    getProducts: async () => {
      set({ getLoading: true });
      try {
        const { token, email } = userStore.getState();

        if (token && email) {
          const res = await axios.get(`${baseUrl}/products?from=dashboard`, {
            headers: {
              useremail: email,
              usertoken: token,
              "Content-Type": "application/json",
            },
          });
          set({ getLoading: false });
          set({ products: res.data.product });
        } else {
          set({ getLoading: false });
          toast.error("Failed to fetch products!");
        }
      } catch (err) {
        set({ getLoading: false });
        set({ error: err });
        toast.error("Failed to fetch products.");
      }
    },

    getOrders: async () => {
      set({ getLoading: true });

      try {
        const { token, email } = userStore.getState();

        if (token && email) {
          const res = await axios.get(`${baseUrl}/get-orders?from=dashboard`, {
            headers: {
              useremail: email,
              usertoken: token,
              "Content-Type": "application/json",
            },
          });
          set({ getLoading: false });
          set({ orders: res.data.orders });
        } else {
          set({ getLoading: false });
          toast.error("Failed to fetch orders!");
        }
      } catch (err) {
        set({ getLoading: false });
        set({ error: err });
        toast.error("Failed to fetch orders.");
      }
    },

    goLive: (
      name,
      currentPrice,
      bidPrice,
      endDate,
      startDate,
      endTime,
      startTime,
      description,
      msrp,
      images,
      id,
      auctionLot,
      categoryIds,
      reset
    ) => {
      const { token, email } = userStore.getState();
      set({ loading: true });

      function formatDate(dateString) {
        const [year, month, day] = dateString.split("-");
        return `${day}/${month}/${year}`;
      }

      fetch(`${baseUrl}/create-bid`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: name,
          current_price: currentPrice,
          bid_price: bidPrice,
          end_date: formatDate(endDate),
          end_time: `${endTime}:00`,
          start_date: formatDate(startDate),
          start_time: `${startTime}:00`,
          description: description,
          msrp: msrp,
          auction_lot: auctionLot,
          inventory_id: id,
          images: images,
          category_ids: categoryIds,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          set({ loading: false });
          if (res.status === "success" || res.status === "Success") {
            toast.success("Uploaded successfully");
            reset && reset();
          } else {
            toast.error("Something went wrong.");
          }
        })
        .catch((err) => {
          toast.error("Going live failed!");
          console.log(err);
          set({ loading: false });
          set({ error: err });
        });
    },

    productGoLive: ({ price, msrp, quantity, id, categoryIds, reset }) => {
      const { token, email } = userStore.getState();
      const { getInventories, inventories } = get();
      const copiedInventories = [...inventories];
      const productToPushLive = copiedInventories.find(
        (prod) => prod.inventory_id == id
      );

      set({ loading: true });
      reset && reset();
      fetch(`${baseUrl}/upload-single`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_price: price,
          msrp: msrp,
          qty: quantity,
          inventory_id: id,
          category: categoryIds,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          if (res.status === "success" || res.status === "Success") {
            getInventories();
            productToPushLive.inventory_status = "live";
            productToPushLive.inventory_qty = quantity;
            set({ inventories: copiedInventories });
            reset && reset();
          } else {
            toast.error(res.message);
            getInventories();
          }
          set({ loading: false });
        })
        .catch((err) => {
          getInventories();
          toast.error("Going live failed!");
          console.log(err);
          // set({ loading: false });
          set({ error: err });
        });
    },

    addInventory: ({
      name,
      description,
      images,
      section,
      date,
      time,
      brand,
      amazonLink,
      reset,
      quantity,
      loadNumber,
    }) => {
      const { getInventories, getProducts } = get();
      const { token, email } = userStore.getState();

      const getBase64Array = async (files) => {
        const base64Array = await Promise.all(
          files.map((file) => {
            return new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result);
              reader.onerror = (error) => reject(error);
              reader.readAsDataURL(file);
            });
          })
        );
        return base64Array;
      };

      getBase64Array(images)
        .then((base64Array) => {
          set({ loading: true });
          // console.log({
          //   title: name,
          //   description: description,
          //   scan_id: "1234567890",
          //   brand: brand,
          //   arrival_time: time,
          //   arrival_date: date,
          //   images: base64Array,
          //   warehouse_section: section,
          //   amazon_link: amazonLink,
          //   qty: quantity,
          //   load_number: loadNumber,
          // });
          // return
          axios
            .post(
              `${baseUrl}/add-inventory`,
              {
                title: name,
                description: description,
                scan_id: "1234567890",
                brand: brand,
                arrival_time: time,
                arrival_date: date,
                images: base64Array,
                warehouse_section: section,
                amazon_link: amazonLink,
                qty: quantity,
                load_number: loadNumber,
              },
              {
                headers: {
                  usertoken: token,
                  useremail: email,
                  "Content-Type": "application/json",
                },
              }
            )
            .then((res) => {
              set({ loading: false });
              toast.success("Inventory created.");
              reset && reset();
              getInventories();
            })
            .catch((err) => {
              toast.error("Upload failed!");
              set({ loading: false });
              set({ error: err });
            });
        })
        .catch((error) => {
          toast.error("Error processing files:", error);
        });
    },

    editInventory: ({
      id,
      name,
      description,
      images,
      deleted_urls,
      section,
      date,
      time,
      brand,
      reset,
      quantity,
      loadNumber,
    }) => {
      const { getInventories } = get();
      const { token, email } = userStore.getState();

      const getBase64Array = async (files) => {
        const base64Array = await Promise.all(
          files.map((file) => {
            return new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result);
              reader.onerror = (error) => reject(error);
              reader.readAsDataURL(file);
            });
          })
        );
        return base64Array;
      };

      getBase64Array(images)
        .then((base64Array) => {
          set({ loading: true });
          //  console.log({
          //    id: id,
          //    title: name,
          //    description: description,
          //    scan_id: "1234567890",
          //    brand: brand,
          //    arrival_time: time,
          //    arrival_date: date,
          //    images: base64Array,
          //    deleted_urls: deleted_urls,
          //    warehouse_section: section,
          //    qty: quantity,
          //    load_number: loadNumber,
          //  });
          //  return;
          axios
            .post(
              `${baseUrl}/update-inventory`,
              {
                id: id,
                title: name,
                description: description,
                scan_id: "1234567890",
                brand: brand,
                arrival_time: time,
                arrival_date: date,
                images: base64Array,
                deleted_urls: deleted_urls,
                warehouse_section: section,
                qty: quantity,
                load_number: loadNumber,
              },
              {
                headers: {
                  usertoken: token,
                  useremail: email,
                  "Content-Type": "application/json",
                },
              }
            )
            .then((res) => {
              set({ loading: false });
              console.log(res);
              toast.success("Inventory updated.");
              reset && reset();
              getInventories();
            })
            .catch((err) => {
              toast.error("Editing failed!");
              set({ loading: false });
              set({ error: err });
            });
        })
        .catch((error) => {
          console.error("Error processing files:", error);
        });
    },

    updateProduct: ({
      id,
      name,
      description,
      images,
      deleted_urls,
      price,
      quantity,
      status,
      reset,
      catIDs,
    }) => {
      const { getProducts } = get();
      const { token, email } = userStore.getState();

      const getBase64Array = async (files) => {
        const base64Array = await Promise.all(
          files.map((file) => {
            return new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result);
              reader.onerror = (error) => reject(error);
              reader.readAsDataURL(file);
            });
          })
        );
        return base64Array;
      };

      getBase64Array(images)
        .then((base64Array) => {
          // console.log({
          //   ID: id,
          //   name: name,
          //   description: description,
          //   price: price,
          //   qty: quantity,
          //   stock_status: status,
          //   images: images.length > 0 ? base64Array : [],
          //   deleted_urls: deleted_urls,
          // });
          // return;

          set({ loading: true });
          axios
            .post(
              `${baseUrl}/update-product`,
              {
                ID: id,
                name: name,
                description: description,
                price: price,
                qty: quantity,
                stock_status: status,
                images: base64Array,
                deleted_urls: deleted_urls || [],
                category: catIDs,
                // scan_id: "1234567890",
                // arrival_time: time,
                // arrival_date: date,
                // warehouse_section: section,
              },
              {
                headers: {
                  usertoken: token,
                  useremail: email,
                  "Content-Type": "application/json",
                },
              }
            )
            .then((res) => {
              set({ loading: false });
              toast.success("Product updated.");
              reset && reset();
              getProducts();
            })
            .catch((err) => {
              toast.error("Updating product failed!");
              set({ loading: false });
              set({ error: err });
            });
        })
        .catch((error) => {
          console.error("Error processing files:", error);
        });
    },

    duplicateInventory: async (id, images, quantity, reset) => {
      set({ duplicateLoading: true });

      const { getInventories } = get();

      try {
        const { token, email } = userStore.getState();

        const res = await axios.post(
          `${baseUrl}/duplicate-inventory`,
          {
            id: id,
            images: images,
            qty: quantity,
          },
          {
            headers: {
              usertoken: token,
              useremail: email,
              "Content-Type": "application/json",
            },
          }
        );

        set({ duplicateLoading: false });

        toast.success("Inventory duplicated.");
        reset && reset();
        getInventories();
      } catch (err) {
        set({ duplicateLoading: false });

        toast.error("Failed to duplicate.");
        set({ error: err });
      }
    },

    deleteInventory: async (id) => {
      const { getInventories } = get();

      try {
        const { token, email } = userStore.getState();

        const res = await axios.delete(`${baseUrl}/delete-inventory`, {
          data: { id: id },
          headers: {
            usertoken: token,
            useremail: email,
            "Content-Type": "application/json",
          },
        });
        toast.success("Inventory deleted.");
        getInventories();
      } catch (err) {
        toast.error("Failed to delete.");
        set({ error: err });
      }
    },

    deleteProduct: async (id) => {
      const { getProducts, products } = get();
      const copiedProducts = [...products];
      const filteredProducts = copiedProducts.filter((prod) => prod.id !== id);
      set({ products: filteredProducts });
      toast.success("Product deleted.");
      try {
        const { token, email } = userStore.getState();

        const res = await axios.delete(`${baseUrl}/delete-product`, {
          data: { ID: id },
          headers: {
            usertoken: token,
            useremail: email,
            "Content-Type": "application/json",
          },
        });

        getProducts();
      } catch (err) {
        getProducts();
        toast.error("Something went wrong!");
        set({ error: err });
      }
    },

    retire: async (id) => {
      const { token, email } = userStore.getState();
      const { getProducts, products } = get();
      const copiedProducts = [...products];
      const productToRetire = copiedProducts.find((prod) => prod.id == id);
      productToRetire.status = "retired";
      set({ products: copiedProducts });
      toast.success("Product retired.");

      fetch(`${baseUrl}/retire-product`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ID: id,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          set({ loading: false });
          if (res.status === "success" || res.status === "Success") {
            getProducts();
          } else {
            toast.error(res.message);
            getProducts();
          }
        })
        .catch((err) => {
          getProducts();
          toast.error("Unable to retire product!");
          set({ error: err });
        });
    },

    unretire: async (id) => {
      const { token, email } = userStore.getState();
      const { getProducts, products } = get();
      const copiedProducts = [...products];
      const productToRetire = copiedProducts.find((prod) => prod.id == id);
      productToRetire.status = "publish";
      set({ products: copiedProducts });
      toast.success("Product returned to live.");

      fetch(`${baseUrl}/unretire-product`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ID: id,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          set({ loading: false });
          if (res.status === "success" || res.status === "Success") {
            getProducts();
          } else {
            toast.error(res.message);
            getProducts();
          }
        })
        .catch((err) => {
          getProducts();
          toast.error("Unable to retire product!");
          set({ error: err });
        });
    },

    getInventoryInfo: () => {
      const { token, email } = userStore.getState();

      fetch(`${baseUrl}/get-inventory-info`, {
        method: "GET",
        headers: {
          usertoken: token,
          useremail: email,
          "Content-Type": "application/json",
        },
      })
        .then((res) => res.json())
        .then((res) => {
          set({
            inventoryInfo: {
              platform: res.platform,
              paymentMethod: res.payment_method,
            },
          });
        })
        .catch((err) => {
          toast.error("Failed to fetch info.");
          console.error(err);
        });
    },

    moveToSold: ({
      id,
      platform,
      paymentMethod,
      amountSold,
      onClose,
      customerEmail,
      customerName,
      quantitySold,
      reset,
    }) => {
      const { token, email } = userStore.getState();
      const { getInventories, inventories } = get();
      const copiedInventories = [...inventories];
      const productToMove = copiedInventories.find(
        (prod) => prod.inventory_id == id
      );
      // console.log("res")
      // return
      set({ inventoryInfoLoading: true });
      // console.log({
      //   id: id,
      //   platform: platform,
      //   amount_sold_for: amountSold,
      //   payment_method: paymentMethod,
      //   quantity: quantitySold,
      //   cust_email: customerEmail,
      //   cust_name: customerName,
      // });
      // return
      fetch(`${baseUrl}/sold-inventory`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: id,
          platform: platform,
          amount_sold_for: amountSold,
          payment_method: paymentMethod,
          quantity: quantitySold,
          cust_email: customerEmail,
          cust_name: customerName,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          set({ inventoryInfoLoading: false });

          if (res.status === "success" || res.status === "Success") {
            // console.log("res");

           
            productToMove.inventory_qty =
              +productToMove.inventory_qty - quantitySold;
            productToMove.inventory_qty === 0 ?  productToMove.inventory_sale_status = "available" : null
            console.log(+productToMove.inventory_qty - quantitySold);
            set({ inventories: copiedInventories });
            onClose();
            reset();
            getInventories();
            toast.success("Item moved to sold.");
          } else {
            console.log(res);
            getInventories();
            toast.error(res.message);
          }
        })
        .catch((err) => {
          getInventories();
          set({ inventoryInfoLoading: false });
          toast.error("Something went wrong!");
          console.log(err);
        });
    },

    moveProductToSold: ({
      id,
      platform,
      customerName,
      customerEmail,
      quantitySold,
      paymentMethod,
      amountSold,
      onClose,
      reset,
    }) => {
      const { token, email } = userStore.getState();
      const { getProducts } = get();
      // console.log("res")
      // return
      set({ inventoryInfoLoading: true });
      // console.log({
      //   id: id,
      //   platform: platform,
      //   amount_sold_for: amountSold,
      //   payment_method: paymentMethod,
      // })
      // return
      fetch(`${baseUrl}/move-to-sold`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ID: id,
          platform: platform,
          amount: amountSold,
          cust_name: customerName,
          cust_email: customerEmail,
          quantity: quantitySold,
          payment_method: paymentMethod,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          set({ inventoryInfoLoading: false });

          // console.log(res);
          // return

          if (res.status === "success" || res.status === "Success") {
            // console.log("res");
            onClose();
            reset();
            getProducts();
            toast.success("Product moved to sold.");
          } else {
            console.log(res);
            getProducts();
            toast.error(res.message);
          }
        })
        .catch((err) => {
          getProducts();
          set({ inventoryInfoLoading: false });
          toast.error("Something went wrong!");
          console.log(err);
        });
    },

    generateReceipt: (
      itemDetails,
      name,
      mail,
      phone,
      dueDate,
      paymentTerms,
      balDue,
      amountPaid,
      tax,
      onClose
    ) => {
      const { token, email } = userStore.getState();
      set({ receiptLoading: true });

      fetch(`${baseUrl}/generate-receipt`, {
        method: "POST",
        headers: {
          useremail: email,
          usertoken: token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          item_details: itemDetails,
          user_id: 0,
          name: name,
          email: mail,
          phone: phone,
          due_date: dueDate,
          payment_terms: paymentTerms,
          bal_due: balDue,
          amount_paid: amountPaid,
          tax: tax,
        }),
      })
        .then((res) => res.json())
        .then((res) => {
          set({ receiptLoading: false });

          if (res.status === "success" || res.status === "Success") {
            onClose();
            toast.success("Receipt generated successfully.");
            window.open(res.receipt_url, "_blank", "noopener");
          } else {
            toast.error("Failed to generate receipt!");
          }
        })
        .catch((err) => {
          set({ receiptLoading: false });
          toast.error("Failed to generate receipt!");
          console.log(err);
        });
    },
  }))
);
