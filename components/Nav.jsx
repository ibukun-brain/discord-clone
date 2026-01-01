"use client";

import React from "react";
import { DiscordIcon } from "./icons/Icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ServerItem from "./ServerItem";
import { data } from "@/data";

const servers = data;

const Nav = () => {
  const urlPath = usePathname();
  return (
    <nav className="bg-gray-900 p-3 space-y-2 overflow-y-scroll nav-scrollbar">
      <div>
        <Link
          href="/"
          className={`relative flex items-center justify-center rounded-2xl cursor-pointer w-12 h-12 duration-200 transition-all active:translate-y-px group ${
            urlPath === "/"
              ? "bg-brand rounded-2xl cursor-pointer text-white"
              : "bg-gray-800 text-gray-300 hover:bg-brand hover:text-white"
          }`}
        >
          <div
            className={`absolute w-1 rounded-r bg-white -left-3 transition-all duration-200 ${
              urlPath === "/" ? "h-10" : "h-2 group-hover:h-4"
            }`}
          ></div>
          <DiscordIcon className="w-7 h-5" />
        </Link>
      </div>

      <div className="border-t border-gray-600 rounded mx-1"></div>

      {servers.map((server) => (
        <ServerItem key={server.id} server={server} />
      ))}
    </nav>
  );
};

export default Nav;
