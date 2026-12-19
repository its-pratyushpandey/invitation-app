import { motion } from "framer-motion";

export type CoupleCardProps = {
  variant: "bride" | "groom";
  imageUrl: string;
  imageAlt: string;
  role: string;
  name: string;
  parentDescription: string;
};

const SunburstMandalaFrame = () => (
  <svg
    className="im-couple-sunburst"
    viewBox="0 0 320 320"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="sun-gold" cx="50%" cy="50%" r="50%">
        <stop offset="56%" stopColor="#fbe7ad" />
        <stop offset="76%" stopColor="#d8ad55" />
        <stop offset="100%" stopColor="#a9792c" />
      </radialGradient>
    </defs>
    {/* 24 scalloped antique gold sunburst petals */}
    <g transform="translate(160 160)">
      {Array.from({ length: 24 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 15})`}>
          <path
            d="M-11 -110 C-7 -138, 7 -138, 11 -110 C6 -116, -6 -116, -11 -110 Z"
            fill="url(#sun-gold)"
            stroke="#9d6d24"
            strokeWidth="0.9"
          />
          <circle cx="0" cy="-126" r="2.8" fill="#fffaf0" stroke="#c9a05a" strokeWidth="0.8" />
          <circle cx="0" cy="-141" r="2.1" fill="#d8ad55" />
        </g>
      ))}
      {/* Inner double pearl rings */}
      <circle r="110" stroke="#c9a05a" strokeWidth="2.4" fill="none" />
      <circle r="102" stroke="#fbe7ad" strokeWidth="1.4" fill="none" />
      {Array.from({ length: 36 }, (_, i) => {
        const angle = (i * 10 * Math.PI) / 180;
        return (
          <circle
            key={i}
            cx={Math.cos(angle) * 106}
            cy={Math.sin(angle) * 106}
            r="2.1"
            fill="#fff8e8"
            stroke="#b58636"
            strokeWidth="0.6"
          />
        );
      })}
    </g>
  </svg>
);

export const CoupleCard = ({
  variant,
  imageUrl,
  imageAlt,
  role,
  name,
  parentDescription,
}: CoupleCardProps) => (
  <motion.article
    className={`im-couple-card im-couple-card--${variant}`}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    viewport={{ once: true, amount: 0.05 }}
  >
    <div className="im-couple-photo-wrap">
      <div className="im-couple-photo-circle">
        <img src={imageUrl} alt={imageAlt} loading="lazy" />
      </div>
      <SunburstMandalaFrame />
      <span className="im-couple-twinkle" style={{ top: 24, left: 48, animationDelay: "0s" }} aria-hidden="true" />
      <span className="im-couple-twinkle" style={{ top: 64, right: 26, animationDelay: "1.1s" }} aria-hidden="true" />
      <span className="im-couple-twinkle" style={{ bottom: 38, left: 32, animationDelay: "2s" }} aria-hidden="true" />
      <span className="im-couple-twinkle" style={{ bottom: 26, right: 62, animationDelay: "0.6s" }} aria-hidden="true" />
    </div>
    <p className="im-couple-role">{role}</p>
    <h3 className="im-couple-name">{name}</h3>
    <p className="im-couple-parent">{parentDescription}</p>
  </motion.article>
);
