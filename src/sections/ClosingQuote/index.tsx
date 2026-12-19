import { motion } from "framer-motion";
import { weddingData } from "@/data/weddingData";

export const ClosingQuote = () => (
  <section id="closing" className="im-wedding-quote" aria-label="Closing blessing quote">
    <motion.p
      className="gold-shimmer-light"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {weddingData.closingQuote}
    </motion.p>
    <motion.div
      className="im-wedding-quote__rule"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      transition={{ duration: 0.9, delay: 0.15 }}
      viewport={{ once: true, amount: 0.2 }}
      aria-hidden="true"
    />
  </section>
);
