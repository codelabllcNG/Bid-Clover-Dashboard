import "@/styles/globals.css";
import { PagesProgressBar as ProgressBar } from "next-nprogress-bar";
import { Toaster } from "react-hot-toast";
import { userStore } from "@/zustand-store/userStore";
import { useEffect } from "react";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    userStore.persist.rehydrate();
  }, []);

  return (
    <>
      <div className="font-sans">
        <Component {...pageProps} />
        <ProgressBar
          height="4px"
          color="#487354"
          options={{ showSpinner: false }}
          shallowRouting
        />
        <Toaster />
      </div>
    </>
  );
}
