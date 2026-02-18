import HeroSection from "@/components/home/HeroSection";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyUsSection from "@/components/home/WhyUsSection";
import HowItWorks from "@/components/home/HowItWorks";
import AboutSnippet from "@/components/home/AboutSnippet";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <WhyUsSection />
      <HowItWorks />
      <AboutSnippet />
      <FinalCTA />
    </>
  );
}
