import { useEffect, useRef, useState } from "react";
import { Calendar, Shirt, Sparkles } from "lucide-react";
import type { WeddingEvent } from "@/data/weddingData";
import { GaneshaEmblem } from "@/components/GaneshaEmblem";

type RitualCardProps = {
  event: WeddingEvent;
  index: number;
  forceReveal?: boolean;
};

export const RitualCard = ({ event, index, forceReveal = false }: RitualCardProps) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (forceReveal) {
      setVisible(true);
      return;
    }
    const el = wrapRef.current;
    if (!el || visible) return;

    const check = () => {
      const rect = el.getBoundingClientRect();
      // Reveal generously if entering or already above the bottom of the viewport
      if (rect.top < window.innerHeight * 1.06) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (check()) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "180px 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
    };
  }, [forceReveal, visible]);

  const headingId = `ritual-event-${event.id}`;

  return (
    <div ref={wrapRef} className="im-bl-card-outer">
      <article
        className={`im-bl-card ${index % 2 === 1 ? "is-even" : ""} ${visible ? "is-visible" : ""}`}
        aria-labelledby={headingId}
      >
        <div className="im-bl-sway-inner">
          <img
            src="/assets/ritual-card-frame.webp"
            alt=""
            className="im-bl-frame"
            loading="lazy"
            decoding="async"
            aria-hidden="true"
          />
          <GaneshaEmblem className="im-bl-watermark" />

          <div className="im-bl-content">
            <p className="im-bl-number">Event {index + 1}</p>
            <h3 id={headingId} className="im-bl-name">
              {event.name}
            </h3>
            <p className="im-bl-sanskrit">{event.sanskritTitle}</p>

            <div className="im-bl-divider" aria-hidden="true">
              <span />
              ❖
              <span />
            </div>

            <div className="im-bl-date-pill">
              <Calendar aria-hidden="true" />
              <strong>{event.shortDate}</strong>
            </div>

            <p className="im-bl-significance">{event.significance}</p>

            {event.dressCode && (
              <div className="im-bl-dress">
                <small>Dress Code</small>
                <span>
                  <Shirt aria-hidden="true" />
                  {event.dressCode}
                </span>
              </div>
            )}

            {event.blessing && (
              <p className="im-bl-blessing">
                <Sparkles aria-hidden="true" />
                <span>{event.blessing}</span>
              </p>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};
