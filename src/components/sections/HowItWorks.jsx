"use client";

import FeatureCard from "@/components/ui/custom-ui/FeatureCard";
import { Button } from "@/components/ui/button";
import { FileIcon, CpuIcon, BarChartIcon, TrophyIcon } from "lucide-react";

export default function HowItWorks() {
  return (
    <section id="work" className="w-full py-20 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      <div className="container mx-auto px-6 flex flex-col gap-6">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p className="text-sm text-purple-400 uppercase tracking-wide font-medium">
            How It Works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            Unlock the Power of Your Data <br /> with CogniAI
          </h2>
          <p className="text-zinc-400">
            Organize tasks, track progress, and achieve more—effortlessly.
          </p>
          </div>
           <Button
            variant="secondary"
            className="rounded-full bg-zinc-800 text-white hover:bg-zinc-700 self-start md:self-center"
          >
            Try AI-Powered Analysis Today
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FeatureCard
            icon={<FileIcon className="w-5 h-5" />}
            title="Upload & Connect Seamlessly"
            description="Easily import data from spreadsheets, databases, and APIs effortlessly for seamless integration and efficient workflows."
          />
          <FeatureCard
            icon={<CpuIcon className="w-5 h-5" />}
            title="AI-Driven Processing in Real-Time"
            description="No coding required! AI instantly cleans, analyzes, and structures your data for seamless organization."
          />
          <FeatureCard
            icon={<BarChartIcon className="w-5 h-5" />}
            title="Gain Actionable Insights Instantly"
            description="Generate reports, visualize trends, and detect patterns with AI-powered analytics."
          />
          <FeatureCard
            icon={<TrophyIcon className="w-5 h-5" />}
            title="Make Smarter, Data-Driven Decisions"
            description="Use AI recommendations to optimize strategies, enhance decision-making, boost efficiency, and drive business growth."
          />
        </div>
      </div>
    </section>
  );
}
