'use client';

import { useState } from "react";
import { motion } from "framer-motion";

export default function ParameterPanel() {
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(1000);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full rounded-3xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800 shadow-xl p-6 text-slate-900 dark:text-slate-100"
      aria-label="Parameter panel"
    >
      <h3 className="font-semibold text-sm mb-4 text-slate-900 dark:text-slate-100">Parameters</h3>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm flex items-center justify-between text-slate-700 dark:text-slate-300">
            <span>Temperature</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">{temperature.toFixed(1)}</span>
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={temperature}
            onChange={(event) => setTemperature(parseFloat(event.target.value))}
            className="w-full accent-blue-600 focus:ring-2 focus:ring-blue-500"
            aria-label="Temperature slider"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm flex items-center justify-between text-slate-700 dark:text-slate-300">
            <span>Max Tokens</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">{maxTokens}</span>
          </label>
          <input
            type="number"
            min="1"
            max="4000"
            value={maxTokens}
            onChange={(event) => setMaxTokens(Number(event.target.value))}
            className="px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white dark:border-slate-600"
            aria-label="Max tokens"
          />
        </div>
      </div>
    </motion.div>
  );
}
