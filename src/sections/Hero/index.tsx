import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { GaneshaEmblem } from "@/components/GaneshaEmblem";

export type HeroProps = {
  opened: boolean;
  onOpen: () => void;
};

export const Hero = ({ opened, onOpen }: HeroProps) => {
  const scrollToInvitation = () => {
    document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="opening"
      className={`im-hero-video-nc ${opened ? "is-opened" : "is-waiting-tap"}`}
      aria-label="Wedding Invitation Opening"
    >
      {/* Ambient blurred doorway side fill for wide desktop screens */}
      <div className="im-hero-video-nc__ambient" aria-hidden="true" />
      <div className="im-hero-video-nc__ambient-tint" aria-hidden="true" />

      {/* Hanging glowing lanterns flanking the doorway (tablet/desktop) */}
      <div className="im-hero-lantern im-hero-lantern--outer-left im-hero-lantern--hide-sm" aria-hidden="true">
        <span className="im-hero-lantern__string" />
        <span className="im-hero-lantern__cap" />
        <span className="im-hero-lantern__body" />
        <span className="im-hero-lantern__tassel" />
      </div>
      <div className="im-hero-lantern im-hero-lantern--inner-left im-hero-lantern--hide-lg" aria-hidden="true">
        <span className="im-hero-lantern__string" />
        <span className="im-hero-lantern__cap" />
        <span className="im-hero-lantern__body" />
        <span className="im-hero-lantern__tassel" />
      </div>
      <div className="im-hero-lantern im-hero-lantern--inner-right im-hero-lantern--hide-lg" aria-hidden="true">
        <span className="im-hero-lantern__string" />
        <span className="im-hero-lantern__cap" />
        <span className="im-hero-lantern__body" />
        <span className="im-hero-lantern__tassel" />
      </div>
      <div className="im-hero-lantern im-hero-lantern--outer-right im-hero-lantern--hide-sm" aria-hidden="true">
        <span className="im-hero-lantern__string" />
        <span className="im-hero-lantern__cap" />
        <span className="im-hero-lantern__body" />
        <span className="im-hero-lantern__tassel" />
      </div>

      {/* Centered vertical royal doorway */}
      <div className="im-hero-doorway">
        {/* Sunlit open sanctum revealed inside the doorway */}
        <div
          className="im-hero-sanctum"
          style={{
            background:
              "radial-gradient(ellipse 90% 55% at 50% 24%, #fff8eb 0%, #f8e8d0 55%, #f0d7ba 100%)",
          }}
        >
          {/* Decorative Mughal arch border inside sanctum */}
          <svg
            viewBox="0 0 430 880"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          >
            <path
              d="M20 880V195C20 140 60 118 96 108C130 98 160 66 215 24C270 66 300 98 334 108C370 118 410 140 410 195V880"
              stroke="#c9a05a"
              strokeWidth="4"
              opacity="0.72"
            />
            <path
              d="M32 880V200C32 150 68 128 102 119C136 109 166 79 215 40C264 79 294 109 328 119C362 128 398 150 398 200V880"
              stroke="#d8ad55"
              strokeWidth="1.4"
              opacity="0.55"
            />
            {/* Hanging marble floor line */}
            <path d="M0 780H430" stroke="#d4b180" strokeWidth="1.2" opacity="0.5" />
          </svg>

          {/* Top subtle floral corners & swaying brass bells inside sanctum */}
          <img
            src="/assets/blush-floral-corner.jpg"
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 145,
              mixBlendMode: "multiply",
              pointerEvents: "none",
            }}
          />
          <img
            src="/assets/blush-floral-corner.jpg"
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 145,
              transform: "scaleX(-1)",
              mixBlendMode: "multiply",
              pointerEvents: "none",
            }}
          />
          <img
            src="/assets/hanging-bell.jpg"
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 44,
              width: 42,
              mixBlendMode: "multiply",
              transformOrigin: "top center",
              animation: "saLanternSway 4.8s ease-in-out infinite",
              pointerEvents: "none",
            }}
          />
          <img
            src="/assets/hanging-bell.jpg"
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              right: 44,
              width: 42,
              mixBlendMode: "multiply",
              transformOrigin: "top center",
              animation: "saLanternSway 4.8s ease-in-out infinite -1.5s",
              pointerEvents: "none",
            }}
          />

          {/* Top Ganesha blessing emblem */}
          <div
            style={{
              position: "absolute",
              top: "14%",
              left: "50%",
              transform: "translateX(-50%)",
              width: 92,
              zIndex: 3,
            }}
          >
            <GaneshaEmblem />
          </div>

          {/* Bottom sacred Kalash & lit Brass Diyas altar on marble floor */}
          <svg
            className="im-hero-kalash"
            viewBox="0 0 360 150"
            fill="none"
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 72,
              left: "50%",
              transform: "translateX(-50%)",
              width: "82%",
              maxWidth: 320,
              pointerEvents: "none",
              zIndex: 3,
            }}
          >
            {/* Floor shadow */}
            <ellipse cx="180" cy="134" rx="135" ry="11" fill="rgba(160,110,60,0.16)" />
            {/* Left Diya */}
            <path d="M56 108h42l-7 16H63l-7-16Z" fill="#c98e3a" stroke="#8e5b24" strokeWidth="1.6" />
            <path d="M77 104c-9-11 0-20 0-28 9 10 10 20 0 28Z" fill="#f7c85c" />
            <path d="M77 99c-4-5 0-10 0-14 4 5 4 10 0 14Z" fill="#fff6d0" />
            {/* Right Diya */}
            <path d="M262 108h42l-7 16h-28l-7-16Z" fill="#c98e3a" stroke="#8e5b24" strokeWidth="1.6" />
            <path d="M283 104c-9-11 0-20 0-28 9 10 10 20 0 28Z" fill="#f7c85c" />
            <path d="M283 99c-4-5 0-10 0-14 4 5 4 10 0 14Z" fill="#fff6d0" />
            {/* Sacred Kalash */}
            <path d="M148 80h64l-9 48h-46l-9-48Z" fill="url(#kalash-gold)" stroke="#8e5b24" strokeWidth="2" />
            <path d="M142 80h76l-10-10h-56l-10 10Z" fill="#e8c675" stroke="#8e5b24" strokeWidth="1.8" />
            <path d="M158 70l22-26 22 26" fill="#d9a653" stroke="#8e5b24" strokeWidth="1.6" />
            <path d="M180 44c-10-18-2-27 0-34 10 11 12 22 0 34Z" fill="#6f8c4a" stroke="#4f6932" strokeWidth="1.5" />
            <path d="M164 56c-16-6-20-16-22-24 14 2 22 9 22 24Z" fill="#7c9855" stroke="#4f6932" strokeWidth="1.4" />
            <path d="M196 56c16-6 20-16 22-24-14 2-22 9-22 24Z" fill="#7c9855" stroke="#4f6932" strokeWidth="1.4" />
            {/* Scattered lotus blossoms */}
            <circle cx="122" cy="126" r="8" fill="#eea3ae" />
            <circle cx="134" cy="128" r="5" fill="#fff6eb" />
            <circle cx="238" cy="126" r="8" fill="#eea3ae" />
            <circle cx="226" cy="128" r="5" fill="#fff6eb" />
            <defs>
              <linearGradient id="kalash-gold" x1="148" y1="80" x2="212" y2="128" gradientUnits="userSpaceOnUse">
                <stop stopColor="#f3d485" />
                <stop offset="0.5" stopColor="#c9933c" />
                <stop offset="1" stopColor="#9e6a26" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="im-hero-sanctum-scrim" aria-hidden="true" />

        {/* Revealed staggered invitation headline */}
        <motion.div
          className="im-hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 1.0, delay: opened ? 0.85 : 0, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden={!opened}
        >
          <p className="im-hero-mantra">{weddingData.mantraTop}</p>
          <p className="im-hero-eyebrow">You are cordially invited to the wedding of</p>
          <h1 className="im-hero-name">{weddingData.bride}</h1>
          <span className="im-hero-ampersand">&amp;</span>
          <h2 className="im-hero-name">{weddingData.groom}</h2>
          <span className="im-hero-date-pill">{weddingData.dateLabel}</span>
        </motion.div>

        {/* 3D Swinging carved Mughal double doors */}
        <div className="im-hero-doors" aria-hidden="true">
          <div className="im-hero-door im-hero-door--left" />
          <div className="im-hero-door im-hero-door--right" />
        </div>

        {/* Floating Tap-to-Open plaque button */}
        <button
          type="button"
          className={`im-hero-tap ${opened ? "is-hidden" : ""}`}
          onClick={onOpen}
          aria-label="Tap to open the wedding invitation"
          tabIndex={opened ? -1 : 0}
        >
          <span className="im-hero-tap-pill">
            <span className="im-hero-tap-flower" aria-hidden="true">❀</span>
            Tap to Open
            <span className="im-hero-tap-flower" aria-hidden="true">❀</span>
          </span>
        </button>

        {/* Gentle scroll cue after opening */}
        {opened && (
          <motion.button
            type="button"
            className="im-hero-scroll"
            onClick={scrollToInvitation}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.92 }}
            transition={{ delay: 1.5, duration: 0.7 }}
            aria-label="Scroll to invitation"
          >
            <span>Scroll</span>
            <ChevronDown size={18} strokeWidth={2.2} />
          </motion.button>
        )}

        {/* Celebratory petal burst on door open */}
        {opened && (
          <div className="im-hero-petal-burst" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <b key={i} style={{ "--i": i } as CSSProperties} />
            ))}
          </div>
        )}

        <div className="im-hero-overlay-bottom" aria-hidden="true" />
      </div>
    </section>
  );
};
