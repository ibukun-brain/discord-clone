"use client";
import { useParams } from "next/navigation";
import { data } from "@/data";
import * as Icon from "@/components/icons/Icons";
import { Message, MessageWithUser } from "./Message";

const Chats = () => {
  const { id: serverId, cid: channelId } = useParams();
  console.log(serverId)
  const server = data.find((server) => server.id === serverId);
  console.log(server)
  const channel = server.categories
    .map((category) => category.channels)
    .flat()
    .find((channel) => channel.id === +channelId);
  const ChannelIcon = Icon[channel?.icon] || Icon.Hashtag;
  return (
    <div className="text-gray-100 font-medium bg-gray-700 shrink min-w-0 flex-1 flex flex-col border-t border-gray-600">
      <div className="pr-4 h-12 flex  items-center border-b border-gray-600">
        <div className="flex items-center">
          <ChannelIcon className="w-5 h-5 mx-2 text-gray-400" />
          <div className="mr-2 text-gray-100 font-semibold whitespace-nowrap">
            {channel?.label}
          </div>
        </div>

        {channel?.description && (
          <>
            <div className="hidden lg:flex text-sm mr-2 font-medium truncate cursor-pointer text-gray-200">
              {channel?.description}
            </div>
          </>
        )}

        <div className="flex items-center ml-auto space-x-5">
          <div className="flex">
            <button className="text-gray-200 hover:text-gray-100">
              <Icon.ThreadIcon className="w-5 h-5 mx-2" />
            </button>
            <button className="text-gray-200 hover:text-gray-100">
              <Icon.MuteNotificationIcon className="w-5 h-5 mx-2" />
            </button>{" "}
            <button className="text-gray-200 hover:text-gray-100">
              <Icon.PinMessagesIcon className="w-5 h-5 mx-2" />
            </button>{" "}
            <button className="text-gray-200 hover:text-gray-100">
              <Icon.MembersIcon className="w-5 h-5 mx-2" />
            </button>{" "}
          </div>
          <div className="relative">
            <input
              type="text"
              className="outline-none border border-gray-600 rounded-lg w-61 text-sm py-1 px-2"
              placeholder={`Search ${server.label}`}
            />
            <Icon.SearchIcon className="w-4 h-4 text-gray-200 absolute right-2 top-1/2 transform -translate-y-1/2" />
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-2 overflow-y-scroll hide-scrollbar">
        {channel?.messages.map((message, i) => (
          <div key={message.id} className="">
            {i === 0 || message.user !== channel.messages[i - 1].user ? (
              <MessageWithUser message={message} />
            ) : (
              <Message message={message} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chats;
