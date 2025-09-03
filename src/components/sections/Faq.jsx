"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import FaqItem from "@/components/ui/custom-ui/FaqItem";

export default function Faq() {
  const [showAll, setShowAll] = useState(false);

  const faqs = [
    {
      question: "What is CogniAI?",
      answer:
        "CogniAI is an AI-powered analytics platform that transforms raw data into actionable insights quickly and easily.",
    },
    {
      question: "What industries benefit from CogniAI?",
      answer:
        "CogniAI serves a wide range of industries including marketing, finance, healthcare, e-commerce, and more.",
    },
    {
      question: "How does the free plan work?",
      answer:
        "The free plan gives you access to core features with limited usage. You can upgrade anytime to unlock more benefits.",
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer:
        "Yes, you can cancel anytime without hidden charges. Your account will remain active until the end of the billing cycle.",
    },
    {
      question: "Do you offer custom enterprise solutions?",
      answer:
        "Absolutely! We provide tailored enterprise solutions with dedicated support. Contact our sales team for more details.",
    },
    {
      question: "Is my data secure with CogniAI?",
      answer:
        "Yes, we use enterprise-grade encryption and follow strict compliance protocols to ensure your data security.",
    },
    {
      question: "Do you provide onboarding support?",
      answer:
        "Yes, all paid plans include guided onboarding and dedicated support to help you get started quickly.",
    },
  ];

  return (
    <section id="faq" className="w-full py-20 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      <div className="container max-w-6xl mx-auto px-6 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="md:w-1/2 md:sticky md:top-20 self-start">
            <p className="text-sm text-purple-400 uppercase tracking-wide font-medium">
              Frequently Asked Questions
            </p>
            <h2 className="my-2 text-3xl md:text-4xl font-bold leading-tight">
              Your Questions Answered <br /> Everything You Need
            </h2>
            <p className="my-1 text-zinc-400">
              Find clear answers to common questions about our services, and
              features.
            </p>
            <Button
              variant="secondary"
              onClick={() => setShowAll(!showAll)}
              className="my-4 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 self-start md:self-center"
            >
              {showAll ? "Show Less FAQs" : "See All FAQs"}
            </Button>
          </div>

          {/* FAQ Items */}
          <div className="flex flex-col gap-4">
            {(showAll ? faqs : faqs.slice(0, 5)).map((faq, idx) => (
              <FaqItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
