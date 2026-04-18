import { Nav } from "@/components/nav";
import { HeroSection } from "@/components/sections/hero";
import { ProblemSection } from "@/components/sections/problem";
import { PhilosophySection } from "@/components/sections/philosophy";
import { LayersSection } from "@/components/sections/layers";
import { ArchitectureFlowSection } from "@/components/sections/architecture-flow";
import { CapabilitiesSection } from "@/components/sections/capabilities";
import { QuickstartSection } from "@/components/sections/quickstart";
import { BlogSection } from "@/components/sections/blog";
import { AuthorSection } from "@/components/sections/author";
import { CTASection } from "@/components/sections/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0B]">
      <Nav />
      <main>
        <HeroSection />
        <ProblemSection />
        <PhilosophySection />
        <LayersSection />
        <ArchitectureFlowSection />
        <CapabilitiesSection />
        <QuickstartSection />
        <BlogSection />
        <AuthorSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
