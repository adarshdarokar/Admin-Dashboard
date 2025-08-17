import React, { useState } from "react";
import { sidebarLinks } from "../data/sidebarLinks";

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <nav
      className="flex flex-col justify-between h-screen w-64 
                 bg-gradient-to-b from-white to-gray-50 
                 dark:from-gray-900 dark:to-gray-800 
                 shadow-lg overflow-hidden"
    >
      {/* ---- TOP NAV ---- */}
      <div className="p-6 space-y-6">
        {/* Logo / App Title */}
        <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400 tracking-wide">
          MyApp
        </h1>

        {/* Links */}
        <div className="space-y-4">
          {sidebarLinks.map(({ label, icon: Icon }) => (
            <a
              key={label}
              href="#"
              onClick={() => setActive(label)}
              className={`flex items-center gap-3 px-4 py-2 rounded-md relative overflow-hidden group transition-all duration-300 ease-out
                ${
                  active === label
                    ? "bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300"
                    : "text-gray-700 dark:text-gray-300"
                }`}
            >
              {/* Hover bg effect */}
              <span
                className="absolute inset-0 bg-gray-200 dark:bg-gray-700 opacity-0 group-hover:opacity-100 transition-opacity rounded-md"
              ></span>

              {/* Icon */}
              <Icon
                className={`w-5 h-5 relative z-10 transition-colors 
                  ${
                    active === label
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "group-hover:text-indigo-500 dark:group-hover:text-indigo-300"
                  }`}
              />

              {/* Label */}
              <span
                className={`font-medium relative z-10 transition-colors
                  ${
                    active === label
                      ? "text-indigo-700 dark:text-indigo-300"
                      : "group-hover:text-indigo-600 dark:group-hover:text-indigo-300"
                  }`}
              >
                {label}
              </span>

              {/* Right accent bar */}
              <span
                className={`absolute right-0 top-0 h-full w-1 bg-indigo-500 
                transition-transform origin-top
                ${active === label ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"}`}
              ></span>
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-700 my-4"></div>

        {/* Extra Features Section */}
        <div className="space-y-3">
          {["Notifications", "Settings", "Help Center"].map((item) => (
            <a
              key={item}
              href="#"
              onClick={() => setActive(item)}
              className={`flex items-center gap-3 px-4 py-2 rounded-md relative overflow-hidden group transition-all duration-300 ease-out
                ${
                  active === item
                    ? "bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300"
                    : "text-gray-600 dark:text-gray-400"
                }`}
            >
              {/* Hover bg effect */}
              <span className="absolute inset-0 bg-gray-200 dark:bg-gray-700 opacity-0 group-hover:opacity-100 transition-opacity rounded-md"></span>

              {/* Icon (Emoji as icon) */}
              <span
                className={`text-lg relative z-10 transition-colors
                  ${
                    active === item
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "group-hover:text-indigo-500 dark:group-hover:text-indigo-300"
                  }`}
              >
                {item === "Notifications" && "🔔"}
                {item === "Settings" && "⚙️"}
                {item === "Help Center" && "❓"}
              </span>

              {/* Label */}
              <span
                className={`font-medium relative z-10 transition-colors
                  ${
                    active === item
                      ? "text-indigo-700 dark:text-indigo-300"
                      : "group-hover:text-indigo-600 dark:group-hover:text-indigo-300"
                  }`}
              >
                {item}
              </span>

              {/* Right accent bar */}
              <span
                className={`absolute right-0 top-0 h-full w-1 bg-indigo-500 
                transition-transform origin-top
                ${active === item ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"}`}
              ></span>
            </a>
          ))}
        </div>
      </div>

      {/* ---- FOOTER ---- */}
      <div className="p-6 border-t border-gray-200 dark:border-gray-700">
        <button
          className="w-full flex items-center justify-center gap-2 px-4 py-2 
                     bg-indigo-900 hover:bg-indigo-800 
                     text-white text-sm font-medium rounded-md transition"
        >
          🚪 Logout
        </button>
      </div>
    </nav>
  );
}
