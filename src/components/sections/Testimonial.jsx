"use client";

import { useState } from "react";
import TestimonialCard from "@/components/ui/custom-ui/TestimonialCard";
import { Button } from "@/components/ui/button";

export default function Testimonial() {
  const [showAll, setShowAll] = useState(false);

  const testimonials = [
    {
      review:
        "With CogniAI, we transformed raw data into actionable insights, improving productivity, streamlining processes and boosting our decision-making process.",
      name: "Daniel Pierce",
      designation: "CEO Kiera.io",
      stars: 5,
    },
    {
      review:
        "From raw data to real results, we transformed raw data into actionable insights, boosting our decision-making process and driving growth.",
      name: "Saviera Joel",
      designation: "Founder Lokalne.com",
      stars: 4,
    },
    {
      review:
        "CogniAI has been a game-changer, enabling our team to harness AI-driven insights that significantly improved our marketing strategies.",
      name: "Alicia Gomez",
      designation: "Marketing Lead, Growthify",
      stars: 5,
    },
    {
      review:
        "The onboarding was seamless, and the platform gave us immediate clarity on our operations. Highly recommend CogniAI!",
      name: "Ravi Sharma",
      designation: "CTO, FinEdge",
      stars: 3,
    },
  ];

  return (
    <section id="testimonial" className="w-full py-20 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      <div className="container max-w-6xl mx-auto px-6 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-sm text-purple-400 uppercase tracking-wide font-medium">
              Testimonial
            </p>
            <h2 className="my-2 text-3xl md:text-4xl font-bold leading-tight">
              What Our Customers Say About <br /> Their Experience
            </h2>
            <p className="my-1 text-zinc-400">
              Gaining feedback showcasing real success and customer
              satisfaction.
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => setShowAll(!showAll)}
            className="rounded-full bg-zinc-800 text-white hover:bg-zinc-700 self-start md:self-center"
          >
            {showAll ? "Show Less Testimonials" : "See All Testimonials"}
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {(showAll ? testimonials : testimonials.slice(0, 2)).map(
            (t, index) => (
              <TestimonialCard
                key={index}
                review={t.review}
                name={t.name}
                designation={t.designation}
                stars={t.stars}
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}
