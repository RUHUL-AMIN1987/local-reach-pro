import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "How does 0.5-mile targeting work?",
    a: "We use advanced geolocation data to identify every household and business within a 0.5-mile radius of your location. Campaigns are then delivered exclusively to this hyper-local audience across all channels.",
  },
  {
    q: "Is this suitable for small businesses?",
    a: "Absolutely. Our platform was built specifically for small and medium local businesses — restaurants, salons, gyms, retail shops, and more. Plans start affordable and scale with you.",
  },
  {
    q: "How quickly can I see results?",
    a: "Most businesses see measurable increases in foot traffic and inquiries within the first 2–4 weeks. SMS and call campaigns often generate responses within hours.",
  },
  {
    q: "Which marketing channels are included?",
    a: "All plans include calls, SMS, email, direct mail postcards, and social media advertising. You can use any combination or all channels simultaneously.",
  },
  {
    q: "Do I need any marketing experience?",
    a: "Not at all. Our platform handles targeting, design, scheduling, and delivery. You just choose your area and campaign type — we handle the rest.",
  },
];

const FAQSection = () => (
  <section id="faq" className="py-24">
    <div className="container mx-auto px-4 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-sm font-medium text-accent uppercase tracking-wider mb-3">FAQ</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold">Frequently Asked Questions</h2>
      </motion.div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="glass-card px-6 border-none">
            <AccordionTrigger className="font-heading font-medium text-left hover:no-underline py-5">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
