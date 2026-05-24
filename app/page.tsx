import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { PacksSection } from "@/components/packs-section";
import { PhilosophySection } from "@/components/philosophy-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <PacksSection />
      <PhilosophySection />
      <Footer />
    </main>
  );
}
