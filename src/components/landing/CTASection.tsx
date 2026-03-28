import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CTASection = () => (
  <section className="py-24 relative">
    <div className="absolute inset-0 cta-section-bg" />
    <div className="container mx-auto px-4 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card max-w-3xl mx-auto text-center p-12 md:p-16 glow-primary"
      >
        <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
          Start Growing <span className="gradient-text">Locally</span> Today
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          Join thousands of businesses using hyper-local marketing to dominate their neighborhood and drive real results.
        </p>
        <Button variant="hero" size="lg" className="text-base px-10">
          Get Started Now <ArrowRight className="ml-1" />
        </Button>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
