import { useEffect, useRef, useState } from "react";
import { weddingData } from "@/data/weddingData";
import { RitualCard } from "./components/RitualCard";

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
      const viewportMid = window.innerHeight * 0.55;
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
      <div className="im-banana-leaf__inner">
        <header className="im-section-heading">
          <p className="im-eyebrow gold-shimmer-text">Celebrations</p>
          <h2 id="rituals-heading" className="im-title">The Wedding Rituals</h2>
          <span className="im-bl-flourish" aria-hidden="true">❖</span>
        </header>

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
            const nodeThreshold = (idx + 0.5) / weddingData.events.length;
            const passed = progress >= nodeThreshold - 0.04;
            return (
              <div key={event.id} className="im-banana-leaf__event">
                <span
                  className={`im-banana-leaf__dot ${passed ? "is-passed" : ""}`}
                  aria-hidden="true"
                />
                <RitualCard event={event} index={idx} />
              </div>
            );
          })}
        </div>
      </div>

      <div className="im-toran-strip im-toran-marigold" aria-hidden="true" />
    </section>
  );
};
