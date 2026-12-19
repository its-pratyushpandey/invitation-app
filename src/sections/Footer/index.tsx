import { motion } from "framer-motion";
import { weddingData } from "@/data/weddingData";

const HEARTS = [
  { left: "8%", size: 15, delay: "0s", dur: "7.2s" },
  { left: "18%", size: 22, delay: "1.4s", dur: "8.8s" },
  { left: "28%", size: 13, delay: "2.8s", dur: "6.5s" },
  { left: "40%", size: 19, delay: "0.8s", dur: "9.4s" },
  { left: "52%", size: 16, delay: "3.2s", dur: "7.6s" },
  { left: "64%", size: 24, delay: "1.9s", dur: "8.5s" },
  { left: "74%", size: 14, delay: "4.1s", dur: "6.9s" },
  { left: "82%", size: 18, delay: "2.3s", dur: "9.1s" },
  { left: "89%", size: 15, delay: "0.5s", dur: "8.2s" },
  { left: "94%", size: 20, delay: "3.7s", dur: "7.9s" },
];

const HeartSvg = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

export const Footer = () => (
  <footer className="im-love-footer">
    <div className="im-footer-hearts" aria-hidden="true">
      {HEARTS.map((h, i) => (
        <span
          key={i}
          className="im-footer-heart"
          style={{
            left: h.left,
            animationDelay: h.delay,
            animationDuration: h.dur,
          }}
        >
          <HeartSvg size={h.size} />
        </span>
      ))}
    </div>

    <motion.div
      className="im-footer-shrine"
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.12 }}
    >
      <img
        src="/assets/ganesha-shrine.jpg"
        alt="Lord Ganesha temple arch blessing"
        loading="lazy"
      />
      <div className="im-footer-shrine-feather" aria-hidden="true" />
    </motion.div>

    <h2 className="im-footer-names gold-shimmer-text">
      {weddingData.bride} &amp; {weddingData.groom}
    </h2>

    <div className="im-footer-divider" aria-hidden="true">
      <span />
      ❦ ✿ ❦
      <span />
    </div>

    <p className="im-footer-elders">{weddingData.hosts}</p>
    <p className="im-footer-elders">{weddingData.familyName}</p>

    <p className="im-footer-contacts">
      Contact –{" "}
      {weddingData.contacts.map((c, i) => (
        <span key={c.number}>
          <a href={`tel:${c.number}`}>{c.label}</a>
          {i < weddingData.contacts.length - 1 && ", "}
        </span>
      ))}
    </p>

    <div className="im-footer-meta">
      <strong>{weddingData.dateLabel}</strong>
      <br />
      {weddingData.primaryVenueSummary}
      <br />
      <span style={{ opacity: 0.82 }}>
        With heartfelt gratitude for your gracious presence and blessings.
      </span>
    </div>
  </footer>
);
