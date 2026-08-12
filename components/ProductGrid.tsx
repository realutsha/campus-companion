import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  return (
    <section id="services" className="py-20 md:py-28 relative">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Choose What You Need
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 mb-2">
            Simple services. Student-friendly prices. No unnecessary complications.
          </p>
          <p className="text-sm font-medium text-emerald-400 font-bangla">
            সহজ, স্বচ্ছ ও সাশ্রয়ী।
          </p>
        </div>

        {/* 4 Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
