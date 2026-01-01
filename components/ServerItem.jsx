"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useParams } from "next/navigation";

const ServerItem = ({ server }) => {
  const { id } = useParams();
  const active = id === server.id;
  return (
    <Link
      href={`/servers/${server.id}/channels/${server["categories"][0]["channels"][0].id}`}
      className={`relative flex items-center justify-center rounded-2xl cursor-pointer w-12 h-12 duration-200 transition-all group ${
        active
          ? "rounded-2xl cursor-pointer text-white"
          : "text-gray-300 hover:text-white"
      }`}
    >
      <div
        className={`absolute w-1 rounded-r bg-white -left-3 transition-all duration-200 ${
          active ? "h-10" : "h-2 group-hover:h-4"
        }`}
      ></div>
      <Image
        fill={true}
        alt="server_logo"
        src={server.image}
        className="rounded-2xl"
      />
    </Link>
  );
};

export default ServerItem;
