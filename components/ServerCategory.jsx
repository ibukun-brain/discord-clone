"use client";
import { useState } from "react";
import ServerChannel from "./ServerChannel";
import { ChevronIcon } from "./icons/Icons";

const ServerCategory = ({ category }) => {
  const [closedCategories, setClosedCategories] = useState([]);

  const toggleCategory = (categoryId) => {
    setClosedCategories((closedCategories) =>
      closedCategories.includes(categoryId)
        ? closedCategories.filter((id) => id !== categoryId)
        : [...closedCategories, categoryId]
    );
  };

  return (
    <li className="cursor-pointer">
      <div className="group">
        <div
          onClick={() => toggleCategory(category.id)}
          className="flex flex-row items-center space-x-1 group-hover:text-white text-sm mb-2"
        >
          <h3>{category.label}</h3>
          <div>
            <ChevronIcon
              className={`${
                closedCategories.includes(category.id) ? "-rotate-90" : ""
              }  w-3 h-3 group-hover:text-white transition duration-200`}
            />
          </div>
        </div>
      </div>
      {category.channels
        .filter((channel) => {
          const categoryIsOpen = !closedCategories.includes(category.id);
          return categoryIsOpen || channel.unread;
        })
        .map((channel) => (
          <ServerChannel channel={channel} key={channel.id} />
        ))}
    </li>
  );
};

export default ServerCategory;
