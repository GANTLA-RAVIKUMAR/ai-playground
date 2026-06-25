"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const templates = [
  {
    label: "Write a blog article",
    prompt: "Write a blog article that explains the benefits of AI for modern teams."
  },
  {
    label: "Summarize text",
    prompt: "Summarize the following content into a short, easy-to-read overview."
  },
  {
    label: "Generate email",
    prompt: "Generate a professional email introducing a product update to customers."
  }
];

export default function PromptEditor() {
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [prompt, setPrompt] = useState("");

  const handleTemplateChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const templateLabel = event.target.value;
    setSelectedTemplate(templateLabel);

    const template = templates.find((item) => item.label === templateLabel);
    setPrompt(template ? template.prompt : "");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full rounded-3xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800 shadow-xl p-6 text-slate-900 dark:text-slate-100"
      aria-label="Prompt editor"
    >
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Prompt Editor</h2>

        <select
          className="border rounded p-2 bg-white text-slate-900 border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:text-white dark:border-slate-600"
          value={selectedTemplate}
          onChange={handleTemplateChange}
          aria-label="Select prompt template"
        >
          <option value="">Select template</option>
          {templates.map((template) => (
            <option key={template.label} value={template.label}>
              {template.label}
            </option>
          ))}
        </select>
      </div>

      <textarea
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        rows={10}
        className="w-full border rounded-lg p-4 bg-white text-slate-900 border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-fit dark:bg-slate-700 dark:text-white dark:border-slate-600 placeholder:text-slate-400 dark:placeholder:text-slate-300"
        placeholder="Start with a sample template or enter your own prompt."
        aria-label="Prompt editor textarea"
      />
    </motion.div>
  );
}
