"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface PackItem {
  category: string;
  item: string;
}

interface PackCardProps {
  name: string;
  tagline: string;
  price: number;
  items: PackItem[];
  featured?: boolean;
  index: number;
}

export function PackCard({
  name,
  tagline,
  price,
  items,
  featured = false,
  index,
}: PackCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className={cn(
        "relative flex flex-col p-8 md:p-10 rounded-sm border transition-all duration-300",
        featured
          ? "bg-foreground text-background border-foreground scale-105 shadow-2xl z-10"
          : "bg-card border-border hover:border-foreground/30"
      )}
    >
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-gold text-foreground text-xs tracking-widest uppercase px-4 py-1.5 rounded-full font-medium">
            Populaire
          </span>
        </div>
      )}

      <div className="mb-8">
        <h3
          className={cn(
            "text-2xl md:text-3xl font-serif mb-2",
            featured ? "text-background" : "text-foreground"
          )}
        >
          {name}
        </h3>
        <p
          className={cn(
            "text-sm tracking-wide",
            featured ? "text-background/70" : "text-muted-foreground"
          )}
        >
          {tagline}
        </p>
      </div>

      <div className="mb-8">
        <span
          className={cn(
            "text-4xl md:text-5xl font-serif",
            featured ? "text-background" : "text-foreground"
          )}
        >
          {formatPrice(price)}
        </span>
      </div>

      <div className="flex-1 space-y-4 mb-8">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <Check
              className={cn(
                "w-5 h-5 mt-0.5 flex-shrink-0",
                featured ? "text-gold" : "text-accent"
              )}
            />
            <div>
              <span
                className={cn(
                  "text-xs uppercase tracking-wider block mb-0.5",
                  featured ? "text-background/50" : "text-muted-foreground"
                )}
              >
                {item.category}
              </span>
              <span
                className={cn(
                  "text-sm",
                  featured ? "text-background" : "text-foreground"
                )}
              >
                {item.item}
              </span>
            </div>
          </div>
        ))}
      </div>

      <Button
        className={cn(
          "w-full py-6 text-sm tracking-widest uppercase transition-all",
          featured
            ? "bg-background text-foreground hover:bg-background/90"
            : "bg-foreground text-background hover:bg-foreground/90"
        )}
      >
        Choisir ce pack
      </Button>
    </motion.div>
  );
}
