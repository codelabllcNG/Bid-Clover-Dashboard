import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";
import { BsEyeFill, BsFillEyeSlashFill } from "react-icons/bs";
import toast from "react-hot-toast";
import { userStore } from "@/zustand-store/userStore";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [role, setRole] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { loading, register } = userStore((state) => state);

  const router = useRouter();

  const registerHandler = () => {
    if (!fullName || !password || !email || !phoneNumber || !role) {
      toast.error("All fields are required!");
      return;
    }

    register(fullName, password, email, phoneNumber, role, () => {
      router.push("/login");
    });
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  return (
    <div className="flex h-screen justify-center items-center bg-[#F8F8F8]">
      <div className="box-shadow rounded-lg py-5 px-8 w-11/12 md:w-1/2 bg-white">
        <div className="flex flex-col align-center">
          <h5 className="text-center mt-4 text-md font-semibold text-[#242424]">
            Bidclover
          </h5>
        </div>
        <form className="mt-6">
          <div className="mb-5">
            <label
              className="block mb-1 text-sm font-semibold text-[#333232]"
              htmlFor="fullName"
            >
              Full Name
            </label>
            <input
              className="focus:ring-0 rounded-md border-gray-400 w-full mt-1 text-sm focus:border-pry-color"
              type="text"
              id="fullName"
              value={fullName}
              name="fullName"
              placeholder="Full Name"
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
          <div className="mb-5">
            <label
              className="block mb-1 text-sm font-semibold text-[#333232]"
              htmlFor="email"
            >
              Your Email
            </label>
            <input
              className="focus:ring-0 rounded-md border-gray-400 w-full mt-1 text-sm focus:border-pry-color"
              type="text"
              id="email"
              value={email}
              name="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-5">
            <label
              className="block mb-1 text-sm font-semibold text-[#333232]"
              htmlFor="phoneNumber"
            >
              Phone Number
            </label>
            <input
              className="focus:ring-0 rounded-md border-gray-400 w-full mt-1 text-sm focus:border-pry-color"
              type="text"
              id="phoneNumber"
              value={phoneNumber}
              name="phoneNumber"
              placeholder="Phone Number"
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
          </div>
          <div className="relative mb-4">
            <label
              className="block mb-1 text-sm font-semibold text-[#242424]"
              htmlFor="email"
            >
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              className="focus:ring-0 rounded-md border-gray-400 w-full mt-1 text-sm focus:border-pry-color"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="absolute right-3 top-12 transform -translate-y-1/2 focus:outline-none"
              onClick={toggleShowPassword}
            >
              {!showPassword ? (
                <BsEyeFill className="h-4 w-4 text-gray-500" />
              ) : (
                <BsFillEyeSlashFill className="h-4 w-4 text-gray-500" />
              )}
            </button>
          </div>

          <div className="w-full mb-6">
            <label
              className="block mb-1 text-sm font-semibold text-[#333232]"
              htmlFor="role"
            >
              Role
            </label>
            <select
              id="role"
              name="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border border-gray-300 text-gray-900 text-sm rounded-lg 
                    outline-none focus:ring-blue-500 focus:border-blue-500 block w-full h-11 px-2.5"
            >
              <option>Select role</option>
              <option value="vendor">Vendor</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>

          <button
            className={`w-full rounded-md font-semibold p-3 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-sec-color hover:bg-opacity-80 "
            } text-black my-3`}
            type="button"
            onClick={registerHandler}
            disabled={loading}
          >
            {loading ? "Loading..." : "Register"}
          </button>
        </form>

        <p className="text-center text-xs mt-3">
          Already have an account? &nbsp;
          <span
            className="text-md text-[#156A3A] font-semibold cursor-pointer"
            onClick={() => router.push("/login")}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
