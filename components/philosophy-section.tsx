"use client";

import { motion } from "framer-motion";

const comparisons = [
  { min: "Stylo Bic", max: "Mont Blanc", category: "Ecriture" },
  { min: "Clio", max: "Ferrari", category: "Transport" },
  { min: "Casio", max: "Patek Philippe", category: "Horlogerie" },
  { min: "Eastpak", max: "Hermes", category: "Maroquinerie" },
];

export function PhilosophySection() {
  return (
    <section className="px-6 py-24 md:py-32 bg-foreground text-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif mb-6 text-balance">
            La philosophie du choix
          </h2>
          <p className="text-background/70 max-w-2xl mx-auto leading-relaxed text-lg">
            Dans la vie, il y a ceux qui se contentent du minimum et ceux qui
            visent le maximum. Les deux sont respectables. {"L'important, c'est"}
            de choisir.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {comparisons.map((item, index) => (
            <motion.div
              key={item.category}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center justify-between p-6 border border-background/20 rounded-sm"
            >
              <div className="text-left">
                <span className="text-xs tracking-widest uppercase text-background/50 block mb-1">
                  Minimum
                </span>
                <span className="text-lg font-serif">{item.min}</span>
              </div>
              <div className="flex flex-col items-center px-4">
                <span className="text-xs tracking-widest uppercase text-gold">
                  {item.category}
                </span>
                <div className="w-16 h-px bg-background/30 mt-2" />
              </div>
              <div className="text-right">
                <span className="text-xs tracking-widest uppercase text-background/50 block mb-1">
                  Maximum
                </span>
                <span className="text-lg font-serif">{item.max}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
