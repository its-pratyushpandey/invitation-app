import { useId } from "react";

type GaneshaEmblemProps = {
  className?: string;
  color?: string;
};

/**
 * Refined calligraphic line-art Lord Ganesha emblem inspired by traditional
 * North Indian wedding patrika motifs.
 */
export const GaneshaEmblem = ({ className, color = "#7c1f2f" }: GaneshaEmblemProps) => {
  const uid = useId().replace(/:/g, "");
  const gradId = `ganesha-grad-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 120 140"
      role="img"
      aria-label="Shri Ganeshay Namah emblem"
      fill="none"
    >
      <defs>
        <linearGradient id={gradId} x1="25" y1="10" x2="95" y2="132" gradientUnits="userSpaceOnUse">
          <stop stopColor={color} />
          <stop offset="0.55" stopColor="#8b3a4b" />
          <stop offset="1" stopColor="#6c1c28" />
        </linearGradient>
      </defs>
      {/* Crown / Mukut flame */}
      <path
        d="M60 12c-5 7-9 12-9 17 0 5 4 8 9 8s9-3 9-8c0-5-4-10-9-17Z"
        stroke={`url(#${gradId})`}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M44 35c5-4 11-5 16-5s11 1 16 5" stroke={`url(#${gradId})`} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M39 42c6-4 13-6 21-6s15 2 21 6" stroke={`url(#${gradId})`} strokeWidth="3" strokeLinecap="round" />
      {/* Tilak */}
      <path d="M60 40v8M54 44c2 1.5 10 1.5 12 0" stroke="#c9a05a" strokeWidth="2.4" strokeLinecap="round" />
      {/* Left Ear */}
      <path
        d="M42 54c-11-5-22-1-24 10-2 11 5 22 17 21 5-.4 8-3 9-7"
        stroke={`url(#${gradId})`}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right Ear */}
      <path
        d="M78 54c11-5 22-1 24 10 2 11-5 22-17 21-5-.4-8-3-9-7"
        stroke={`url(#${gradId})`}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Head arc */}
      <path
        d="M43 53c4-7 10-10 17-10s13 3 17 10"
        stroke={`url(#${gradId})`}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      {/* Serene eyes */}
      <path d="M47 59c3 2.5 6 2.5 8 0M65 59c3 2.5 6 2.5 8 0" stroke={`url(#${gradId})`} strokeWidth="2.6" strokeLinecap="round" />
      {/* Graceful Trunk curving right */}
      <path
        d="M60 56c-1 14-5 22-2 31 3 8 11 12 19 8 8-4 10-13 4-19-4-4-10-2-10 3"
        stroke={`url(#${gradId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tusk */}
      <path d="M51 74c-4 1-7 4-9 8" stroke="#c9a05a" strokeWidth="2.6" strokeLinecap="round" />
      {/* Calligraphic shoulders & belly swirl */}
      <path
        d="M39 87c-9 6-14 16-11 26 4 12 19 19 35 16 14-2 26-10 28-21 2-10-4-19-13-22"
        stroke={`url(#${gradId})`}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      {/* Sacred inner curve */}
      <path
        d="M45 97c5-2 10 1 13 6 4 6 12 8 19 5"
        stroke={`url(#${gradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Bottom lotus accent dot */}
      <circle cx="60" cy="133" r="2.6" fill="#c9a05a" />
      <path d="M44 133h10M66 133h10" stroke="#c9a05a" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
};
