"use client";
import React from "react";
import * as Icons from "@/components/icons/Icons";
import Link from "next/link";
import { useParams } from "next/navigation";

const ServerChannel = ({ channel }) => {
  const { id: serverId, cid: channelId } = useParams();
  const ChannelIcon = channel.icon ? Icons[channel.icon] : Icons.Hashtag;
  const active = +channelId === channel.id;

  let state = active
    ? "active"
    : channel.unread
    ? "inactiveUnread"
    : "inactiveRead";
  let classes = {
    active: "bg-gray-750 text-white font-semibold",
    inactiveUnread: "group-hover:bg-gray-800 text-white font-medium",
    inactiveRead:
      "group-hover:bg-gray-800 group-hover:text-gray-100 font-medium",
  };
  return (
    <div className="flex flex-col space-y-3 rounded-lg font-medium h-8.5 group">
      <Link
        href={`/servers/${serverId}/channels/${channel.id}`}
        className={`flex flex-row items-center space-x-4 px-3 py-1 rounded-lg transition duration-200 relative ${classes[state]}`}
      >
        {state === "inactiveUnread" && (
          <div className="absolute left-0 top-3 w-1 h-2 bg-white rounded-r-full"></div>
        )}
        <ChannelIcon className="w-5 h-5" />
        <div>{channel.label}</div>
        {state === "inactiveUnread" && (
          <div className="ml-auto group-hover:opacity-0 transition-all duration-100">
            <div className="rounded-3xl text-center font-bold bg-red-500 w-5 text-xs">
              25
            </div>
          </div>
        )}
      </Link>
    </div>
  );
};

export default ServerChannel;
