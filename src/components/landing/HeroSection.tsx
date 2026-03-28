import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import heroMap from "@/assets/hero-map.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center hero-gradient-bg overflow-hidden pt-20">
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/10 blur-[100px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/10 blur-[120px]" />

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 text-xs font-medium text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
            Hyper-Local Marketing Platform
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Dominate Your{" "}
            <span className="gradient-text">Neighborhood</span>{" "}
            with Smart Marketing
          </h1>

          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            Reach every customer within a 0.5-mile radius using calls, SMS, postcards, email, and social media — all from one powerful platform.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button variant="hero" size="lg" className="text-base px-8">
              Get Started <ArrowRight className="ml-1" />
            </Button>
            <Button variant="heroOutline" size="lg" className="text-base px-8">
              <Play className="mr-1 w-4 h-4" /> See How It Works
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="font-heading font-bold text-2xl text-foreground">2,500+</span>
              <span>Local Businesses</span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="flex items-center gap-2">
              <span className="font-heading font-bold text-2xl text-foreground">94%</span>
              <span>Retention Rate</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden glow-primary">
            <img
              src={heroMap}
              alt="Map showing 0.5-mile radius targeting with location pins"
              width={1280}
              height={800}
              className="w-full h-auto rounded-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
