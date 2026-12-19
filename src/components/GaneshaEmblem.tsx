import { useId } from "react";

type GaneshaEmblemProps = {
  className?: string;
  color?: string;
};

/**
 * Rich, filled burgundy calligraphic Lord Ganesha emblem styled after classic
 * North Indian wedding patrika motifs.
 */
export const GaneshaEmblem = ({ className, color = "#7b1d2e" }: GaneshaEmblemProps) => {
  const uid = useId().replace(/:/g, "");
  const gradId = `ganesha-fill-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 140 164"
      role="img"
      aria-label="Shri Ganeshay Namah emblem"
      fill="none"
    >
      <defs>
        <linearGradient id={gradId} x1="30" y1="8" x2="110" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8d2438" />
          <stop offset="55%" stopColor={color} />
          <stop offset="100%" stopColor="#5c1421" />
        </linearGradient>
      </defs>

      {/* Ornamental Tilak & Mukut flame crown */}
      <path
        d="M70 10c-5 9-12 15-12 22 0 6 5 10 12 10s12-4 12-10c0-7-7-13-12-22Zm0 11c2.5 4 5 7.5 5 11a5 5 0 0 1-10 0c0-3.5 2.5-7 5-11Z"
        fill={`url(#${gradId})`}
      />
      {/* Stacked Mukut tiers */}
      <path
        d="M44 43c8-7 17-10 26-10s18 3 26 10c-4 1-7-1-11-2-5-2-10-3-15-3s-10 1-15 3c-4 1-7 3-11 2Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M36 53c10-9 22-13 34-13s24 4 34 13c-5 1.5-10-1.5-15-3.5-6-2-12-3-19-3s-13 1-19 3c-5 2-10 5-15 3.5Z"
        fill={`url(#${gradId})`}
      />

      {/* Calligraphic Tilak stroke on forehead */}
      <path
        d="M66 52c1 4 2.5 7 4 9.5 1.5-2.5 3-5.5 4-9.5-1.5 2.2-2.7 3.8-4 5.2-1.3-1.4-2.5-3-4-5.2Z"
        fill="#c9a05a"
      />
      <circle cx="70" cy="64" r="2.2" fill="#c9a05a" />

      {/* Left flowing ear brushstroke */}
      <path
        d="M47 64c-11-8-27-5-32 7-5 12 2 29 18 31 9 1 16-4 18-11-2 2-6 4-11 4-10 0-17-9-16-19 1-9 10-15 19-11 1.6.7 3 1.4 4-1Z"
        fill={`url(#${gradId})`}
      />

      {/* Right flowing ear brushstroke */}
      <path
        d="M93 64c11-8 27-5 32 7 5 12-2 29-18 31-9 1-16-4-18-11 2 2 6 4 11 4 10 0 17-9 16-19-1-9-10-15-19-11-1.6.7-3 1.4-4-1Z"
        fill={`url(#${gradId})`}
      />

      {/* Brows & serene closed eyes */}
      <path d="M51 74c5-2.2 10-1.5 13 1.5-4.5.2-8.8 0-13-1.5Z" fill={`url(#${gradId})`} />
      <path d="M89 74c-5-2.2-10-1.5-13 1.5 4.5.2 8.8 0 13-1.5Z" fill={`url(#${gradId})`} />

      {/* Signature thick calligraphic trunk curling gracefully right into Om swirl */}
      <path
        d="M65 58c4 0 8 1.5 9 5 2 7-1 19-3 29-2 10 0 17 6 20 7 3 15 0 18-6 3-6-1-12-7-12-3 0-5 2-5 4 0-6 5-10 12-9 9 1 14 10 10 20-4 11-18 17-31 12-12-4-18-16-16-30 2-12 4-23 7-33Z"
        fill={`url(#${gradId})`}
      />

      {/* Delicate tusk accent */}
      <path d="M57 90c-5 2-9 6-11 11 4-2 8-4 12-5l-1-6Z" fill="#c9a05a" />

      {/* Sacred calligraphic shoulders & belly loop */}
      <path
        d="M42 106c-11 6-17 18-14 30 4 15 21 23 41 21 19-2 36-13 38-28 1.6-11-4-22-14-27 4 7 5 15 2 22-5 12-19 21-34 21-14 0-24-8-25-19-.8-8 2-15 6-20Z"
        fill={`url(#${gradId})`}
      />

      {/* Inner lotus heart curve */}
      <path
        d="M52 121c5-1.5 9 1 12 6 3 5 9 8 16 6 5-1.5 8-5 9-9-1 8-7 15-16 16-8 1-14-3-18-10-1.5-2.6-2.4-6-3-9Z"
        fill={`url(#${gradId})`}
      />

      {/* Gold bottom dots & delicate flourish */}
      <circle cx="70" cy="158" r="2.8" fill="#c9a05a" />
      <path d="M49 158h14M77 158h14" stroke="#c9a05a" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};
