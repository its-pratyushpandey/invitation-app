import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { RsvpForm } from "@/sections/RsvpSection/components/RsvpForm";
import { SanatanSanskarCard } from "@/sections/RsvpSection/components/SanatanSanskarCard";

export const RsvpSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const img = backdropImgRef.current;
    if (!section || !img) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          img,
          { scale: 1.09, y: -12 },
          {
            scale: 1,
            y: 12,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          },
        );
      }, section);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="rsvp"
      className="im-guest-rsvp"
      aria-labelledby="rsvp-heading"
    >
      <motion.header
        className="im-section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <p className="im-rsvp-sanskrit-eyebrow">॥ स्नेह निमंत्रण ॥</p>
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
          We would love to know if you&apos;ll be celebrating this auspicious union with us.
        </p>
      </motion.header>

      <div className="im-rsvp-stage">
        {/* Panoramic pastel floral mandap framing behind the top & sides of both cards */}
        <div className="im-rsvp-backdrop" aria-hidden="true">
          <img ref={backdropImgRef} src="/assets/mandap-banner.webp" alt="" loading="lazy" decoding="async" />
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
            className="im-rsvp-sanatan-motion"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.08 }}
          >
            <SanatanSanskarCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
