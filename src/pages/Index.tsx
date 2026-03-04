import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import MethodsSection from "@/components/MethodsSection";
import FileUploadSection from "@/components/FileUploadSection";
import ResultsSection from "@/components/ResultsSection";
import TeamSection from "@/components/TeamSection";
import ConclusionSection from "@/components/ConclusionSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <IntroSection />
      <MethodsSection />
      <FileUploadSection />
      <ResultsSection />
      <TeamSection />
      <ConclusionSection />
    </div>
  );
};

export default Index;
