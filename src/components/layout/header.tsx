"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/ask", label: "Ask HaqAI" },
  { href: "/library", label: "Rights Library" },
  { href: "/complaint", label: "Complaint Generator" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-bold text-haq-blue">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-haq-green text-white">
            <Scale className="h-5 w-5" />
          </div>
          <span className="text-xl">
            Haq<span className="text-haq-green">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-haq-green-light hover:text-haq-green"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher />
          <Button asChild size="sm">
            <Link href="/ask">Get Help Now</Link>
          </Button>
        </div>

        <button
          type="button"
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div className={cn("border-t bg-white lg:hidden", mobileOpen ? "block" : "hidden")}>
        <nav className="container mx-auto flex flex-col gap-1 px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-haq-green-light"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2">
            <LanguageSwitcher className="w-full justify-center" />
          </div>
          <Button asChild className="mt-2">
            <Link href="/ask" onClick={() => setMobileOpen(false)}>
              Get Help Now
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
