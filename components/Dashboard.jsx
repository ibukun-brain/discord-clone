import React from "react";

const Dashboard = () => {
  return (
    <div className="flex flex-col w-75 border-l border-t border-gray-600 rounded-l-2xl">
      <div className="p-3 flex items-center font-semibold text-[15px] text-white border-b border-gray-600">
        Dashboard
      </div>
      <div className="flex-1 p-3 overflow-y-scroll scrollbar space-y-2 text-white font-medium">
        <p className="text-white">Friends</p>
      </div>
    </div>
  );
};

export default Dashboard;
