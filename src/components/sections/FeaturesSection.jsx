import FeatureCard from "@/components/ui/custom-ui/FeatureCard";
import StatCard from "@/components/ui/custom-ui/StatCard";
import { Brain, BarChart, Database, Zap } from "lucide-react";

export default function FeaturesSection() {
  // Features for the grid
  const features = [
    {
      icon: <Brain className="h-6 w-6 text-purple-400" />,
      title: "AI Insights",
      description: "Get instant AI-powered analytics tailored to your data.",
    },
    {
      icon: <BarChart className="h-6 w-6 text-purple-400" />,
      title: "Visual Reports",
      description: "Turn complex queries into easy-to-understand visuals.",
    },
    {
      icon: <Database className="h-6 w-6 text-purple-400" />,
      title: "Data Integration",
      description: "Connect multiple sources and unify your workflow.",
    },
    {
      icon: <Zap className="h-6 w-6 text-purple-400" />,
      title: "Faster Decisions",
      description: "Save hours with automated query building & insights.",
    },
  ];

  return (
    <section id="features" className="py-16 text-center bg-gradient-to-b from-gray-950 via-gray-900 to-black">
      <h5 className="text-sm font-semibold text-purple-400 uppercase">BEST FEATURED</h5>
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4">
        Unlock the Power of Your Data with <span className="text-purple-400">CogniAI</span>
      </h1>
      <p className="text-gray-400 text-base sm:text-lg mt-4">Organize tasks, track progress, and achieve more - effortlessly.</p>

      <div className="w-full max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Showcase Card (left) */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full shadow-lg w-full max-w-full">
          <div className="container bg-violet-500 px-3 sm:px-4 py-2 sm:py-4 rounded-md text-sm mb-4">
            <p className="mb-4 sm:mb-6 text-purple-200 text-xl sm:text-2xl lg:text-3xl font-semibold">
              Real Time Reporting...
            </p>
            <div className="bg-gradient-to-r from-green-500 to-purple-400 h-2 rounded-full"></div>
            <div className="bg-violet-400 my-3 rounded-full w-max flex flex-wrap items-center justify-start">
              <p className="text-white text-xs sm:text-sm px-3 py-1 transition-colors bg-violet-500 cursor-pointer rounded-full mx-1 my-1">
                News Upload
              </p>
              <p className="text-white text-xs sm:text-sm px-3 py-1 transition-colors hover:bg-violet-500 cursor-pointer rounded-full mx-1 my-1">
                Trending
              </p>
            </div>

            {/* Stat Cards */}
            <div className="flex flex-col mt-3 gap-4 w-full max-w-xs sm:max-w-sm lg:max-w-md order-2 lg:order-1">
              <StatCard
                icon="C"
                title="Content Refresh Alert"
                meta="Post fresh content, share insights, stay active!"
                delta="20MB"
              />
              <StatCard
                icon="G"
                title="Content Boost Reminder"
                meta="Boost posts to reach a wider audience!"
                delta="24MB"
              />
            </div>

            {/* Footer Text */}
            <div className="mt-5">
              <h1 className="text-lg sm:text-xl font-semibold mb-1">
                Automated Data Processing
              </h1>
              <p className="text-xs sm:text-sm text-purple-200 leading-relaxed max-w-prose">
                AI intelligently cleans, structures, and analyzes vast amounts
                of raw data, transforming it into meaningful insights for
                informed decision-making.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Grid (right) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <FeatureCard
              key={i}
              icon={f.icon}
              title={f.title}
              description={f.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
