import { Check, Send, Sparkles } from "lucide-react";
import { Product } from "@/data/products";
import { createTelegramOrderLink } from "@/lib/telegram";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const telegramUrl = createTelegramOrderLink(product.telegramMessage);

  return (
    <div
      className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-300 ${
        product.popular
          ? "popular-card"
          : "glass-panel glass-panel-hover"
      }`}
    >
      {/* Popular / Best Value Badge */}
      {product.popular && (
        <div className="absolute -top-3 right-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-zinc-950 text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-500/30">
          <Sparkles className="w-3.5 h-3.5" />
          <span>BEST VALUE</span>
        </div>
      )}

      {/* Top Header Information */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono font-bold tracking-widest text-emerald-400/90 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
            {product.number}
          </span>
          <span className="text-xs text-zinc-400 font-medium font-bangla">টেলিগ্রামে সরাসরি অর্ডার</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight">
          {product.name}
        </h3>

        <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
          {product.description}
        </p>

        {/* Price Display */}
        <div className="mb-6 pb-6 border-b border-white/10 flex items-baseline gap-1.5">
          <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {product.price}
          </span>
          <span className="text-xs text-zinc-400 uppercase tracking-wider font-medium">
            / complete package
          </span>
        </div>

        {/* Features List */}
        <div className="space-y-2.5 mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
            Included in this package:
          </p>
          {product.features.map((feature, index) => {
            const isFree = feature.includes("FREE");
            return (
              <div key={index} className="flex items-start gap-2.5 text-sm text-zinc-300">
                <div className="mt-0.5 rounded-full p-0.5 bg-emerald-500/10 text-emerald-400 flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span className={isFree ? "font-semibold text-emerald-400" : ""}>
                  {feature}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Pinned CTA Button */}
      <div className="pt-4 mt-auto">
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full inline-flex items-center justify-center gap-2 font-semibold px-5 py-3.5 rounded-xl text-sm transition-all duration-200 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
            product.popular
              ? "bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-md shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.01] active:scale-[0.99]"
              : "bg-white/10 hover:bg-white/20 text-white border border-white/15 hover:border-white/30 hover:scale-[1.01] active:scale-[0.99]"
          }`}
          aria-label={`Order ${product.name} for ${product.price} on Telegram`}
        >
          <Send className="w-4 h-4" />
          <span>Order Now →</span>
        </a>
      </div>
    </div>
  );
}
