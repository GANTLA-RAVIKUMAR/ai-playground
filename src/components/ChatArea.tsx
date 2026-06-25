"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ChatArea() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  const generateResponse = () => {
    if (loading) return;

    setLoading(true);
    setResponse("");

    setTimeout(() => {
      setResponse(
        "Artificial intelligence is reshaping workflows with smarter content generation, faster team collaboration, and more consistent creativity."
      );
      setLoading(false);
    }, 2000);
  };

  const copyResponse = async () => {
    if (!response) return;

    try {
      await navigator.clipboard.writeText(response);
    } catch {
      // Optional: ignore clipboard failures in demo mode.
    }
  };

  const downloadJSON = () => {
    if (!response) return;

    const blob = new Blob([JSON.stringify({ response }, null, 2)], {
      type: "application/json"
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "response.json";
    a.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full rounded-3xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800 shadow-xl p-6 text-slate-900 dark:text-slate-100"
      aria-label="Chat area"
      aria-busy={loading}
    >
      <div className="flex flex-col gap-3 sm:flex-row justify-between gap-4 mb-4">
        <button
          className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition disabled:cursor-not-allowed disabled:opacity-50"
          onClick={generateResponse}
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate"}
        </button>

        <button
          className="w-full sm:w-auto bg-green-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition disabled:cursor-not-allowed disabled:opacity-50"
          onClick={copyResponse}
          disabled={!response || loading}
        >
          Copy
        </button>

        <button
          className="w-full sm:w-auto bg-purple-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition disabled:cursor-not-allowed disabled:opacity-50"
          onClick={downloadJSON}
          disabled={!response || loading}
        >
          Download JSON
        </button>
      </div>

      <div className="border rounded-lg p-6 min-h-fit bg-slate-50 dark:bg-slate-700 border-slate-200 text-sm text-slate-700 dark:border-slate-600 dark:text-slate-300">
        {loading ? (
          <div className="text-slate-500 dark:text-slate-400">Generating response...</div>
        ) : response ? (
          <p>{response}</p>
        ) : (
          <p className="text-slate-500 dark:text-slate-400">Your AI output will appear here after generation.</p>
        )}
      </div>
    </motion.div>
  );
}
