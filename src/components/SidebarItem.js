import Link from "next/link";
import React from "react";

const SidebarItem = ({ icon: Icon, title, url, pathName }) => {
  return (
    <Link
      href={`${url}`}
      className={`flex items-center p-2 rounded-md gap-2 mb-2 text-[0.95rem] hover:bg-white hover:text-black ${
        pathName ? "bg-white text-black" : ""
      }`}
    >
      <Icon />
      {title}
    </Link>
  );
};

export default SidebarItem;
