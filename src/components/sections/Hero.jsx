import Aurora from "@/components/ui/custom-ui/Aurora";
import CentralEmblem from "@/components/ui/custom-ui/CentralEmblem";
import StatCard from "@/components/ui/custom-ui/StatCard";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center overflow-hidden bg-gradient-to-b from-gray-950 via-gray-900 to-black">
      <Aurora />
      <h1 className="z-10 text-2xl sm:text-3xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
        Turn Raw Data into{" "}
        <span className="text-purple-400">Actionable Insights - Instantly</span>
      </h1>
      <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg text-gray-300">
        CogniAi is advanced AI-powered analytics platform that transforms your
        data into actionable insights in seconds.{" "}
      </p>

      <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4 z-10">
        <Button
          size="lg"
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl shadow-lg"
        >
          Download for macOS
        </Button>
        <Button
          size="lg"
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl shadow-lg"
        >
          Download for Windows
        </Button>
      </div>

      <div className="relative mt-12 sm:mt-16 lg:mt-20 w-full max-w-6xl flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
        <div className="flex flex-col gap-5 w-full sm:w-72 lg:w-80 order-2 lg:order-1">
          <StatCard
            icon="G"
            title="Gmail"
            meta="Emails Sent: 1,200"
            delta="+8%"
          />
          <StatCard icon="F" title="Facebook" meta="Ad CTR: 4.2%" delta="+6%" />
        </div>

        <div className="hidden md:flex justify-center items-center order-1 lg:order-2">
          <div className="w-48 sm:w-64 lg:w-80">
            <CentralEmblem />
          </div>
        </div>

        <div className="flex flex-col gap-5 w-full sm:w-72 lg:w-80 order-3">
          <StatCard
            icon="X"
            title="X (Twitter)"
            meta="Tweets Posted: 150"
            delta="+5%"
          />
          <StatCard
            icon="I"
            title="Instagram"
            meta="Profile Visits: 18,500"
            delta="+12%"
          />
        </div>
      </div>
    </section>
  );
}
