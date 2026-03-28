import { Target, Layers, TrendingUp, Zap } from "lucide-react";
import { motion } from "framer-motion";

const usps = [
  { icon: Target, title: "Hyper-Local Targeting", desc: "Precision marketing within a 0.5-mile radius of your business." },
  { icon: Layers, title: "All-in-One Platform", desc: "Every marketing channel unified in a single, easy-to-use dashboard." },
  { icon: TrendingUp, title: "High Conversion Rates", desc: "Neighborhood-focused campaigns convert 3x more than broad campaigns." },
  { icon: Zap, title: "Easy Automation", desc: "Set up once, let smart automation handle the rest around the clock." },
];

const WhyChooseUs = () => (
  <section id="why-us" className="py-24">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-sm font-medium text-accent uppercase tracking-wider mb-3">Advantages</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold">Why Businesses Choose Us</h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {usps.map((u, i) => (
          <motion.div
            key={u.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-7 text-center group hover:border-neon/30 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-full bg-neon/10 flex items-center justify-center mx-auto mb-4 group-hover:glow-neon transition-all">
              <u.icon className="w-6 h-6 text-neon" />
            </div>
            <h3 className="font-heading font-semibold mb-2">{u.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{u.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
