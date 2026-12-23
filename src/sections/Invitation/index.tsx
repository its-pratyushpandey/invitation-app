import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { weddingData } from "@/data/weddingData";
import { GaneshaEmblem } from "@/components/GaneshaEmblem";

export const Invitation = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const plaqueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const plaque = plaqueRef.current;
    if (!section || !plaque) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          plaque,
          { y: 28, scale: 0.96, opacity: 0.85 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: plaque,
              start: "top 92%",
              end: "top 48%",
              scrub: 0.55,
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
      id="invitation"
      className="im-wording"
      aria-label="Wedding Invitation"
    >
      <div className="im-toran-strip im-toran-marigold" aria-hidden="true" />

      <div className="im-wording__wrap">
        <div ref={plaqueRef} className="im-wording__plaque">
          <img
            src="/assets/invitation-frame.webp"
            alt=""
            className="im-wording__frame-img"
            loading="lazy"
            decoding="async"
            aria-hidden="true"
          />

          <motion.div
            className="im-wording__inner"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.08 }}
          >
            <GaneshaEmblem className="im-wording__ganesha" />
            <p className="im-wording__shloka">{weddingData.blessing}</p>
            <p className="im-wording__host">
              {weddingData.brideMother}
              <br />
              <span className="im-wording__host-amp">&amp;</span> {weddingData.brideFather}
            </p>
            <p className="im-wording__request">{weddingData.invitation}</p>
            <h2 className="im-wording__names">
              <strong>{weddingData.bride}</strong>
              <span className="im-wording__connector">with</span>
              <strong>{weddingData.groom}</strong>
            </h2>
            <p className="im-wording__prefix">{weddingData.groomParentPrefix}</p>
            <p className="im-wording__family">
              {weddingData.groomMother}
              <br />
              <span className="im-wording__host-amp">&amp;</span> {weddingData.groomFather}
            </p>
            <p className="im-wording__date-note">{weddingData.dateLabel}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
