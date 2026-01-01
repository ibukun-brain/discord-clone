"use client";
import React from "react";
import { FaCircleQuestion } from "react-icons/fa6";

import { BiSolidInbox } from "react-icons/bi";
import { useParams } from "next/navigation";
import { FlagIcon } from "./icons/Icons";
import Image from "next/image";
import { data } from "@/data";

const TopNav = () => {
  const { id } = useParams();
  const servers = data;
  const defaultServerName = "Friends";
  let serverObj;
  if (id !== undefined) {
    serverObj = servers.find((server) => server.id === id);
  }
  return (
    <div className="flex flex-row items-center justify-between text-gray-50 py-1 pr-4">
      <div className="flex flex-1 justify-center">
        {!id ? (
          <span>{defaultServerName}</span>
        ) : (
          <div className="flex space-x-2 text-sm font-medium">
            <div>
              <Image
                src={serverObj.image}
                alt="server image"
                width={20}
                height={20}
                className="rounded-md"
              />
            </div>
            <span>{serverObj.label}</span>
          </div>
        )}
      </div>
      <div className="flex items-center space-x-5">
        <FlagIcon className="text-gray-300 text-md w-5 h-5" />

        <div className="relative">
          <BiSolidInbox className="text-gray-300 text-2xl" />
          <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-black absolute top-3 left-3"></div>
        </div>

        <div>
          <FaCircleQuestion className="text-gray-300 text-xl" />
        </div>
      </div>
    </div>
  );
};

export default TopNav;
