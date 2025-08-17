import React from "react";
import { recentActivities } from "../data/recentActivities";

export default function RecentActivityTable() {
  return (
    <div
      className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900
                 p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
    >
      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-5">
        Recent Activity
      </h2>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
        <table className="w-full text-left border-collapse">
          {/* Header */}
          <thead>
            <tr className="bg-gradient-to-r from-indigo-50 to-indigo-100 dark:from-gray-700 dark:to-gray-800 
                           text-gray-700 dark:text-gray-300 text-sm uppercase tracking-wide">
              <th className="p-3 font-semibold">User</th>
              <th className="p-3 font-semibold">Action</th>
              <th className="p-3 font-semibold">Time</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {recentActivities.map((a, i) => (
              <tr
                key={a.id}
                className="border-b border-gray-200 dark:border-gray-700 
                           hover:bg-indigo-50 dark:hover:bg-gray-800/60 
                           transition-all duration-300 cursor-pointer"
              >
                <td className="p-3 font-medium text-gray-900 dark:text-gray-100">{a.user}</td>
                <td className="p-3 text-gray-700 dark:text-gray-300">{a.action}</td>
                <td className="p-3 text-gray-500 dark:text-gray-400 text-sm">{a.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
