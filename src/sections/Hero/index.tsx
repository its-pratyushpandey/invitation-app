import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { weddingData } from "@/data/weddingData";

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
        {/* Sunlit open temple sanctum featuring the sculpted 3D Ganesh Bhagwan shrine */}
        <div className="im-hero-sanctum-scene">
          <img
            src="/assets/ganesha-shrine.jpg"
            alt="Lord Ganesha temple arch blessing"
            className="im-hero-sanctum-photo"
          />
          <div className="im-hero-sanctum-halo" aria-hidden="true" />
          <div className="im-hero-sanctum-veil" aria-hidden="true" />
        </div>

        {/* Staggered cinematic blur-to-clear invitation typography inside the sanctum arch */}
        <div className="im-hero-content" aria-hidden={!opened}>
          <motion.p
            className="im-hero-mantra"
            initial={{ opacity: 0, y: 16 }}
            animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, delay: opened ? 0.7 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            {weddingData.mantraTop}
          </motion.p>

          <motion.p
            className="im-hero-eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8, delay: opened ? 0.82 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            You are cordially invited to the wedding of
          </motion.p>

          <motion.h1
            className="im-hero-name"
            initial={{ opacity: 0, y: 38, filter: "blur(12px)" }}
            animate={
              opened
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 38, filter: "blur(12px)" }
            }
            transition={{ duration: 1.35, delay: opened ? 1.0 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            {weddingData.bride}
          </motion.h1>

          <motion.span
            className="im-hero-ampersand"
            initial={{ opacity: 0, scale: 0.45 }}
            animate={opened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.45 }}
            transition={{ duration: 0.8, delay: opened ? 1.4 : 0, ease: [0.34, 1.56, 0.64, 1] }}
          >
            &amp;
          </motion.span>

          <motion.h2
            className="im-hero-name"
            initial={{ opacity: 0, y: 38, filter: "blur(12px)" }}
            animate={
              opened
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 38, filter: "blur(12px)" }
            }
            transition={{ duration: 1.35, delay: opened ? 1.65 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            {weddingData.groom}
          </motion.h2>

          <motion.span
            className="im-hero-date-pill"
            initial={{ opacity: 0, y: 14 }}
            animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.8, delay: opened ? 2.1 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            {weddingData.dateLabel}
          </motion.span>
        </div>

        {/* 3D Swinging carved Mughal double doors */}
        <div className="im-hero-doors" aria-hidden="true">
          <div className="im-hero-door im-hero-door--left" />
          <div className="im-hero-door im-hero-door--right" />
        </div>

        {/* Ornate scalloped floating Tap-to-Open plaque button */}
        <button
          type="button"
          className={`im-hero-tap ${opened ? "is-hidden" : ""}`}
          onClick={onOpen}
          aria-label="Tap to open the wedding invitation"
          tabIndex={opened ? -1 : 0}
        >
          <span className="im-hero-tap-pill">
            <span className="im-hero-tap-flower" aria-hidden="true">❀</span>
            <span className="im-hero-tap-text">Tap to Open</span>
            <span className="im-hero-tap-flower" aria-hidden="true">❀</span>
          </span>
        </button>

        {/* Clean minimal scroll cue after opening */}
        {opened && (
          <motion.button
            type="button"
            className="im-hero-scroll"
            onClick={scrollToInvitation}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.82 }}
            transition={{ delay: 2.3, duration: 0.7 }}
            aria-label="Scroll to invitation"
          >
            <span>Scroll</span>
            <ChevronDown size={20} strokeWidth={2} />
          </motion.button>
        )}

        {/* Celebratory petal burst on door open */}
        {opened && (
          <div className="im-hero-petal-burst" aria-hidden="true">
            {Array.from({ length: 16 }, (_, i) => (
              <b key={i} style={{ "--i": i } as CSSProperties} />
            ))}
          </div>
        )}

        <div className="im-hero-overlay-bottom" aria-hidden="true" />
      </div>
    </section>
  );
};
