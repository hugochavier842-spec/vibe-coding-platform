"use client";

import { PackCard } from "./pack-card";

const packs = [
  {
    name: "Essentiel",
    tagline: "Le strict necessaire, bien fait",
    price: 150,
    items: [
      { category: "Ecriture", item: "Stylo Bic Cristal" },
      { category: "Transport", item: "Carte Navigo mensuelle" },
      { category: "Tech", item: "Smartphone reconditionne" },
      { category: "Montre", item: "Casio F-91W" },
      { category: "Sac", item: "Sac a dos Eastpak" },
    ],
  },
  {
    name: "Confort",
    tagline: "La qualite au quotidien",
    price: 1500,
    items: [
      { category: "Ecriture", item: "Parker Jotter" },
      { category: "Transport", item: "Renault Clio neuve" },
      { category: "Tech", item: "MacBook Air M3" },
      { category: "Montre", item: "Seiko Presage" },
      { category: "Sac", item: "Samsonite cuir" },
    ],
  },
  {
    name: "Excellence",
    tagline: "Le raffinement au quotidien",
    price: 15000,
    featured: true,
    items: [
      { category: "Ecriture", item: "Mont Blanc Meisterstuck" },
      { category: "Transport", item: "BMW Serie 3" },
      { category: "Tech", item: "MacBook Pro M4 Max" },
      { category: "Montre", item: "Omega Seamaster" },
      { category: "Sac", item: "Louis Vuitton Keepall" },
    ],
  },
  {
    name: "Prestige",
    tagline: "Sans compromis, sans limite",
    price: 150000,
    items: [
      { category: "Ecriture", item: "Mont Blanc Starwalker Or" },
      { category: "Transport", item: "Ferrari Roma" },
      { category: "Tech", item: "Setup complet sur mesure" },
      { category: "Montre", item: "Patek Philippe Nautilus" },
      { category: "Sac", item: "Hermes Birkin" },
    ],
  },
];

export function PacksSection() {
  return (
    <section id="packs" className="px-6 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-foreground mb-6 text-balance">
            Quatre niveaux, une philosophie
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Chaque pack est concu pour vous accompagner selon vos ambitions. Du
            pratique au prestigieux.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-start">
          {packs.map((pack, index) => (
            <PackCard
              key={pack.name}
              name={pack.name}
              tagline={pack.tagline}
              price={pack.price}
              items={pack.items}
              featured={pack.featured}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
