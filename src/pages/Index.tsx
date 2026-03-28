import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorks from "@/components/landing/HowItWorks";
import Features from "@/components/landing/Features";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import DemoPreview from "@/components/landing/DemoPreview";
import Testimonials from "@/components/landing/Testimonials";
import CTASection from "@/components/landing/CTASection";
import FAQSection from "@/components/landing/FAQSection";
import Footer from "@/components/landing/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <HeroSection />
    <HowItWorks />
    <Features />
    <WhyChooseUs />
    <DemoPreview />
    <Testimonials />
    <CTASection />
    <FAQSection />
    <Footer />
  </div>
);

export default Index;
