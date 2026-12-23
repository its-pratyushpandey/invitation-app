import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export type CoupleCardProps = {
  variant: "bride" | "groom";
  imageUrl: string;
  imageAlt: string;
  role: string;
  name: string;
  parentsLabel: string;
  motherName: string;
  fatherName: string;
  delay?: number;
};

/**
 * Ornate multi-tier antique gold, diamond, and pearl circular mandala frame
 * wrapping the couple portrait inside the soft rose damask canvas.
 */
const DiamondFloralMandala = ({ variant }: { variant: "bride" | "groom" }) => {
  const goldId = `mandala-gold-ring-${variant}`;
  const diamondId = `mandala-diamond-${variant}`;
  return (
    <svg
      className="im-couple-sunburst"
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={goldId} cx="50%" cy="50%" r="50%">
          <stop offset="58%" stopColor="#fff2c8" />
          <stop offset="76%" stopColor="#dab058" />
          <stop offset="100%" stopColor="#9c6c22" />
        </radialGradient>
        <linearGradient id={diamondId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#f8f2e4" />
          <stop offset="100%" stopColor="#d9c6a0" />
        </linearGradient>
      </defs>

      <g transform="translate(180 180)">
        {/* 16 scalloped lotus filigree outer crowns */}
        {Array.from({ length: 16 }, (_, i) => (
          <g key={`o-${i}`} transform={`rotate(${i * 22.5})`}>
            <path
              d="M-19 -126 C-15 -158, 0 -170, 0 -170 C0 -170, 15 -158, 19 -126 C9 -133, -9 -133, -19 -126 Z"
              fill={`url(#${goldId})`}
              stroke="#8f621e"
              strokeWidth="1.1"
            />
            <path
              d="M-9 -132 C-6 -149, 0 -158, 0 -158 C0 -158, 6 -149, 9 -132 Z"
              fill="#fff8e6"
              stroke="#c29340"
              strokeWidth="0.9"
            />
            <path
              d="M0 -152 L4 -142 L0 -136 L-4 -142 Z"
              fill={`url(#${diamondId})`}
              stroke="#a87c32"
              strokeWidth="0.6"
            />
            <circle cx="0" cy="-167" r="2.6" fill="#fffaf0" stroke="#9e7028" strokeWidth="0.8" />
          </g>
        ))}

        {/* 16 secondary delicate pearl spikes between crowns */}
        {Array.from({ length: 16 }, (_, i) => (
          <g key={`s-${i}`} transform={`rotate(${i * 22.5 + 11.25})`}>
            <path
              d="M-8 -126 L0 -148 L8 -126 Z"
              fill="#d9ad54"
              stroke="#946622"
              strokeWidth="0.7"
            />
            <circle cx="0" cy="-152" r="2.8" fill="#ffffff" stroke="#b38436" strokeWidth="0.7" />
          </g>
        ))}

        {/* Thick antique gold braided halo ring + pearl stud track */}
        <circle r="127" stroke="#9c6c22" strokeWidth="2.2" fill="none" />
        <circle r="121" stroke={`url(#${goldId})`} strokeWidth="10" fill="none" />
        <circle r="115" stroke="#fff6de" strokeWidth="1.6" fill="none" />
        {Array.from({ length: 48 }, (_, i) => {
          const angle = (i * 7.5 * Math.PI) / 180;
          return (
            <circle
              key={`p-${i}`}
              cx={Math.cos(angle) * 121}
              cy={Math.sin(angle) * 121}
              r="2.4"
              fill={i % 2 === 0 ? "#ffffff" : "#fbe6a8"}
              stroke="#a8782c"
              strokeWidth="0.55"
            />
          );
        })}
      </g>
    </svg>
  );
};

const SPARKLES = [
  { top: "8%", left: "16%", delay: "0s", size: 6 },
  { top: "18%", right: "10%", delay: "1.1s", size: 5 },
  { top: "48%", left: "4%", delay: "1.8s", size: 4 },
  { top: "62%", right: "6%", delay: "0.7s", size: 6 },
  { bottom: "16%", left: "12%", delay: "2.3s", size: 5 },
  { bottom: "8%", right: "18%", delay: "0.4s", size: 7 },
  { top: "28%", left: "10%", delay: "1.4s", size: 4 },
  { bottom: "26%", right: "12%", delay: "2.0s", size: 4 },
];

export const CoupleCard = ({
  variant,
  imageUrl,
  imageAlt,
  role,
  name,
  parentsLabel,
  motherName,
  fatherName,
  delay = 0,
}: CoupleCardProps) => {
  const cardRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const check = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (check()) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "180px 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
    };
  }, []);

  return (
    <motion.article
      ref={cardRef}
      className={`im-couple-card im-couple-card--${variant}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.05 }}
    >
      <div className="im-couple-photo-wrap">
        <div className={`im-couple-photo-circle ${revealed ? "is-revealed" : ""}`}>
          <img src={imageUrl} alt={imageAlt} loading="eager" decoding="async" />
        </div>
        <DiamondFloralMandala variant={variant} />
        {SPARKLES.map((s, idx) => (
          <span
            key={idx}
            className="im-couple-twinkle"
            style={{
              top: s.top,
              bottom: s.bottom,
              left: s.left,
              right: s.right,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
            }}
            aria-hidden="true"
          />
        ))}
      </div>
      <p className="im-couple-role">{role}</p>
      <h3 className="im-couple-name">{name}</h3>
      <div className="im-couple-parents">
        <span className="im-couple-parents-rule" aria-hidden="true" />
        <p className="im-couple-parents-label">{parentsLabel}</p>
        <p className="im-couple-parents-names">
          {motherName}
          <br />
          <span className="im-couple-parents-amp">&amp;</span> {fatherName}
        </p>
      </div>
    </motion.article>
  );
};
