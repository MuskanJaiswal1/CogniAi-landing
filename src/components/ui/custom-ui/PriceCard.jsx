import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function PriceCard({ plan, description, price, features = [], tickColor="text-gray-500" }) {
  return (
    <div className="flex flex-col max-w-sm  bg-gradient-to-b from-[#1e1a22] to-[#151216] rounded-2xl px-8 py-10 shadow-xl border border-white/10 hover:scale-105 transition-transform duration-300">
      <h3 className="text-xl font-semibold text-white">{plan}</h3>
      <p className="text-zinc-400 text-sm mt-2">{description}</p>

      {/* Price */}
      <h1 className="text-4xl font-bold text-purple-500 mt-6">{price}</h1>
      <span className="text-zinc-400 text-sm">per month</span>

      {/* Button */}
      <Button
        size="lg"
        className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-md cursor-pointer"
      >
        Start a Project
      </Button>

      {/* Features List */}
      <ul className="mt-8 space-y-3 text-left w-full">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2 text-zinc-300">
            <CheckCircle className={`w-5 h-5 ${tickColor}`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
