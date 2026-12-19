import { motion } from "framer-motion";
import { RsvpForm } from "@/sections/RsvpSection/components/RsvpForm";
import { VenueMap } from "@/sections/RsvpSection/components/VenueMap";

export const RsvpSection = () => (
  <section id="rsvp" className="im-guest-rsvp" aria-labelledby="rsvp-heading">
    <motion.header
      className="im-section-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.1 }}
    >
      <p className="im-eyebrow gold-shimmer-text">Kindly Respond</p>
      <h2 id="rsvp-heading" className="im-title">Will You Be Joining Us?</h2>
      <motion.div
        className="im-title-rule"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.9, delay: 0.12 }}
        viewport={{ once: true, amount: 0.1 }}
        aria-hidden="true"
      />
      <p className="im-subtitle">
        We would love to know if you&apos;ll be celebrating with us.
      </p>
    </motion.header>

    <div className="im-rsvp-stage">
      {/* Panoramic pastel floral mandap framing behind the top & sides of both cards */}
      <div className="im-rsvp-backdrop" aria-hidden="true">
        <img src="/assets/mandap-banner.jpg" alt="" loading="lazy" />
      </div>

      <div className="im-rsvp-grid">
        <motion.div
          className="im-rsvp-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.08 }}
        >
          <RsvpForm />
        </motion.div>

        <motion.div
          className="im-rsvp-map-motion"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.08 }}
        >
          <VenueMap />
        </motion.div>
      </div>
    </div>
  </section>
);
