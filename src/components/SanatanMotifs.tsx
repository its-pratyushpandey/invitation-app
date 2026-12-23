import { useId } from "react";

type MotifProps = {
  className?: string;
};

/**
 * Traditional auspicious Hindu Swastika (स्वस्तिक) with gracefully curved sacred arms
 * and four kumkum-gold dots in the quadrants.
 */
export const SacredSwastikaIcon = ({ className }: MotifProps) => {
  const uid = useId().replace(/:/g, "");
  const gradId = `swastika-grad-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c42829" />
          <stop offset="52%" stopColor="#8f1e2e" />
          <stop offset="100%" stopColor="#6f1422" />
        </linearGradient>
      </defs>
      {/* Vertical and horizontal sacred axes with gently flared curved tips */}
      <path
        d="M32 10c0 0 0 44 0 44M10 32c0 0 44 0 44 0"
        stroke={`url(#${gradId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M32 12c6 0 11-1 17-3M52 32c0 6 1 11 3 17M32 52c-6 0-11 1-17 3M12 32c0-6-1-11-3-17"
        stroke={`url(#${gradId})`}
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      {/* Delicate gold halo accent tips */}
      <circle cx="50" cy="9" r="1.9" fill="#d8ad55" />
      <circle cx="55" cy="50" r="1.9" fill="#d8ad55" />
      <circle cx="14" cy="55" r="1.9" fill="#d8ad55" />
      <circle cx="9" cy="14" r="1.9" fill="#d8ad55" />
      {/* Four auspicious bindus */}
      <circle cx="21" cy="21" r="2.9" fill="#d19a38" />
      <circle cx="43" cy="21" r="2.9" fill="#d19a38" />
      <circle cx="43" cy="43" r="2.9" fill="#d19a38" />
      <circle cx="21" cy="43" r="2.9" fill="#d19a38" />
    </svg>
  );
};

/**
 * Ornate Devanagari ॐ emblem framed in a delicate golden sunburst halo.
 */
export const SacredOmIcon = ({ className }: MotifProps) => {
  const uid = useId().replace(/:/g, "");
  const haloId = `om-halo-${uid}`;
  const textId = `om-text-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4cf" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ebd08a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#d8ad55" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={textId} x1="20" y1="18" x2="76" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#b87c24" />
          <stop offset="50%" stopColor="#8b2032" />
          <stop offset="100%" stopColor="#b87c24" />
        </linearGradient>
      </defs>

      <circle cx="48" cy="48" r="44" fill={`url(#${haloId})`} />

      {/* 16 subtle golden sunburst rays */}
      <g transform="translate(48 48)" stroke="#c99b44" strokeLinecap="round">
        {Array.from({ length: 16 }, (_, i) => (
          <line
            key={i}
            y1={i % 2 === 0 ? -36 : -33}
            y2={i % 2 === 0 ? -42 : -38}
            strokeWidth={i % 2 === 0 ? "1.35" : "0.9"}
            opacity={i % 2 === 0 ? "0.75" : "0.45"}
            transform={`rotate(${i * 22.5})`}
          />
        ))}
      </g>

      <circle cx="48" cy="48" r="30" stroke="#c99b44" strokeWidth="1.2" opacity="0.85" />
      <circle cx="48" cy="48" r="26" stroke="#d8ad55" strokeWidth="0.7" strokeDasharray="2 3" opacity="0.75" />

      <text
        x="48"
        y="59"
        textAnchor="middle"
        fontFamily="'Noto Serif Devanagari', Georgia, serif"
        fontSize="36"
        fontWeight="600"
        fill={`url(#${textId})`}
      >
        ॐ
      </text>
    </svg>
  );
};

/**
 * Auspicious Purnakumbha / Mangal Kalash with kumkum Swastika, sacred Mauli thread,
 * emerald mango leaves, and coconut.
 */
export const MangalKalashSvg = ({ className }: MotifProps) => {
  const uid = useId().replace(/:/g, "");
  const potId = `kalash-pot-${uid}`;
  const neckId = `kalash-neck-${uid}`;
  const coconutId = `kalash-coco-${uid}`;
  const leafId = `kalash-leaf-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 88 96"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={potId} cx="36%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#fff0b8" />
          <stop offset="38%" stopColor="#e7b854" />
          <stop offset="78%" stopColor="#be7f22" />
          <stop offset="100%" stopColor="#854f12" />
        </radialGradient>
        <linearGradient id={neckId} x1="28" y1="30" x2="60" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9b6218" />
          <stop offset="48%" stopColor="#fbe39c" />
          <stop offset="100%" stopColor="#8d5514" />
        </linearGradient>
        <radialGradient id={coconutId} cx="42%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#b57042" />
          <stop offset="65%" stopColor="#7a4220" />
          <stop offset="100%" stopColor="#522a13" />
        </radialGradient>
        <linearGradient id={leafId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#65a649" />
          <stop offset="100%" stopColor="#2f6626" />
        </linearGradient>
      </defs>

      {/* Soft base shadow */}
      <ellipse cx="44" cy="87" rx="22" ry="3.8" fill="#6f3616" opacity="0.22" />

      {/* 5 Emerald Mango Leaves fanning behind the coconut */}
      <path d="M44 36 C28 30 14 26 9 18 C20 17 33 23 44 32 Z" fill={`url(#${leafId})`} stroke="#214a1b" strokeWidth="0.9" />
      <path d="M44 34 C33 22 25 14 22 6 C32 9 39 19 44 30 Z" fill={`url(#${leafId})`} stroke="#214a1b" strokeWidth="0.9" />
      <path d="M44 36 C60 30 74 26 79 18 C68 17 55 23 44 32 Z" fill={`url(#${leafId})`} stroke="#214a1b" strokeWidth="0.9" />
      <path d="M44 34 C55 22 63 14 66 6 C56 9 49 19 44 30 Z" fill={`url(#${leafId})`} stroke="#214a1b" strokeWidth="0.9" />
      <path d="M44 35 C38 22 40 11 44 3 C48 11 50 22 44 35 Z" fill="#4f8f37" stroke="#214a1b" strokeWidth="0.9" />

      {/* Sacred Coconut (Nariyal) */}
      <ellipse cx="44" cy="24" rx="11.5" ry="13.5" fill={`url(#${coconutId})`} stroke="#45220e" strokeWidth="1" />
      {/* Sacred Mauli & Sandalwood Tilak on Coconut */}
      <path d="M34 26 Q44 31 54 26" stroke="#c8242c" strokeWidth="2" strokeLinecap="round" />
      <circle cx="44" cy="19" r="2.2" fill="#e6302b" />
      <circle cx="44" cy="19" r="0.9" fill="#ffe18d" />

      {/* Kalash flared rim & neck */}
      <path
        d="M27 33 Q44 38 61 33 L56 43 Q44 46 32 43 Z"
        fill={`url(#${neckId})`}
        stroke="#784612"
        strokeWidth="1"
      />
      <ellipse cx="44" cy="33" rx="17" ry="4" fill="#fbe299" stroke="#854f12" strokeWidth="1" />

      {/* Main Kalash Brass Pot */}
      <path
        d="M32 42 C18 49 16 67 24 79 C29 85 59 85 64 79 C72 67 70 49 56 42 Z"
        fill={`url(#${potId})`}
        stroke="#7a4812"
        strokeWidth="1.2"
      />

      {/* Specular highlight curve */}
      <path
        d="M30 49 C24 56 24 67 28 74"
        stroke="#fff6d4"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.58"
      />

      {/* Sacred Red Mauli Thread around neck */}
      <path d="M30 45 Q44 49 58 45" stroke="#b91e2a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M31 47.5 Q44 51.5 57 47.5" stroke="#e4a83b" strokeWidth="1.1" strokeLinecap="round" strokeDasharray="3 2.5" />

      {/* Kumkum Swastika on Kalash belly */}
      <g transform="translate(34 54) scale(0.32)">
        <path d="M32 10v44M10 32h44" stroke="#9e1825" strokeWidth="6.8" strokeLinecap="round" />
        <path d="M32 12c7 0 12-1 17-3M52 32c0 7 1 12 3 17M32 52c-7 0-12 1-17 3M12 32c0-7-1-12-3-17" stroke="#9e1825" strokeWidth="6.4" strokeLinecap="round" />
        <circle cx="21" cy="21" r="3.6" fill="#9e1825" />
        <circle cx="43" cy="21" r="3.6" fill="#9e1825" />
        <circle cx="43" cy="43" r="3.6" fill="#9e1825" />
        <circle cx="21" cy="43" r="3.6" fill="#9e1825" />
      </g>

      {/* Bottom brass rim */}
      <path d="M27 81 Q44 85 61 81" stroke="#6e3e0f" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
};

type SacredDiyaProps = {
  className?: string;
  lit: boolean;
};

/**
 * Handcrafted antique brass Diya (deepam) on a carved lotus base with a glowing,
 * softly flickering golden-saffron flame when lit.
 */
export const SacredDiyaSvg = ({ className, lit }: SacredDiyaProps) => {
  const uid = useId().replace(/:/g, "");
  const bowlId = `diya-bowl-${uid}`;
  const oilId = `diya-oil-${uid}`;
  const flameOuterId = `diya-flame-out-${uid}`;
  const flameInnerId = `diya-flame-in-${uid}`;
  const glowId = `diya-glow-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 140 130"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="44%" r="50%">
          <stop offset="0%" stopColor="#ffdb6e" stopOpacity="0.88" />
          <stop offset="38%" stopColor="#ff9b30" stopOpacity="0.38" />
          <stop offset="72%" stopColor="#e85828" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#e85828" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={bowlId} x1="20" y1="68" x2="120" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8c5416" />
          <stop offset="32%" stopColor="#f3cd6e" />
          <stop offset="68%" stopColor="#d1922e" />
          <stop offset="100%" stopColor="#7a4212" />
        </linearGradient>
        <radialGradient id={oilId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#9c4a12" />
          <stop offset="100%" stopColor="#572208" />
        </radialGradient>
        <linearGradient id={flameOuterId} x1="70" y1="68" x2="70" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e34316" />
          <stop offset="45%" stopColor="#ff9c22" />
          <stop offset="100%" stopColor="#fff099" />
        </linearGradient>
        <linearGradient id={flameInnerId} x1="70" y1="64" x2="70" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffd452" />
          <stop offset="100%" stopColor="#fffdf0" />
        </linearGradient>
      </defs>

      {/* Warm radiant halo when lit */}
      {lit && (
        <circle
          cx="70"
          cy="48"
          r="54"
          fill={`url(#${glowId})`}
          className="im-diya-halo"
        />
      )}

      {/* Ground shadow */}
      <ellipse cx="70" cy="116" rx="44" ry="7" fill="#6b2e18" opacity="0.2" />

      {/* Decorative lotus petal saucer under the diya */}
      <path d="M24 106 Q36 94 48 106 Q60 94 70 104 Q80 94 92 106 Q104 94 116 106 Q92 118 70 118 Q48 118 24 106 Z" fill="#e6b65a" stroke="#8a5216" strokeWidth="1.2" opacity="0.92" />
      <path d="M36 108 Q53 100 70 108 Q87 100 104 108 Q86 116 70 116 Q54 116 36 108 Z" fill="#b43140" opacity="0.86" />

      {/* Brass Diya body */}
      <path
        d="M20 82 C20 102 44 110 70 110 C96 110 120 102 120 82 C110 86 90 88 70 88 C50 88 30 86 20 82 Z"
        fill={`url(#${bowlId})`}
        stroke="#6f3d0e"
        strokeWidth="1.4"
      />
      {/* Rim & oil pool */}
      <path
        d="M20 82 C36 70 56 68 70 64 C84 68 104 70 120 82 C106 88 88 90 70 90 C52 90 34 88 20 82 Z"
        fill="#f6d57a"
        stroke="#7a4612"
        strokeWidth="1.3"
      />
      <ellipse cx="70" cy="80" rx="34" ry="7.5" fill={`url(#${oilId})`} />
      {/* Scalloped decorative brass relief dots along bowl front */}
      <g fill="#fff4c4" opacity="0.85">
        <circle cx="40" cy="94" r="2" />
        <circle cx="54" cy="99" r="2.2" />
        <circle cx="70" cy="101" r="2.6" />
        <circle cx="86" cy="99" r="2.2" />
        <circle cx="100" cy="94" r="2" />
      </g>

      {/* Cotton wick rising from center oil pool */}
      <path d="M70 78 C69 72 71 67 70 62" stroke={lit ? "#5e3310" : "#e9dec9"} strokeWidth="3.2" strokeLinecap="round" />

      {/* Flickering sacred flame when lit */}
      {lit && (
        <g className="im-diya-flame">
          <path
            d="M70 66 C56 58 55 42 70 16 C85 42 84 58 70 66 Z"
            fill={`url(#${flameOuterId})`}
          />
          <path
            d="M70 63 C62 56 62 45 70 29 C78 45 78 56 70 63 Z"
            fill={`url(#${flameInnerId})`}
          />
        </g>
      )}
    </svg>
  );
};

/**
 * Ultra-subtle rotating sacred lotus-mandala geometry for Sanatan card backgrounds.
 */
export const SacredChakraBackdrop = ({ className }: MotifProps) => (
  <svg
    className={className}
    viewBox="0 0 240 240"
    fill="none"
    aria-hidden="true"
  >
    <g transform="translate(120 120)" stroke="#d8ad55" opacity="0.28">
      <circle r="108" strokeWidth="1" strokeDasharray="3 5" />
      <circle r="92" strokeWidth="1.2" />
      <circle r="68" strokeWidth="0.9" />
      <circle r="44" strokeWidth="0.9" strokeDasharray="2 4" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 30})`}>
          <path
            d="M0 -44 C-14 -64 -10 -82 0 -92 C10 -82 14 -64 0 -44 Z"
            strokeWidth="1.05"
            fill="#f7d98e"
            fillOpacity="0.12"
          />
          <line y1="-92" y2="-108" strokeWidth="0.9" />
          <circle cy="-108" r="2.2" fill="#d8ad55" stroke="none" />
        </g>
      ))}
    </g>
  </svg>
);
