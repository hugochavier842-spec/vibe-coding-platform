export function Footer() {
  return (
    <footer id="contact" className="px-6 py-16 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif text-foreground mb-4">MONSIEUR</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {"L'equipement masculin d'excellence. Du minimum au maximum, selon vos ambitions."}
            </p>
          </div>
          <div>
            <h4 className="text-sm tracking-widest uppercase text-foreground mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#packs" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                  Nos Packs
                </a>
              </li>
              <li>
                <a href="#philosophy" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                  Philosophie
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm tracking-widest uppercase text-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>contact@monsieur.fr</li>
              <li>+33 1 23 45 67 89</li>
              <li>Paris, France</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            2024 MONSIEUR. Tous droits reserves.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Mentions legales
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
