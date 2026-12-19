import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Clock, MapPin, Shirt } from "lucide-react";
import type { WeddingEvent } from "@/data/weddingData";
import { GaneshaEmblem } from "@/components/GaneshaEmblem";

type RitualCardProps = {
  event: WeddingEvent;
  index: number;
};

export const RitualCard = ({ event, index }: RitualCardProps) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const revealIfInView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInView()) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);

    const onScroll = () => {
      if (revealIfInView()) {
        window.removeEventListener("scroll", onScroll);
        io.disconnect();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const headingId = `ritual-event-${event.id}`;

  return (
    <div ref={wrapRef}>
      <article
        className={`im-bl-card ${index % 2 === 1 ? "is-even" : ""} ${visible ? "is-visible" : ""}`}
        aria-labelledby={headingId}
      >
        <img
          src="/assets/ritual-card-frame.jpg"
          alt=""
          className="im-bl-frame"
          aria-hidden="true"
        />
        <GaneshaEmblem className="im-bl-watermark" />

        <div className="im-bl-content">
          <p className="im-bl-number">Event {index + 1}</p>
          <h3 id={headingId} className="im-bl-name">
            {event.name}
          </h3>
          <div className="im-bl-divider" aria-hidden="true">
            <span />
            ❖
            <span />
          </div>

          <div className="im-bl-meta">
            <div className="im-bl-meta-row">
              <Clock aria-hidden="true" />
              <span>
                <strong>{event.shortDate}</strong> · {event.time}
              </span>
            </div>
            <div className="im-bl-meta-row">
              <MapPin aria-hidden="true" />
              <span>{event.venue}</span>
            </div>
          </div>

          <div className="im-bl-dress">
            <small>Dress Code</small>
            <span>
              <Shirt aria-hidden="true" />
              {event.dressCode}
            </span>
          </div>

          {event.note && <p className="im-bl-note">{event.note}</p>}

          <a
            href={event.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="im-bl-map-link"
          >
            Directions <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </article>
    </div>
  );
};
