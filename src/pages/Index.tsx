import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import VerticalsSection from "@/components/VerticalsSection";
import BidMarketplace from "@/components/BidMarketplace";
import ClimateWidget from "@/components/ClimateWidget";
import TrustBar from "@/components/TrustBar";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <VerticalsSection />
        <BidMarketplace />
        <ClimateWidget />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
