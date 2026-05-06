import baseUrl from "@/utils/baseUrl";
import axios from "axios";
import { useRouter } from "next/router";
import React, { useState } from "react";
import toast from "react-hot-toast";

const ForgotPassword = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [request, setRequest] = useState(true);
  const [otpStep, setOtpStep] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [resetStep, setResetStep] = useState(false);
  const router = useRouter();

  const requestOtp = () => {
    if (!email) {
      toast.error("Email is required");
      return;
    }

    setLoading(true);

    axios
      .post(`${baseUrl}/forget-password`, {
        email: email,
      })
      .then((res) => {
        setLoading(false);
        if (res.data.status === "success" || res.data.status === "Success") {
          toast.success("OTP sent");
          setOtpStep(true);
          setRequest(false);
        } else {
          toast.error("OTP sending failed!");
        }
      })
      .catch((err) => {
        toast.error("Something went wrong");
        setLoading(false);
        console.log(err);
      });
  };

  const confirmOtp = () => {
    if (!otp) {
      toast.error("An OTP is required");
      return;
    }

    setLoading(true);

    axios
      .post(`${baseUrl}/confirm-pin`, {
        email: email,
        pin: otp,
      })
      .then((res) => {
        setLoading(false);
        if (res.data.status === "success" || res.data.status === "Success") {
          toast.success("OTP confirmed!");
          setOtpStep(false);
          setResetStep(true);
        } else {
          toast.error("OTP failed!");
          toast.error(err.message);
        }
      })
      .catch((err) => {
        toast.error(err.message);
        setLoading(false);
        console.log(err);
      });
  };

  const resetPassword = () => {
    if (!password) {
      toast.error("A new password is required");
      return;
    }

    setLoading(true);

    axios
      .post(`${baseUrl}/reset-password`, {
        email: email,
        password: password,
      })
      .then((res) => {
        setLoading(false);
        if (res.data.status === "success" || res.data.status === "Success") {
          toast.success("Password has been reset!");
          setResetStep(false);
          onClose();
        } else {
          toast.error("OTP failed!");
        }
      })
      .catch((err) => {
        setLoading(false);
        console.log(err);
      });
  };

  const cancelHandler = () => {
    setRequest(true);
    setResetStep(false);
    setOtpStep(false);
    setOtp("");
    setEmail("");
    onClose();
  };
  return (
    <>
      <div
        className={`custom-scrollbar overflow-y-auto fixed inset-0 z-50 flex items-center justify-center ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div className="fixed inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 w-[35rem] bg-white p-4 rounded-lg shadow-lg overflow-y-auto custom-scrollbar">
          {/* OTP REQUEST */}
          {request ? (
            <section className="mx-2">
              <h2 className="text-xl font-semibold my-4">Recover Password</h2>
              <form>
                <div className="mb-6">
                  <label
                    htmlFor="email"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Enter Email
                  </label>

                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                    placeholder="Enter email"
                  />
                </div>

                <button
                  className={`w-full rounded-md font-semibold p-3 ${
                    loading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-sec-color hover:bg-opacity-80 "
                  } text-black my-3`}
                  type="button"
                  onClick={requestOtp}
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Request"}
                </button>
                <button
                  className={`w-full rounded-md font-semibold p-3 bg-red-600 text-white my-3`}
                  type="button"
                  onClick={cancelHandler}
                >
                  Cancel
                </button>
              </form>
            </section>
          ) : null}

          {/* OTP CONFIRM */}
          {otpStep ? (
            <section className="mx-2">
              <h2 className="text-xl font-semibold my-4">Otp Confirmation</h2>
              <form>
                <div className="mb-6">
                  <label
                    htmlFor="otp"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Enter Otp
                  </label>

                  <input
                    type="otp"
                    id="otp"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                    placeholder="Enter otp"
                  />
                </div>

                <button
                  className={`w-full rounded-md font-semibold p-3 ${
                    loading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-sec-color hover:bg-opacity-80"
                  } text-black my-3`}
                  type="button"
                  onClick={confirmOtp}
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Request"}
                </button>
                <button
                  className={`w-full rounded-md font-semibold p-3 bg-red-600 text-white my-3`}
                  type="button"
                  onClick={cancelHandler}
                >
                  Cancel
                </button>
              </form>
            </section>
          ) : null}

          {/* RESET PASSWORD */}
          {resetStep ? (
            <section className="mx-2">
              <h2 className="text-xl font-semibold my-4">Reset Password</h2>
              <form>
                <div className="mb-6">
                  <label
                    htmlFor="password"
                    className="block mb-1 text-md font-normal text-gray-90"
                  >
                    Enter New Password
                  </label>

                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="rounded-none rounded-r-lg border text-gray-900 outline-none block flex-1 min-w-0 w-full text-sm border-gray-300 p-2.5"
                    placeholder="Enter new password"
                  />
                </div>

                <button
                  className={`w-full rounded-md font-semibold p-3 ${
                    loading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-sec-color hover:bg-opacity-80 "
                  } text-black my-3`}
                  type="button"
                  onClick={resetPassword}
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Reset"}
                </button>
                <button
                  className={`w-full rounded-md font-semibold p-3 bg-red-600 text-white my-3`}
                  type="button"
                  onClick={cancelHandler}
                >
                  Cancel
                </button>
              </form>
            </section>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
