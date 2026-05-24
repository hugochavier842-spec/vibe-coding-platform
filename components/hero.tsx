"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl mx-auto"
      >
        <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-8">
          Dans la vie, soit le minimum, soit le maximum
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tight text-foreground mb-8 text-balance">
          Equipez-vous selon vos ambitions
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {"Du stylo Bic au Mont Blanc. De la Clio a la Ferrari. Choisissez votre niveau d'excellence."}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-12"
      >
        <a
          href="#packs"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="text-sm tracking-widest uppercase">Decouvrir</span>
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
