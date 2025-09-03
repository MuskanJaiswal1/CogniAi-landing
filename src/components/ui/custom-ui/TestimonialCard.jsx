"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Star, User } from "lucide-react";

export default function TestimonialCard({
  photo,
  review,
  name,
  designation,
  stars = 5,
}) {
  return (
    <Card
      className="rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-200 max-w-6xl"
    >
      <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
        <div className="flex-shrink-0">
          <User className="w-16 h-16 text-zinc-600" />
        </div>

        <div className="flex-1">
          <p className="text-sm text-zinc-300 leading-relaxed mb-3">
            “{review}”
          </p>
          <div>
            <h4 className="text-base font-semibold">{name}</h4>
            <p className="text-xs text-zinc-400">{designation}</p>
          </div>
        </div>

        <div className="flex-shrink-0 flex gap-1 text-yellow-400">
          {Array.from({ length: stars }).map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-current" />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
