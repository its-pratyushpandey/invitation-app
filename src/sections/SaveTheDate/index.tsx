import { motion } from "framer-motion";
import { Countdown } from "@/sections/SaveTheDate/components/Countdown";
import { ScratchCard } from "@/sections/SaveTheDate/components/ScratchCard";

export const SaveTheDate = () => (
  <section id="save-the-date" className="im-gold-scratch" aria-labelledby="save-the-date-heading">
    <div className="im-gold-scratch__inner">
      <motion.header
        className="im-section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <p className="im-eyebrow gold-shimmer-text">A Little Surprise</p>
        <h2 id="save-the-date-heading" className="im-title">Save The Date</h2>
        <motion.div
          className="im-title-rule"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.1 }}
          aria-hidden="true"
        />
        <p className="im-subtitle">
          Scratch the golden card below to uncover the day our forever begins.
        </p>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.08 }}
      >
        <ScratchCard />
      </motion.div>

      <Countdown />
    </div>
  </section>
);
