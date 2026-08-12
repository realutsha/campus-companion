"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Send, Menu, X, Sparkles } from "lucide-react";
import { createTelegramOrderLink } from "@/lib/telegram";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  const telegramGeneralUrl = createTelegramOrderLink();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#09090b]/85 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20 py-3.5"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg p-1"
          aria-label="Campus Companion Home"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:border-emerald-400 transition-colors shadow-[0_0_12px_rgba(16,185,129,0.2)]">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-semibold text-lg sm:text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
            Campus <span className="text-zinc-400 group-hover:text-emerald-300">Companion</span>
          </span>
        </Link>

        {/* Center Nav Links - Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
          <Link
            href="#services"
            className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded px-2 py-1"
          >
            Services
          </Link>
          <Link
            href="#features"
            className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded px-2 py-1"
          >
            Portfolio Features
          </Link>
          <Link
            href="#how-it-works"
            className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded px-2 py-1"
          >
            How It Works
          </Link>
        </nav>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={telegramGeneralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-4 py-2.5 rounded-xl text-sm transition-all duration-200 shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/35 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 min-h-[44px]"
          >
            <Send className="w-4 h-4" />
            <span>Order on Telegram</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0e0e12] border-b border-white/10 px-6 py-5 mt-3 space-y-4 animate-in fade-in slide-in-from-top-3 duration-200">
          <nav className="flex flex-col space-y-3 text-base font-medium text-zinc-300">
            <Link
              href="#services"
              onClick={closeMenu}
              className="py-2 hover:text-emerald-400 transition-colors border-b border-white/5"
            >
              Services
            </Link>
            <Link
              href="#features"
              onClick={closeMenu}
              className="py-2 hover:text-emerald-400 transition-colors border-b border-white/5"
            >
              Portfolio Features
            </Link>
            <Link
              href="#how-it-works"
              onClick={closeMenu}
              className="py-2 hover:text-emerald-400 transition-colors"
            >
              How It Works
            </Link>
          </nav>
          <div className="pt-2">
            <a
              href={telegramGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-4 py-3 rounded-xl text-sm transition-all duration-200 shadow-md shadow-emerald-500/20 min-h-[44px]"
            >
              <Send className="w-4 h-4" />
              <span>টেলিগ্রামে সরাসরি অর্ডার করুন</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
