import { ArchitectureModal } from "@/components/ArchitectureModal";
import { ArchitectureShowcase } from "@/components/ArchitectureShowcase";
import { CommandPalette } from "@/components/CommandPalette";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Education, Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PortfolioProvider } from "@/components/PortfolioProvider";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ProofSection } from "@/components/ProofSection";
import { TechMatrix } from "@/components/TechMatrix";

export default function Home() {
  return (
    <PortfolioProvider>
      <Navbar />
      <main>
        <Hero />
        <ProjectGrid />
        <ExperienceSection />
        <ArchitectureShowcase />
        <ProofSection />
        <TechMatrix />
        <Education />
      </main>
      <Footer />
      <ArchitectureModal />
      <CommandPalette />
    </PortfolioProvider>
  );
}
