import Image from "next/image";
import React from "react";
import SidebarItem from "./SidebarItem";
import { IoMdExit } from "react-icons/io";
import { BsLightningCharge } from "react-icons/bs";
import { BsTruck } from "react-icons/bs";
import { RxDashboard } from "react-icons/rx";
import { BiBox } from "react-icons/bi";
import { PiGavel, PiWarehouseDuotone } from "react-icons/pi";
import { CiViewList } from "react-icons/ci";
import { SiSimpleanalytics } from "react-icons/si";
import { usePathname } from "next/navigation";
import { useRouter } from "next/router";
import { userStore } from "@/zustand-store/userStore";
import { AiOutlineClose } from "react-icons/ai";
import { useGlobalStore } from "@/zustand-store/globalStore";

const Sidebar = () => {
  const { isMenuOpen, toggleMenu } = useGlobalStore((state) => state);

  const router = useRouter();

  const { logout } = userStore((state) => state);

  const pathName = usePathname();

  const logoutHandler = () => {
    logout(() => {
      router.push("/login");
    });
  };

  return (
    <aside
      className={`fixed top-0 left-0 z-40 w-64 p-5 ${
        isMenuOpen ? "left-[-20rem]" : "left-0"
      } h-screen bg-[#222] text-white overflow-y-auto transition-all duration-700 ease-in`}
    >
      <button
        onClick={toggleMenu}
        className="text-white absolute block md:hidden right-5 top-4"
      >
        <AiOutlineClose />
      </button>
      <Image
        src="/images/bidclover-logo.png"
        width={300}
        height={80}
        alt="Bid clover"
      />
      <section className="mt-5">
        <h5 className="text-[14px] text-slate-400">Tools</h5>
        <div className="px-1 py-2">
          <SidebarItem
            icon={RxDashboard}
            title="Dashboard"
            url="/"
            pathName={pathName === "/" ? true : false}
          />
          <SidebarItem
            icon={CiViewList}
            title="Categories"
            url="/categories"
            pathName={pathName?.startsWith("/categories") ? true : false}
          />
          <SidebarItem
            icon={BiBox}
            title="Listings"
            url="/listings"
            pathName={pathName?.startsWith("/listings") ? true : false}
          />
          <SidebarItem
            icon={BsTruck}
            title="Delivery & Dropoff"
            url="/delivery"
            pathName={pathName?.startsWith("/delivery") ? true : false}
          />
          <SidebarItem
            icon={PiWarehouseDuotone}
            title="Inventory"
            url="/inventory"
            pathName={pathName?.startsWith("/inventory") ? true : false}
          />
          {/* <SidebarItem
            icon={BsLightningCharge}
            title="Auctions"
            url="/auction"
            pathName={pathName?.startsWith("/auction") ? true : false}
          /> */}

          <SidebarItem
            icon={CiViewList}
            title="Products"
            url="/products"
            pathName={pathName?.startsWith("/products") ? true : false}
          />
            <SidebarItem
            icon={CiViewList}
            title="Orders"
            url="/orders"
            pathName={pathName?.startsWith("/orders") ? true : false}
          />
          <SidebarItem
            icon={SiSimpleanalytics}
            title="Analytics"
            url="/analytics"
            pathName={pathName?.startsWith("/analytics") ? true : false}
          />
        </div>
      </section>
      {/* <section className="mt-5">
        <h5 className="text-[14px] text-slate-400">Users</h5>
        <div className="px-1 py-2">
          <SidebarItem
            icon={PiGavel}
            title="Bidders"
            url="/bidders"
            pathName={pathName === "/bidders" ? true : false}
          />
          <SidebarItem
            icon={BsTruck}
            title="Sellers"
            url="/sellers"
            pathName={pathName === "/sellers" ? true : false}
          />
          <SidebarItem
            icon={BsTruck}
            title="Riders"
            url="/riders"
            pathName={pathName?.startsWith("/riders") ? true : false}
          />
          <SidebarItem
            icon={BsTruck}
            title="Handymen"
            url="/handymen"
            pathName={pathName === "/handymen" ? true : false}
          />
        </div>
      </section> */}
      <button
        onClick={logoutHandler}
        className="flex gap-2 items-center text-[#E23030]"
      >
        <IoMdExit /> <span>Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;
