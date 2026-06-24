'use client';

import { Suspense, lazy } from 'react';
import ModelSelector from "@/components/ModelSelector";
import PromptEditor from "@/components/PromptEditor";
import ParameterPanel from "@/components/ParameterPanel";
import ChatArea from "@/components/ChatArea";

const ThemeToggle = lazy(() => import("@/components/ThemeToggle"));

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">AI Playground</h1>
        </div>

        <Suspense fallback={<div className="w-10 h-10 rounded-lg bg-gray-200" />}>
          <ThemeToggle />
        </Suspense>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden p-4 bg-gray-50 dark:bg-gray-900">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full overflow-y-auto">
          {/* Left Column */}
          <div className="flex flex-col gap-6 min-h-0">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-lg transition">
              <ModelSelector />
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-lg transition">
              <PromptEditor />
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6 min-h-0">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-lg transition">
              <ParameterPanel />
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-lg transition">
              <ChatArea />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}