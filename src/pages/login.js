import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { BsEyeFill, BsFillEyeSlashFill } from "react-icons/bs";
import toast from "react-hot-toast";
import ForgotPassword from "@/components/login/ForgotPassword";
import { userStore } from "@/zustand-store/userStore";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);

  const { reseter, login, loading } = userStore((state) => state);

  const openForgotModal = () => {
    setIsForgotModalOpen(true);
  };
  const closeForgotModal = () => {
    setIsForgotModalOpen(false);
  };

  const router = useRouter();

  useEffect(() => {
    reseter();
  }, [reseter]);

  const loginHandler = () => {
    if (!email || !password) {
      toast.error("Please fill in all fields!");
      return;
    }
    login(email, password, () => {
      router.push("/");
    });
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <ForgotPassword isOpen={isForgotModalOpen} onClose={closeForgotModal} />

      <div className="flex h-screen justify-center items-center bg-[#F8F8F8]">
        <div className="box-shadow rounded-lg py-5 px-8 w-11/12 md:w-1/2 bg-white">
          <div className="flex flex-col align-center">
            <div className="flex justify-center">
              <Image
                alt="niishcloud design"
                src="/images/bidclover-new-logo.svg"
                width={150}
                height={120}
              />
            </div>
          </div>
          <form className="mt-6">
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
            <button
              className={`w-full rounded-md font-semibold p-3 ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-sec-color hover:bg-opacity-80 "
              } text-black my-3`}
              type="button"
              onClick={loginHandler}
              disabled={loading}
            >
              {loading ? "Loading..." : "Login"}
            </button>
          </form>
          <p className="text-center text-xs mt-3">
            Forgot password? &nbsp;
            <span
              onClick={openForgotModal}
              className="text-md text-[#156A3A] font-semibold cursor-pointer"
            >
              Recover password
            </span>
          </p>
          {/* <p className="text-center text-xs mt-3">
            Don&#39;t have an account? &nbsp;
            <span
              className="text-md text-[#156A3A] font-semibold cursor-pointer"
              onClick={() => router.push("/register")}
            >
              Register 
            </span>
          </p> */}
        </div>
      </div>
    </>
  );
};

export default Login;
