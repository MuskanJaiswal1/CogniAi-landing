"use client";

import { Mail, MapPin, Phone, ArrowUp } from "lucide-react";
import Link from "next/link";

export default function Footer() {
     const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-gradient-to-b from-black via-gray-950 to-gray-900 text-zinc-400">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">CogniAI</h2>
          <p className="text-sm leading-relaxed">
            AI-powered analytics platform helping businesses turn raw data into
            actionable insights with ease and efficiency.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#features" className="hover:text-white transition">
                Features
              </Link>
            </li>
            <li>
              <Link href="#pricing" className="hover:text-white transition">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="#testimonials" className="hover:text-white transition">
                Testimonials
              </Link>
            </li>
            <li>
              <Link href="#faq" className="hover:text-white transition">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#" className="hover:text-white transition">
                Blog
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition">
                Documentation
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition">
                Support
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-purple-400" />
              support@cogniai.com
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-purple-400" />
              +1 234 567 890
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-purple-400" />
              San Francisco, CA
            </li>
          </ul>
        </div>
      </div>

       <div className="border-t border-zinc-800 py-6 flex items-center justify-between px-6 max-w-7xl mx-auto text-sm text-zinc-500">
        <p>© {new Date().getFullYear()} CogniAI. All rights reserved.</p>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 bg-purple-500 text-white px-3 py-2 rounded-full text-xs font-medium hover:bg-purple-600 transition shadow-md cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
          Back to Top
        </button>
      </div>
    </footer>
  );
}
