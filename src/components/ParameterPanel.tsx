'use client';

import { motion } from "framer-motion";

export default function ParameterPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl border p-6"
      aria-label="Temperature Slider"
    >
      <h3 className="font-semibold text-sm mb-4">Parameters</h3>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm">Temperature</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            className="w-full focus:ring-2 focus:ring-blue-500"
            aria-label="Temperature Slider"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm">Max Tokens</label>
          <input
            type="number"
            min="1"
            max="4000"
            className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </motion.div>
  );
}
