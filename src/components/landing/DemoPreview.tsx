import { motion } from "framer-motion";
import dashboardImg from "@/assets/dashboard-preview.jpg";

const DemoPreview = () => (
  <section className="py-24 relative overflow-hidden">
    <div className="absolute inset-0 hero-gradient-bg opacity-40" />
    <div className="container mx-auto px-4 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-sm font-medium text-accent uppercase tracking-wider mb-3">Product Preview</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold">Your Command Center</h2>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
          See campaign performance, manage channels, and track neighborhood engagement in real time.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto"
      >
        <div className="rounded-2xl overflow-hidden border border-border/50 glow-primary">
          <img
            src={dashboardImg}
            alt="Campaign analytics dashboard showing multi-channel marketing performance"
            loading="lazy"
            width={1280}
            height={800}
            className="w-full h-auto"
          />
        </div>
      </motion.div>
    </div>
  </section>
);

export default DemoPreview;
