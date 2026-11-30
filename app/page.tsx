import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { BeforeAfterComparison } from "@/components/BeforeAfterComparison";
import { MethodologySection } from "@/components/MethodologySection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F5F2EE] text-[#1D1D1D] relative">
      <Navbar />
      <Hero />
      <ServicesSection />
      <BeforeAfterComparison />
      <MethodologySection />
      <Footer />
    </main>
  );
}
