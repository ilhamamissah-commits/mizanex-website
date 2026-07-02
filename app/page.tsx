import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import PackagingSection from "@/components/PackagingSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative w-full bg-void">
      <Nav />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <ArchitectureSection />
      <PackagingSection />
      <Footer />
    </main>
  );
}
