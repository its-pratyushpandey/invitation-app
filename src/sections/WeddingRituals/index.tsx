import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { weddingData } from "@/data/weddingData";
import { RealisticRosePetal } from "@/sections/WeddingPage/components/FallingDecorations";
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
  const lastProgressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [scrollingUp, setScrollingUp] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.58;
      const raw = (viewportMid - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollingUp(clamped < lastProgressRef.current - 0.002);
      lastProgressRef.current = clamped;
      setProgress(clamped);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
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
          <p className="im-eyebrow gold-shimmer-text">Celebrations</p>
          <h2 id="rituals-heading" className="im-title">The Wedding Rituals</h2>
          <span className="im-bl-flourish" aria-hidden="true">❖</span>
        </motion.header>

        <div ref={timelineRef} className="im-banana-leaf__timeline">
          <div className="im-banana-leaf__track" aria-hidden="true">
            <div
              className="im-banana-leaf__track-fill"
              style={{ transform: `scaleY(${progress})` }}
            />
            <div
              className="im-banana-leaf__airplane"
              style={{
                top: `calc(${progress * 100}% - 30px)`,
                transform: `rotate(${scrollingUp ? 180 : 0}deg)`,
              }}
            >
              <img src="/assets/golden-airplane.jpg" alt="" />
            </div>
          </div>

          {weddingData.events.map((event, idx) => {
            const nodeThreshold = (idx + 0.35) / weddingData.events.length;
            const passed = progress >= nodeThreshold - 0.08;
            // Safety guarantee: force-reveal any card once timeline progress reaches near it
            const forceReveal = progress >= idx / weddingData.events.length - 0.18;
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
