"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function FeatureCard({ icon, title, description }) {
  return (
    <Card
      className={cn(
        "rounded-2xl border-none shadow-md transition-all duration-300",
        "bg-zinc-900 text-zinc-200 hover:bg-gradient-to-r hover:from-purple-600 hover:to-purple-700 hover:text-white hover:shadow-lg"
      )}
    >
      <CardContent className="p-6 flex flex-col gap-3">
        <div
          className={cn(
            "w-10 h-10 flex items-center justify-center rounded-full transition-colors",
            "bg-zinc-800 group-hover:bg-white/20"
          )}
        >
          {icon}
        </div>

        <h3 className="text-lg font-semibold">{title}</h3>

        <p className="text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-200">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
