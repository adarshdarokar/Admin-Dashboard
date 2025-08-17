import React from "react";
import { BellIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Header({ toggleSidebar, isSidebarOpen }) {
  return (
    <header
      className="flex items-center justify-between 
                 bg-gradient-to-r from-white via-gray-50 to-gray-100
                 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900
                 text-gray-700 dark:text-gray-100 
                 px-6 py-3 shadow-md sticky top-0 z-50
                 backdrop-blur-md border-b border-gray-200 dark:border-gray-700"
    >
      {/* Sidebar Toggle Button (Mobile Only) */}
      <button
        onClick={toggleSidebar}
        className="md:hidden p-2 rounded-lg 
                   bg-gray-100 hover:bg-gray-200 
                   dark:bg-gray-800 dark:hover:bg-gray-700
                   transition"
      >
        {isSidebarOpen ? (
          <XMarkIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
        ) : (
          <Bars3Icon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
        )}
      </button>

      {/* Search Input */}
      <input
        type="search"
        placeholder="Search..."
        className="rounded-full px-4 py-2 w-full max-w-md 
                   bg-gray-100 text-gray-700 placeholder-gray-400
                   focus:outline-none focus:ring-2 focus:ring-indigo-400 
                   transition
                   dark:bg-gray-800 dark:text-gray-200 dark:placeholder-gray-500
                   dark:focus:ring-indigo-500"
      />

      {/* Right Side: Notifications + Avatar */}
      <div className="flex items-center space-x-5">
        {/* Notification Button */}
        <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition">
          <BellIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
          <span className="absolute top-1 right-1 block w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-gray-900"></span>
        </button>

        {/* Avatar */}
        <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-indigo-400 shadow-sm hover:scale-105 transition">
          <img
            src="https://static.vecteezy.com/system/resources/previews/010/265/390/original/cute-3d-robot-say-hello-png.png"
            alt="User Avatar"
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </header>
  );
}
