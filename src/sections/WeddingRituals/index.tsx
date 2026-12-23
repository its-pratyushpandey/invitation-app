import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { weddingData } from "@/data/weddingData";
import { RealisticRosePetal } from "@/sections/WeddingPage/components/FallingDecorations";
import { MangalKalashSvg, SacredSwastikaIcon } from "@/components/SanatanMotifs";
import { RitualCard } from "./components/RitualCard";

const LOCAL_PETALS = [
  { left: "6%", delay: "0s", dur: "13s", drift: "32px", size: 13 },
  { left: "16%", delay: "2.4s", dur: "16s", drift: "-28px", size: 11 },
  { left: "27%", delay: "5.2s", dur: "14s", drift: "40px", size: 14 },
  { left: "39%", delay: "1.3s", dur: "17.5s", drift: "-36px", size: 12 },
  { left: "52%", delay: "6.8s", dur: "13.5s", drift: "30px", size: 13 },
  { left: "66%", delay: "3.1s", dur: "18s", drift: "-44px", size: 12 },
  { left: "78%", delay: "4.6s", dur: "15s", drift: "-30px", size: 14 },
  { left: "89%", delay: "0.7s", dur: "16.5s", drift: "-38px", size: 11 },
  { left: "94%", delay: "7.5s", dur: "14.2s", drift: "-24px", size: 13 },
];

export const WeddingRituals = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const trackFillRef = useRef<HTMLDivElement>(null);
  const kalashRef = useRef<HTMLDivElement>(null);
  const lastProgressRef = useRef(0);
  const lastAscendRef = useRef(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [revealStep, setRevealStep] = useState(-1);

  useEffect(() => {
    const timeline = timelineRef.current;
    const fill = trackFillRef.current;
    const kalash = kalashRef.current;
    if (!timeline || !fill || !kalash) return;

    const total = weddingData.events.length;

    const syncProgress = (clamped: number) => {
      const ascending = clamped < lastProgressRef.current - 0.004;
      if (ascending !== lastAscendRef.current) {
        lastAscendRef.current = ascending;
        kalash.classList.toggle("is-ascend", ascending);
      }
      lastProgressRef.current = clamped;

      const travelHeight = timeline.offsetHeight;
      gsap.set(fill, { scaleY: clamped });
      gsap.set(kalash, { y: clamped * travelHeight - 26 });

      let nextActive = -1;
      let nextReveal = -1;
      for (let i = 0; i < total; i++) {
        if (clamped >= (i + 0.35) / total - 0.08) nextActive = i;
        if (clamped >= i / total - 0.18) nextReveal = i;
      }
      setActiveStep((prev) => (prev === nextActive ? prev : nextActive));
      setRevealStep((prev) => (prev === nextReveal ? prev : nextReveal));
    };

    const st = ScrollTrigger.create({
      trigger: timeline,
      start: "top 62%",
      end: "bottom 58%",
      scrub: 0.45,
      onUpdate: (self) => syncProgress(self.progress),
    });

    // Ensure initial sync
    syncProgress(st.progress);

    return () => {
      st.kill();
    };
  }, []);

  return (
    <section id="rituals" className="im-banana-leaf" aria-labelledby="rituals-heading">
      {/* Section-scoped floating rose petals */}
      <div className="im-bl-petals" aria-hidden="true">
        {LOCAL_PETALS.map((p, idx) => (
          <span
            key={idx}
            className="im-bl-petal"
            style={
              {
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.dur,
                "--drift": p.drift,
              } as CSSProperties
            }
          >
            <RealisticRosePetal size={p.size} idSuffix={`bl-${idx}`} />
          </span>
        ))}
      </div>

      <div className="im-banana-leaf__inner">
        <motion.header
          className="im-section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <p className="im-bl-sanskrit-eyebrow">॥ मांगलिक कार्यक्रम ॥</p>
          <p className="im-eyebrow gold-shimmer-text">Celebrations</p>
          <h2 id="rituals-heading" className="im-title">The Wedding Rituals</h2>
          <div className="im-bl-flourish" aria-hidden="true">
            <span className="im-bl-flourish-line" />
            <SacredSwastikaIcon className="im-bl-flourish-swastika" />
            <span className="im-bl-flourish-gem">❖</span>
            <SacredSwastikaIcon className="im-bl-flourish-swastika" />
            <span className="im-bl-flourish-line" />
          </div>
        </motion.header>

        <div ref={timelineRef} className="im-banana-leaf__timeline">
          <div className="im-banana-leaf__track" aria-hidden="true">
            <div ref={trackFillRef} className="im-banana-leaf__track-fill" />
            <div
              ref={kalashRef}
              className="im-banana-leaf__kalash"
            >
              <MangalKalashSvg className="im-banana-leaf__kalash-svg" />
            </div>
          </div>

          {weddingData.events.map((event, idx) => {
            const passed = idx <= activeStep;
            // Safety guarantee: force-reveal any card once timeline progress reaches near it
            const forceReveal = idx <= revealStep;
            return (
              <div key={event.id} className="im-banana-leaf__event">
                <span
                  className={`im-banana-leaf__dot ${passed ? "is-passed" : ""}`}
                  aria-hidden="true"
                />
                <RitualCard event={event} index={idx} forceReveal={forceReveal} />
              </div>
            );
          })}
        </div>
      </div>

      <div className="im-toran-strip im-toran-marigold" aria-hidden="true" />
    </section>
  );
};
