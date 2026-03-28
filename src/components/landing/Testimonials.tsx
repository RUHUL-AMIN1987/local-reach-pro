import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Mitchell",
    business: "Owner, The Daily Grind Café",
    quote: "We saw a 40% increase in foot traffic within the first month. The postcard + SMS combo is a game-changer for local businesses.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    business: "Director, FitZone Gym",
    quote: "Finally a platform that lets me target the people who actually live near my gym. Our membership sign-ups doubled.",
    rating: 5,
  },
  {
    name: "Lisa Chen",
    business: "Founder, Bloom Florist",
    quote: "The automation saved me hours every week. I set up campaigns once and new customers keep walking through the door.",
    rating: 5,
  },
];

const Testimonials = () => (
  <section id="testimonials" className="py-24">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-sm font-medium text-accent uppercase tracking-wider mb-3">Social Proof</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold">What Our Clients Say</h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="glass-card p-7 flex flex-col"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed mb-6 flex-1">"{t.quote}"</p>
            <div>
              <p className="font-heading font-semibold text-sm">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.business}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
