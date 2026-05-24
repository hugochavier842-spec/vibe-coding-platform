"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="/" className="text-2xl font-serif tracking-tight text-foreground">
          MONSIEUR
        </a>
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#packs"
            className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            Packs
          </a>
          <a
            href="#philosophy"
            className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            Philosophie
          </a>
          <a
            href="#contact"
            className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </a>
        </nav>
        <a
          href="#packs"
          className="text-sm tracking-widest uppercase border border-foreground px-5 py-2 text-foreground hover:bg-foreground hover:text-background transition-all"
        >
          Commander
        </a>
      </div>
    </header>
  );
}
