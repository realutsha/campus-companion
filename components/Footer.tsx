import Link from "next/link";
import { Send, Sparkles } from "lucide-react";
import { createTelegramOrderLink } from "@/lib/telegram";

export default function Footer() {
  const telegramGeneralUrl = createTelegramOrderLink();

  return (
    <footer className="border-t border-white/10 py-12 md:py-16 bg-[#070709] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Brand & Tagline */}
        <div className="space-y-2">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <div className="w-6 h-6 rounded-md bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-lg text-white tracking-tight">
              Campus Companion
            </span>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm">
            Affordable digital solutions for university students.
          </p>
        </div>

        {/* Minimal Navigation Links */}
        <div className="flex items-center flex-wrap justify-center gap-6 text-sm text-zinc-400">
          <Link href="#services" className="hover:text-white transition-colors">
            Services
          </Link>
          <Link href="#features" className="hover:text-white transition-colors">
            Portfolio
          </Link>
          <Link href="#how-it-works" className="hover:text-white transition-colors">
            How It Works
          </Link>
          <a
            href={telegramGeneralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Telegram</span>
          </a>
        </div>

        {/* Copyright */}
        <div className="text-xs text-zinc-400">
          © 2026 Campus Companion. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
