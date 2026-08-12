import { ArrowDown, Send, Code, FileText, Presentation, FolderGit2 } from "lucide-react";
import { createTelegramOrderLink } from "@/lib/telegram";

export default function Hero() {
  const telegramGeneralUrl = createTelegramOrderLink();

  const previewCards = [
    {
      icon: Code,
      title: "Portfolio & CV",
      tag: "Live Demo",
      price: "৳499",
      accent: "from-emerald-500/20 to-teal-500/10",
      border: "border-emerald-500/30",
    },
    {
      icon: FileText,
      title: "Assignment + Slides",
      tag: "Doc/PPT",
      price: "৳299",
      accent: "from-blue-500/20 to-indigo-500/10",
      border: "border-blue-500/30",
    },
    {
      icon: Presentation,
      title: "Project Support",
      tag: "University",
      price: "৳499",
      accent: "from-violet-500/20 to-purple-500/10",
      border: "border-violet-500/30",
    },
    {
      icon: FolderGit2,
      title: "Full Deployment",
      tag: "Best Value",
      price: "৳599",
      accent: "from-emerald-500/30 to-cyan-500/20",
      border: "border-emerald-400/50",
    },
  ];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-emerald-500/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[250px] bg-cyan-500/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        {/* Starting Price Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold mb-6 shadow-[0_0_15px_rgba(16,185,129,0.15)] animate-in fade-in zoom-in duration-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Starting from ৳299</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6">
          Digital Services for <span className="bg-gradient-to-r from-white via-zinc-200 to-emerald-400 bg-clip-text text-transparent">Students.</span>
        </h1>

        {/* Supporting Copy (English) */}
        <p className="text-base sm:text-xl text-zinc-300 max-w-2xl mx-auto mb-3 font-normal leading-relaxed">
          Portfolios, assignments, presentations &amp; university projects — simple, affordable, and ready when you need them.
        </p>

        {/* Supporting Copy (Bangla) */}
        <p className="text-sm sm:text-base text-emerald-400/90 font-medium font-bangla mb-10 tracking-wide">
          সময় বাঁচান, পড়াশোনায় ফোকাস করুন।
        </p>

        {/* Hero CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 max-w-md mx-auto sm:max-w-none">
          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-zinc-200 text-zinc-950 font-semibold px-7 py-3.5 rounded-xl text-base transition-all duration-200 shadow-lg shadow-white/10 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 min-h-[48px]"
          >
            <span>View Services</span>
            <ArrowDown className="w-4 h-4" />
          </a>
          <a
            href={telegramGeneralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-100 border border-white/15 hover:border-emerald-500/50 font-semibold px-7 py-3.5 rounded-xl text-base transition-all duration-200 shadow-lg shadow-black/40 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 min-h-[48px]"
          >
            <Send className="w-4 h-4 text-emerald-400" />
            <span>Order on Telegram</span>
          </a>
        </div>

        {/* Hero Visual: Lightweight Floating Service Cards */}
        <div className="pt-4 border-t border-white/10 max-w-4xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-6">
            Featured student workflows
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-left">
            {previewCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl bg-gradient-to-b ${card.accent} bg-[#121216] border ${card.border} backdrop-blur-sm transition-all duration-200 hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-emerald-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/10 text-zinc-300">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm text-white mb-1">{card.title}</h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-zinc-400">From</span>
                    <span className="text-sm font-bold text-emerald-400">{card.price}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
