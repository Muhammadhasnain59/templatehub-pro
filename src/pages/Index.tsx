import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import TemplateGrid from "@/components/TemplateGrid";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Categories />
      <TemplateGrid />
      <PricingSection />
      <Footer />
    </div>
  );
};

export default Index;
