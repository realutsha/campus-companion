import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import PortfolioFeatures from "@/components/PortfolioFeatures";
import HowItWorks from "@/components/HowItWorks";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#09090b] text-[#f4f4f5] antialiased selection:bg-emerald-500/30 selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProductGrid />
        <PortfolioFeatures />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
