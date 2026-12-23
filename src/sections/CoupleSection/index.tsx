import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { weddingData } from "@/data/weddingData";
import { CoupleCard } from "@/sections/CoupleSection/components/CoupleCard";

const CenterLotusIcon = () => (
  <svg
    className="im-couple-lotus-svg"
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M32 10c-6 10-8 20-2 30 6-10 8-20 2-30Z"
      fill="#e8c373"
      stroke="#9f7027"
      strokeWidth="1.4"
    />
    <path
      d="M28 40C17 34 11 23 11 16c9 3 16 12 19 23"
      fill="#f4d996"
      stroke="#9f7027"
      strokeWidth="1.3"
    />
    <path
      d="M36 40c11-6 17-17 17-24-9 3-16 12-19 23"
      fill="#f4d996"
      stroke="#9f7027"
      strokeWidth="1.3"
    />
    <path
      d="M30 42C16 44 6 39 4 32c10-2 19 2 28 10"
      fill="#d8ad55"
      stroke="#9f7027"
      strokeWidth="1.2"
    />
    <path
      d="M34 42c14 2 24-3 26-10-10-2-19 2-28 10"
      fill="#d8ad55"
      stroke="#9f7027"
      strokeWidth="1.2"
    />
    <circle cx="32" cy="44" r="3.5" fill="#8b3a4b" />
    <path d="M18 49c8 4 20 4 28 0" stroke="#9f7027" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const CoupleSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<SVGElement>(".im-couple-sunburst").forEach((mandala, idx) => {
          gsap.fromTo(
            mandala,
            { rotate: idx % 2 === 0 ? -12 : 12 },
            {
              rotate: idx % 2 === 0 ? 18 : -18,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            },
          );
        });
      }, section);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="couple"
      className="im-couple-profile"
      aria-labelledby="couple-heading"
    >
      <div className="im-couple-profile__inner">
        {/* Corner blush floral sprays & swaying antique bells */}
        <img src="/assets/blush-floral-corner.webp" alt="" className="im-couple-corner im-couple-corner--tl" loading="lazy" decoding="async" aria-hidden="true" />
        <img src="/assets/blush-floral-corner.webp" alt="" className="im-couple-corner im-couple-corner--tr" loading="lazy" decoding="async" aria-hidden="true" />
        <img src="/assets/blush-floral-corner.webp" alt="" className="im-couple-corner im-couple-corner--bl" loading="lazy" decoding="async" aria-hidden="true" />
        <img src="/assets/blush-floral-corner.webp" alt="" className="im-couple-corner im-couple-corner--br" loading="lazy" decoding="async" aria-hidden="true" />
        <img src="/assets/hanging-bell.webp" alt="" className="im-couple-bell im-couple-bell--left" loading="lazy" decoding="async" aria-hidden="true" />
        <img src="/assets/hanging-bell.webp" alt="" className="im-couple-bell im-couple-bell--right" loading="lazy" decoding="async" aria-hidden="true" />

        <motion.header
          className="im-section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <p className="im-eyebrow gold-shimmer-text">Getting to Know Us</p>
          <h2 id="couple-heading" className="im-title">Meet The Couple</h2>
          <motion.div
            className="im-title-rule"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.1 }}
            aria-hidden="true"
          />
          <p className="im-subtitle">Two hearts, one beautiful journey together.</p>
        </motion.header>

        <div className="im-couple-profile__grid">
          <CoupleCard
            variant="bride"
            imageUrl={weddingData.brideImage}
            imageAlt={`Portrait of ${weddingData.brideFullName}`}
            role="The Bride"
            name={weddingData.brideFullName}
            parentsLabel="Beloved Daughter of"
            motherName={weddingData.brideMother}
            fatherName={weddingData.brideFather}
            delay={0}
          />

          <motion.div
            className="im-couple-connector"
            aria-hidden="true"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            viewport={{ once: true, amount: 0.1 }}
          >
            <span className="im-couple-connector-line" />
            <div className="im-couple-lotus-pulse">
              <CenterLotusIcon />
            </div>
            <span className="im-couple-connector-line" />
          </motion.div>

          <CoupleCard
            variant="groom"
            imageUrl={weddingData.groomImage}
            imageAlt={`Portrait of ${weddingData.groomFullName}`}
            role="The Groom"
            name={weddingData.groomFullName}
            parentsLabel="Beloved Son of"
            motherName={weddingData.groomMother}
            fatherName={weddingData.groomFather}
            delay={0.14}
          />
        </div>

        <motion.p
          className="im-couple-quote"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          {weddingData.coupleQuote}
        </motion.p>
      </div>

      <div className="im-toran-strip im-toran-drape" aria-hidden="true" />
    </section>
  );
};
