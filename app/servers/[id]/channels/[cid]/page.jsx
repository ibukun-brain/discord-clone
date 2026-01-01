"use client";
import Chats from "@/components/Chats";
import {
  BadgeIcon,
  GlobeIcon,
  ChevronIcon,
  FriendsPlusIcon,
} from "@/components/icons/Icons";
import { data } from "@/data";
import { useParams } from "next/navigation";
import ServerCategory from "@/components/ServerCategory";

const ServerChannelsPage = () => {
  const { id } = useParams();
  const server = data.find((server) => server.id === id);
  const serverColor = server?.color || "#FFFFFF";
  return (
    <>
      <div className="relative flex flex-col w-75 border-l border-t border-gray-600 rounded-l-2xl">
        <div className="p-3 flex items-center font-semibold text-[15px] text-white border-b border-gray-600">
          <button className="flex px-2 space-x-1 hover:bg-gray-800 hover:border-gray-800 hover:cursor-pointer hover:rounded-xl">
            <div className="relative mt-0.75">
              <BadgeIcon style={{ color: serverColor }} className="w-5 h-5" />
              <div className="absolute top-0.75 right-1.75">
                <GlobeIcon className="w-2.5 h-2.5" />
              </div>
            </div>
            <div>{server.label}</div>
            <div>
              <ChevronIcon className="w-5 h-5" />
            </div>
          </button>
          <div className="ml-auto cursor-pointer">
            <FriendsPlusIcon className="w-4.5 h-4.5" />
          </div>
        </div>
        <div className="flex p-3 mt-2.5 text-gray-300 font-medium overflow-y-auto scrollbar">
          <ul className="space-y-2 w-67.5">
            {server.categories.map((category) => (
              <ServerCategory key={category.id} category={category} />
            ))}
          </ul>
        </div>
      </div>
      <Chats />
    </>
  );
};

export default ServerChannelsPage;
