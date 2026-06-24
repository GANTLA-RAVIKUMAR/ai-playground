"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function PromptEditor() {
  const templates = [
    "Write a blog article",
    "Summarize text",
    "Generate email"
  ];

  const [prompt, setPrompt] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl border p-6"
      aria-label="Prompt Editor"
    >
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Prompt Editor</h2>

        <select
          className="border rounded p-2 focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setPrompt(e.target.value)}
          aria-label="Prompt Editor"
        >
          <option>Select Template</option>

          {templates.map((template) => (
            <option key={template}>{template}</option>
          ))}
        </select>
      </div>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={12}
        className="border rounded-lg p-4 w-full focus:ring-2 focus:ring-blue-500"
        placeholder="Enter prompt..."
        aria-label="Prompt Editor"
      />
    </motion.div>
  );
}
