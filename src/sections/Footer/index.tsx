import { weddingData } from "@/data/weddingData";

const HEARTS = [
  { left: "10%", size: 14, delay: "0s", dur: "7.2s" },
  { left: "22%", size: 20, delay: "1.4s", dur: "8.8s" },
  { left: "34%", size: 12, delay: "2.8s", dur: "6.5s" },
  { left: "48%", size: 18, delay: "0.8s", dur: "9.4s" },
  { left: "62%", size: 15, delay: "3.2s", dur: "7.6s" },
  { left: "74%", size: 22, delay: "1.9s", dur: "8.5s" },
  { left: "86%", size: 13, delay: "4.1s", dur: "6.9s" },
  { left: "92%", size: 16, delay: "2.3s", dur: "9.1s" },
];

export const Footer = () => (
  <footer className="im-love-footer">
    <div className="im-footer-hearts" aria-hidden="true">
      {HEARTS.map((h, i) => (
        <span
          key={i}
          className="im-footer-heart"
          style={{
            left: h.left,
            fontSize: h.size,
            animationDelay: h.delay,
            animationDuration: h.dur,
          }}
        >
          ♥
        </span>
      ))}
    </div>

    <div className="im-footer-shrine">
      <img
        src="/assets/ganesha-shrine.jpg"
        alt="Lord Ganesha temple arch blessing"
        loading="lazy"
      />
    </div>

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
      <span style={{ opacity: 0.8 }}>
        With heartfelt gratitude for your gracious presence and blessings.
      </span>
    </div>
  </footer>
);
