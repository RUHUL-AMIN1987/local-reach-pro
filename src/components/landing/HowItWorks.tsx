import { MapPinned, Rocket, Users } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: MapPinned,
    title: "Select Your Local Area",
    desc: "Define your 0.5-mile target radius around your business to pinpoint nearby customers.",
  },
  {
    icon: Rocket,
    title: "Launch Multi-Channel Campaigns",
    desc: "Activate calls, SMS, email, postcards, and social ads with a single click.",
  },
  {
    icon: Users,
    title: "Attract Nearby Customers",
    desc: "Watch foot traffic and conversions grow as your neighborhood discovers your business.",
  },
];

const HowItWorks = () => (
  <section id="how-it-works" className="py-24 relative">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-sm font-medium text-accent uppercase tracking-wider mb-3">Simple Process</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold">How It Works</h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 relative">
        {/* Connector line */}
        <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-px bg-gradient-to-r from-primary/40 via-accent/40 to-neon/40" />

        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass-card p-8 text-center relative group hover:border-primary/30 transition-colors"
          >
            <div className="w-14 h-14 rounded-xl gradient-bg-full flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
              <step.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="absolute top-4 right-4 text-xs font-heading font-bold text-muted-foreground/40">
              0{i + 1}
            </span>
            <h3 className="font-heading font-semibold text-lg mb-2">{step.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
