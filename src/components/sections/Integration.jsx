"use client";

import { Layers, Database, Cloud, Zap, BarChart2 } from "lucide-react";

export default function IntegrationSection() {
  return (
    <section id="integration" className="relative w-full bg-black text-white py-20 px-6 overflow-hidden">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <p className="text-sm font-semibold text-purple-400 uppercase">
          Integration
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4">
          Unified Systems,{" "}
          <span className="text-purple-400">Effortless Performance</span>
        </h2>
        <p className="text-gray-400 mt-6 text-base sm:text-lg">
          Organize tasks, track progress, and achieve more—effortlessly.
        </p>
      </div>

      <div className="relative flex justify-center items-center">
        {/* Glowing Circle */}
        <div className="absolute w-[500px] h-[500px] sm:w-[650px] sm:h-[650px] lg:w-[800px] lg:h-[800px] rounded-full bg-purple-900/20 blur-3xl"></div>

        <div className="z-20 relative bg-gradient-to-b from-gray-900 to-gray-800 rounded-3xl shadow-2xl p-6 w-[280px] sm:w-[320px] lg:w-[360px] aspect-[9/18] flex flex-col justify-between">
          <h2 className="font-bold">
            Insightful Data Reports <br />
            <p className="text-gray-400">
              Clear, concise, and data-driven insights.
            </p>
          </h2>
          <div className="container bg-gray-800 px-3 sm:px-4 py-2 sm:py-4 rounded-md text-sm mb-4">
            <p className="mb-4 sm:mb-6 text-purple-200 text-xl font-semibold">
              Age-Based User Trends
            </p>
            <div className="bg-gradient-to-r from-green-500 to-purple-400 h-2 rounded-full"></div>
            <div className="bg-violet-400 my-3 rounded-full w-max flex flex-wrap items-center justify-start">
              <p className="text-white text-xs sm:text-sm px-3 py-1 transition-colors bg-violet-500 cursor-pointer rounded-full mx-1 my-1">
                Profile Completion
              </p>
              <p className="text-white text-xs sm:text-sm px-3 py-1 transition-colors hover:bg-violet-500 cursor-pointer rounded-full mx-1 my-1">
                Trending
              </p>
            </div>
            <BarChart2 className="w-full h-32 text-purple-400" />
          </div>
            <div className="space-y-4">
              <div className="h-3 w-24 bg-purple-500/40 rounded-full"></div>
              <div className="h-3 w-32 bg-purple-400/30 rounded-full"></div>
            </div>
          <div className="space-y-3">
            <div className="h-2 w-full bg-gradient-to-r from-green-400 to-purple-500 rounded-full"></div>
            <div className="h-2 w-2/3 bg-purple-500/60 rounded-full"></div>
            <div className="h-2 w-1/2 bg-purple-400/40 rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-6">
            <div className="bg-gray-700 rounded-xl p-3">
              <p className="text-sm font-semibold">Content Refresh</p>
              <p className="text-xs text-gray-400">20MB</p>
            </div>
            <div className="bg-gray-700 rounded-xl p-3">
              <p className="text-sm font-semibold">Boost Reminder</p>
              <p className="text-xs text-gray-400">24MB</p>
            </div>
          </div>
        </div>

        {/* Floating Integration Icons */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-full h-full">
            <div className="absolute top-10 left-10 sm:top-16 sm:left-20 flex items-center justify-center w-14 h-14 rounded-full bg-purple-500/20">
              <Layers className="w-6 h-6 text-purple-300" />
            </div>
            <div className="absolute top-10 right-10 sm:top-28 sm:right-24 flex items-center justify-center w-14 h-14 rounded-full bg-purple-500/20">
              <Zap className="w-6 h-6 text-purple-300" />
            </div>
            <div className="absolute bottom-16 left-12 sm:bottom-24 sm:left-28 flex items-center justify-center w-14 h-14 rounded-full bg-purple-500/20">
              <Zap className="w-6 h-6 text-purple-300" />
            </div>
            <div className="absolute bottom-10 right-14 sm:bottom-28 sm:right-28 flex items-center justify-center w-14 h-14 rounded-full bg-purple-500/20">
              <Database className="w-6 h-6 text-purple-300" />
            </div>
            <div className="absolute top-80 left-1/4 -translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-purple-500/20">
              <Cloud className="w-6 h-6 text-purple-300" />
            </div>
            <div className="absolute bottom-80 right-1/4 -translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full bg-purple-500/20">
              <Layers className="w-6 h-6 text-purple-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
