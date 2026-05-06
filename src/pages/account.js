import React, { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import Image from "next/image";
import { userStore } from "@/zustand-store/userStore";
import toast from "react-hot-toast";
import { useRouter } from "next/router";

const Account = () => {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [image, setImage] = useState("");
  const [selected, setSelected] = useState(null);

  const { userInfo, update, loading } = userStore((state) => state);

  const router = useRouter();

  useEffect(() => {
    setFullName(userInfo.fullname);
    setAddress(userInfo.address);
    setPhoneNumber(userInfo.phone_number);
    setGender(userInfo.gender);
    setState(userInfo.state);
    setCountry(userInfo.country);
    setImage(userInfo.img);
    setSelected(userInfo.img);
  }, [userInfo]);

  const updateHandler = () => {
    if (
      !fullName ||
      !address ||
      !phoneNumber ||
      !gender ||
      !country ||
      !state ||
      !image
    ) {
      toast.error("All fields are required!");
      return;
    }

    update(
      fullName,
      address,
      phoneNumber,
      gender,
      country,
      state,
      dob,
      image,
      () => {
        router.push("/");
      }
    );
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    const allowedFormats = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!allowedFormats.includes(file.type)) {
      toast.error("Invalid image format.");
      return;
    }

    setImage(file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelected(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  return (
    <Layout page="Account">
      <div className="relative h-[95%] w-4/5 mx-auto mt-10 bg-white rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
        <div className="w-full h-full p-6 bg-white rounded-lg shadow-lg">
          {/* Profile Picture */}
          <div className="w-full h-[6.5rem] flex justify-center gap-8">
            <div className="w-28 h-full rounded-full">
              <Image
                className="rounded-lg object-cover w-full h-full"
                alt="Profile Pic"
                src={selected || "/images/dummy-profile-image.png"}
                width={80}
                height={120}
              />
            </div>
            <div className="relative my-auto">
              <input
                type="file"
                onChange={(e) => handleImageChange(e)}
                id="fileInput"
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
              />
              <label
                htmlFor="fileInput"
                className="inline-block px-4 py-2 bg-sec-color text-black rounded-lg cursor-pointer"
              >
                Choose a file
              </label>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="fullName" className="block text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 p-2 w-full border border-gray-300 rounded focus:ring focus:ring-indigo-200"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="phoneNumber" className="block text-gray-700">
              Phone Number
            </label>
            <input
              type="tel"
              id="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="mt-1 p-2 w-full border border-gray-300 rounded focus:ring focus:ring-indigo-200"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="state" className="block text-gray-700">
              State
            </label>
            <input
              type="text"
              id="state"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="mt-1 p-2 w-full border border-gray-300 rounded focus:ring focus:ring-indigo-200"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="country" className="block text-gray-700">
              Country
            </label>
            <input
              type="text"
              id="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="mt-1 p-2 w-full border border-gray-300 rounded focus:ring focus:ring-indigo-200"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="address" className="block text-gray-700">
              Address
            </label>
            <input
              type="text"
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 p-2 w-full border border-gray-300 rounded focus:ring focus:ring-indigo-200"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="gender" className="block text-gray-700">
              Gender
            </label>
            <select
              id="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="mt-1 p-2 w-full border border-gray-300 rounded focus:ring focus:ring-indigo-200"
            >
              <option>Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="dob" className="block text-gray-700">
              Date of Birth
            </label>
            <input
              type="date"
              id="dob"
              onChange={(e) => setDob(e.target.value)}
              value={dob}
              className="mt-1 p-2 w-full border border-gray-300 rounded focus:ring focus:ring-indigo-200"
            />
          </div>

          {/* Update Button */}
          <button
            className={`w-full rounded-md font-semibold p-3 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-pry-color hover:bg-opacity-80 "
            } text-white my-3`}
            type="button"
            onClick={updateHandler}
            disabled={loading}
          >
            {loading ? "Loading..." : "Update"}
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Account;
