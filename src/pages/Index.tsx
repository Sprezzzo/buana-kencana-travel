import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import KeunggulanSection from "@/components/KeunggulanSection";
import PaketSection from "@/components/PaketSection";
import GaleriSection from "@/components/GaleriSection";
import TestimoniSection from "@/components/TestimoniSection";
import TentangSection from "@/components/TentangSection";
import KontakSection from "@/components/KontakSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <KeunggulanSection />
    <PaketSection />
    <GaleriSection />
    <TestimoniSection />
    <TentangSection />
    <KontakSection />
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default Index;
