import { create } from "zustand";
import axios from "axios";
import baseUrl from "@/utils/baseUrl";
import { devtools, persist } from "zustand/middleware";
import toast from "react-hot-toast";
import cookie from "js-cookie";

export const userStore = create(
  devtools(
    persist(
      (set, get) => ({
        userInfo: {},
        token: "",
        email: "",
        error: null,
        loading: false,

        reseter: () => {
          set({ loading: false });
        },

        login: (email, password, redirect) => {
          set({ loading: true });
          axios
            .post(`${baseUrl}/login`, {
              email: email,
              password: password,
              fcm_key: "jejrjrm",
            })
            .then((res) => {
              set({ loading: false });

              if (
                res.data.status === "success" ||
                res.data.status === "Success"
              ) {
                set({ userInfo: res.data.user_info });
                set({ token: res.data.security.token });
                set({ email: res.data.security.email });
                // console.log(res.data.security.email);
                cookie.set("user", res.data.security.token);

                toast.success("Welcome to Bidclover");
                redirect && redirect();
              } else {
                toast.error("Something went wrong.");
              }
            })
            .catch((err) => {
              toast.error("Invalid user credentials");
              set({ loading: false });
              set({ error: err });
            });
        },

        logout: (redirect) => {
          const { token, email } = get();

          axios
            .post(`${baseUrl}/logout`, {
              headers: {
                usertoken: token,
                useremail: email,
                "Content-Type": "application/json",
              },
            })
            .then((res) => {
              if (
                res.data.status === "success" ||
                res.data.status === "Success"
              ) {
                localStorage.removeItem("userStore");
                cookie.remove("user");
                set({ userInfo: {} });
                set({ token: "" });
                set({ email: "" });
                set({ error: null });
                set({ loading: false });

                toast.success("Logout success.");
                redirect && redirect();
              } else {
                toast.error("Log out failed");
              }
            })
            .catch((err) => {
              toast.error("Something went wrong!");
              console.log(err);
            });
        },

        register: (fullName, password, email, phoneNumber, role, redirect) => {
          set({ loading: true });
          axios
            .post(`${baseUrl}/register`, {
              fname: fullName,
              email: email,
              pnumber: phoneNumber,
              password: password,
              userRole: role,
              fcmKey: "jdhfjsjjs",
            })
            .then((res) => {
              set({ loading: false });
              if (
                res.data.status === "success" ||
                res.data.status === "Success"
              ) {
                toast.success("Registered successfully");
                redirect && redirect();
              } else {
                toast.error("Something went wrong.");
              }
            })
            .catch((err) => {
              toast.error("Registration failed!");
              set({ loading: false });
              set({ error: err });
            });
        },

        update: (
          fullName,
          address,
          phoneNumber,
          gender,
          country,
          state,
          dob,
          image,
          route
        ) => {
          set({ loading: true });

          function convertToBase64(file) {
            return new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => {
                resolve(reader.result.split(",")[1]);
              };
              reader.onerror = (error) => {
                reject(error);
              };
              reader.readAsDataURL(file);
            });
          }

          const { token, email } = get();
          convertToBase64(image)
            .then((base64Image) => {
              fetch(`${baseUrl}/update-user`, {
                method: "POST",
                headers: {
                  useremail: email,
                  usertoken: token,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  fullname: fullName,
                  phone_number: phoneNumber,
                  state: state,
                  country: country,
                  address: address,
                  gender: gender,
                  dob: dob,
                  profile_picture: base64Image,
                }),
              })
                .then((res) => res.json())
                .then((res) => {
                  set({ loading: false });
                  if (res.status === "success" || res.status === "Success") {
                    toast.success("Updated successfully");
                    route && route();
                  } else {
                    toast.error("Something went wrong.");
                  }
                })
                .catch((err) => {
                  toast.error("Update failed!");
                  console.log(err);
                  set({ loading: false });
                  set({ error: err });
                });
            })
            .catch((error) => {
              toast.error("Failed to convert image to base64.");
              set({ loading: false });
              console.error(error);
            });
        },
      }),
      { name: "userStore", skipHydration: true }
    )
  )
);
