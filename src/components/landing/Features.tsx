import { Phone, MessageSquare, Mail, Send, Share2, Image } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Phone, title: "Call Marketing", desc: "Automated and personal call campaigns to connect directly with local prospects." },
  { icon: MessageSquare, title: "SMS Campaigns", desc: "Instant text message outreach with high open rates and quick responses." },
  { icon: Image, title: "Direct Mail / Postcards", desc: "Beautiful, targeted postcards delivered straight to nearby mailboxes." },
  { icon: Mail, title: "Email Marketing", desc: "Personalized email sequences that nurture leads into loyal customers." },
  { icon: Share2, title: "Social Media Ads", desc: "Geo-targeted ads on Facebook, Instagram, and more within your radius." },
  { icon: Send, title: "Smart Automation", desc: "Set it and forget it — AI-powered scheduling across every channel." },
];

const Features = () => (
  <section id="features" className="py-24 relative">
    <div className="absolute inset-0 hero-gradient-bg opacity-50" />
    <div className="container mx-auto px-4 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-sm font-medium text-accent uppercase tracking-wider mb-3">Channels</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold">Powerful Marketing Channels</h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-7 group hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-11 h-11 rounded-lg bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-colors">
              <f.icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-heading font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
