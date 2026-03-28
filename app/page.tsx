import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SearchEvolutionSection from "@/components/SearchEvolutionSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ComparisonSection from "@/components/ComparisonSection";
import ServicesSection from "@/components/ServicesSection";
import UseCasesSection from "@/components/UseCasesSection";
import VisibilityLabSection from "@/components/VisibilityLabSection";
import ImpactSection from "@/components/ImpactSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import ScrollToTopButton from "@/components/ScrollToTopButton";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SearchEvolutionSection />
      <ProblemSection />
      <SolutionSection />
      <ComparisonSection />
      <ServicesSection />
      <UseCasesSection />
      <VisibilityLabSection />
      <ImpactSection />
      <FAQSection />
      <ContactSection />
      <FooterSection />
      <ScrollToTopButton />
    </main>
  );
}
