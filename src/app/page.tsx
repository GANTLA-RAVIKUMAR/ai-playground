'use client';

import { Suspense, lazy } from 'react';
import ModelSelector from "@/components/ModelSelector";
import PromptEditor from "@/components/PromptEditor";
import ParameterPanel from "@/components/ParameterPanel";
import ChatArea from "@/components/ChatArea";

const ThemeToggle = lazy(() => import("@/components/ThemeToggle"));

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-slate-200 bg-white/80 text-slate-900 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-100">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">AI Playground</h1>
        </div>

        <Suspense fallback={<div className="w-10 h-10 rounded-lg bg-slate-200 dark:bg-slate-700" />}>
          <ThemeToggle />
        </Suspense>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden p-4 bg-slate-50 dark:bg-slate-950">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full overflow-y-auto">
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            <ModelSelector />
            <PromptEditor />
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            <ParameterPanel />
            <ChatArea />
          </div>
        </div>
      </div>
    </div>
  );
}