import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TechMarquee } from "@/components/TechMarquee";
import { ServicesSection } from "@/components/ServicesSection";
import { ArchitectureSandbox } from "@/components/ArchitectureSandbox";
import { BeforeAfterComparison } from "@/components/BeforeAfterComparison";
import { MethodologySection } from "@/components/MethodologySection";
import { ContactFormSection } from "@/components/ContactFormSection";
import { FloatingActionDock } from "@/components/FloatingActionDock";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white text-slateDark-900 relative">
      <Navbar />
      <Hero />
      <TechMarquee />
      <ServicesSection />
      <ArchitectureSandbox />
      <BeforeAfterComparison />
      <MethodologySection />
      <ContactFormSection />
      <FloatingActionDock />
      <Footer />
    </main>
  );
}
