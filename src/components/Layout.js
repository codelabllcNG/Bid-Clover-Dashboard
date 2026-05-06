import React from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { Toaster } from "react-hot-toast";

const Layout = ({ children, page, back }) => {
  return (
    <div className="flex flex-col w-full">
      <Sidebar />
      <div className="p-6 md:ml-64 min-h-screen">
        <Header page={page} back={back} />
        <main>{children}</main>
      </div>
      <Toaster />
    </div>
  );
};

export default Layout;
