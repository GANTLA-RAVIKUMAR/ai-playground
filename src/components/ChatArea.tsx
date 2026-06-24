"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ChatArea() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  const generateResponse = () => {
    setLoading(true);

    setTimeout(() => {
      setResponse(
        "Artificial Intelligence is transforming industries and improving productivity."
      );
      setLoading(false);
    }, 2000);
  };

  const copyResponse = () => {
    navigator.clipboard.writeText(response);
  };

  const downloadJSON = () => {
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
      className="bg-white rounded-xl border p-6"
      aria-label="Chat Area"
    >
      <div className="flex gap-3 mb-4">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
          onClick={generateResponse}
        >
          Generate
        </button>

        <button
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
          onClick={copyResponse}
        >
          Copy
        </button>

        <button
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
          onClick={downloadJSON}
        >
          Download JSON
        </button>
      </div>

      <div className="border rounded-lg p-6 min-h-[300px]">
        {loading ? <div>Generating response...</div> : response}
      </div>
    </motion.div>
  );
}
