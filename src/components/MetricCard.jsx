import React from "react";
import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/20/solid";

export default function MetricCard({ title, value, trend }) {
  const isPositive = trend >= 0;

  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md">
      {/* Title */}
      <span className="text-gray-500 dark:text-gray-400 text-sm font-medium">
        {title}
      </span>

      {/* Value */}
      <span className="block text-3xl font-bold text-gray-900 dark:text-white mt-2">
        {value}
      </span>

      {/* Trend */}
      <div className="flex items-center space-x-2 mt-3">
        {isPositive ? (
          <ArrowUpIcon className="w-5 h-5 text-emerald-500" />
        ) : (
          <ArrowDownIcon className="w-5 h-5 text-rose-500" />
        )}
        <span
          className={`text-sm font-medium ${
            isPositive ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {Math.abs(trend)}% {isPositive ? "increase" : "decrease"}
        </span>
      </div>
    </div>
  );
}
