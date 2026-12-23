const items = [
  { label: "॥ श्री गणेशाय नमः ॥", href: "#opening" },
  { label: "Shubh Vivah", href: "#opening" },
  { label: "Aashirwad & Blessings", href: "#invitation" },
  { label: "Sacred Union", href: "#couple" },
  { label: "Save The Date", href: "#save-the-date" },
  { label: "Vedic Rituals", href: "#rituals" },
  { label: "Saptapadi & RSVP", href: "#rsvp" },
];

export const WeddingMarquee = () => (
  <nav aria-label="Wedding sections" className="wedding-marquee">
    <div className="marquee-track">
      {[0, 1].map((dup) => (
        <div
          key={dup}
          className="marquee-content"
          aria-hidden={dup === 1 ? "true" : undefined}
        >
          {items.map((item) => (
            <span key={`${dup}-${item.label}`} style={{ display: "inline-flex", alignItems: "center", gap: 42 }}>
              <a href={item.href} tabIndex={dup === 1 ? -1 : 0}>
                {item.label}
              </a>
              <span className="marquee-star" aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </nav>
);
