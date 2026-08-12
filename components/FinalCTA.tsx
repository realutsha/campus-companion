import { Send, Sparkles } from "lucide-react";
import { createTelegramOrderLink } from "@/lib/telegram";

export default function FinalCTA() {
  const telegramGeneralUrl = createTelegramOrderLink();

  return (
    <section className="py-20 md:py-28 relative">
      {/* Background Glow Effect */}
      <div className="absolute inset-0 max-w-4xl mx-auto h-[350px] bg-emerald-500/10 rounded-3xl blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="rounded-3xl p-8 sm:p-12 md:p-16 text-center border border-emerald-500/30 bg-gradient-to-b from-[#16161b] to-[#0e0e12] shadow-[0_0_50px_-15px_rgba(16,185,129,0.2)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="font-bangla">সহজ যোগাযোগ ও আলোচনা</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Need Something Done?
          </h2>

          <p className="text-base sm:text-xl text-zinc-300 max-w-xl mx-auto mb-8 leading-relaxed">
            Choose a service and place your order directly through Telegram.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={telegramGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold px-8 py-4 rounded-xl text-base sm:text-lg transition-all duration-200 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 min-h-[48px]"
            >
              <Send className="w-5 h-5" />
              <span>Order on Telegram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
