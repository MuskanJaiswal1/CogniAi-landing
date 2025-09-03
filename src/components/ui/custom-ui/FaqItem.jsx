"use client";

import { useState } from "react";
import { PlusCircle, MinusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        "w-full bg-zinc-900/50 rounded-2xl border border-zinc-800 shadow-md transition-all duration-300"
      )}
    >
      {/* Question Header */}
      <button
        className="w-full flex items-center justify-between p-5 text-left"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium text-base sm:text-lg">{question}</span>
        {open ? (
          <MinusCircle className="w-5 h-5 text-purple-400" />
        ) : (
          <PlusCircle className="w-5 h-5 text-purple-400" />
        )}
      </button>

      {/* Answer */}
      <div
        className={cn(
          "px-5 overflow-hidden transition-all duration-500 ease-in-out",
          open ? "max-h-32 py-3" : "max-h-0"
        )}
      >
        <p className="text-sm text-zinc-400 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}
