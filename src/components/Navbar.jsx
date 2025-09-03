"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "Testimonial", href: "#testimonial" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 pointer-events-auto">
      <div className="container mx-auto flex items-center justify-between py-5 px-4">
        <div className="text-white text-lg font-semibold flex items-center gap-2">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            Cogni
          </span>
          <span className="text-zinc-100">AI</span>
        </div>

        <NavigationMenu className="hidden md:flex bg-zinc-900/40 backdrop-blur rounded-full px-4 py-2">
          <NavigationMenuList className="flex gap-4">
            {navLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <Link
                  href={link.href}
                  className={`px-4 py-1 text-sm rounded-full transition-colors ${
                    active === link.href.replace("#", "")
                      ? "bg-zinc-500 text-white"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-3">
          <Link href="#">
            <span className="text-sm text-zinc-300 hidden md:inline">Login</span>
          </Link>
          <Button className="rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-[1.02] transform transition duration-200 shadow-2xl px-4 py-2">
            Register
          </Button>
        </div>
      </div>
    </nav>
  );
}
