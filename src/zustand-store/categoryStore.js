import baseUrl from "@/utils/baseUrl";
import axios from "axios";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { userStore } from "./userStore";
import toast from "react-hot-toast";

export const categoryStore = create(
  devtools((set, get) => ({
    categories: [],
    getLoading: false,
    loading: false,
    error: null,

    getCategories: () => {
      set({ getLoading: true });
      const { token, email } = userStore.getState();
      axios
        .get(`${baseUrl}/get-category`, {
          headers: {
            useremail: email,
            usertoken: token,
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          set({ getLoading: false });
          set({ categories: res.data });
        })
        .catch((err) => {
          set({ getLoading: false });
          set({ error: err });
                            toast.error("Failed to fetch categories.");

        });
    },

    addCategory: (name, description, category, image, reset) => {
      const { getCategories } = get();
      const { token, email } = userStore.getState();

      const allowedFormats = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];

      if (!allowedFormats.includes(image.type)) {
        toast.error("Invalid image format. Please upload a valid image.");
        return;
      }

      const reader = new FileReader();
      reader.readAsDataURL(image);

      reader.onload = () => {
        const base64textString = reader.result;

        if (base64textString) {
          set({ loading: true });

          axios
            .post(
              `${baseUrl}/add-category`,
              {
                cat_name: name,
                cat_description: description,
                cat_parent: category || 0,
                cat_image: base64textString,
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
              toast.success("Category created.");
              reset && reset();
              getCategories();
            })
            .catch((err) => {
              toast.error("Upload failed!");
              set({ loading: false });
              set({ error: err });
            });
        }
      };

      reader.onerror = (error) => {
        console.log("Error: ", error);
      };
    },

    deleteCategory: async (id) => {
      const { getCategories } = get();
      try {
        const { token, email } = userStore.getState();

        const res = await axios.delete(`${baseUrl}/delete-category`, {
          data: { cat_id: id },
          headers: {
            usertoken: token,
            useremail: email,
            "Content-Type": "application/json",
          },
        });
        toast.success("Category deleted.");
        getCategories();
      } catch (err) {
        toast.error("Failed to delete.");
        set({ error: err });
      }
    },
  }))
);
