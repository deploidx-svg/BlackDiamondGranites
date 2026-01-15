import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-linear-to-br from-white to-secondary rounded-sm rotate-45 flex items-center justify-center font-heading font-bold text-background text-lg -rotate-45">BD</div>
          <span className="font-heading font-bold text-xl tracking-tighter text-white uppercase italic">BlackDiamond<span className="text-secondary not-italic font-light">Granites</span></span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
          <a href="#" className="text-white hover:text-secondary transition-colors">Process</a>
          <a href="#" className="text-white/70 hover:text-white transition-colors">Sustainability</a>
          <a href="#" className="text-white/70 hover:text-white transition-colors">Products</a>
          <a href="#" className="text-white/70 hover:text-white transition-colors">Investors</a>
        </nav>

        <button className="px-5 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-widest transition-all">
          Contact
        </button>
      </div>
    </header>
  );
}
