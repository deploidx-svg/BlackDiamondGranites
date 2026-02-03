import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200 px-6 py-4",
        isScrolled ? "bg-transparent backdrop-blur-xl border-b border-white/20 shadow-2xl py-3" : "bg-transparent backdrop-blur-xl border-b border-white/15"
      )}
    >
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="font-heading font-bold text-2xl tracking-tighter text-white uppercase italic leading-none">
            BlackDiamondGranites
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.2em]">
          <a href="/" className="text-white hover:text-secondary transition-colors relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-secondary transition-all group-hover:w-full"></span>
          </a>
          <a href="/about" className="text-white/70 hover:text-white transition-colors relative group">
            About
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full"></span>
          </a>
          <a href="/technology" className="text-white/70 hover:text-white transition-colors relative group">
            Technology
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full"></span>
          </a>
          <a href="/products" className="text-white/70 hover:text-white transition-colors relative group">
            Products
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full"></span>
          </a>
          <a href="/impact-calculator" className="text-white/70 hover:text-white transition-colors relative group">
            Impact Calculator
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full"></span>
          </a>
          <a href="#" className="text-white/70 hover:text-white transition-colors relative group">
            Investors
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full"></span>
          </a>
        </nav>

        <button className="px-6 py-2 bg-secondary text-background hover:bg-white text-[11px] font-black uppercase tracking-widest transition-all shadow-lg hover:shadow-secondary/20">
          Partner With Us
        </button>
      </div>
    </header>
  );
}
