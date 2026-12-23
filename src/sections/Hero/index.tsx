import { useEffect, useRef, type CSSProperties } from "react";
import { ChevronDown } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { weddingData } from "@/data/weddingData";

export type HeroProps = {
  opened: boolean;
  onOpen: () => void;
};

const GOLD_MOTES = [
  { left: "14%", top: "24%", delay: "0s", dur: "4.6s", size: 4 },
  { left: "26%", top: "14%", delay: "1.2s", dur: "5.2s", size: 3 },
  { left: "78%", top: "18%", delay: "0.7s", dur: "4.9s", size: 4 },
  { left: "86%", top: "30%", delay: "2.1s", dur: "5.5s", size: 3 },
  { left: "18%", top: "48%", delay: "1.6s", dur: "4.4s", size: 3 },
  { left: "82%", top: "52%", delay: "0.4s", dur: "5.1s", size: 4 },
  { left: "32%", top: "36%", delay: "2.5s", dur: "4.8s", size: 3 },
  { left: "68%", top: "38%", delay: "1.9s", dur: "5.4s", size: 3 },
  { left: "48%", top: "10%", delay: "0.9s", dur: "4.7s", size: 4 },
  { left: "58%", top: "28%", delay: "2.8s", dur: "5.0s", size: 3 },
];

export const Hero = ({ opened, onOpen }: HeroProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const sanctumPhotoRef = useRef<HTMLImageElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!opened) return;
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { reduced, isMobile } = context.conditions as {
          motion: boolean;
          reduced: boolean;
          isMobile: boolean;
        };
        const ctx = gsap.context(() => {
          if (reduced) {
            gsap.set([leftDoorRef.current, rightDoorRef.current], { opacity: 0, pointerEvents: "none" });
            gsap.set(seamRef.current, { opacity: 0 });
            gsap.set(sanctumPhotoRef.current, { scale: 1, y: 0 });
            gsap.set(raysRef.current, { opacity: 0.45 });
            gsap.set(".im-hero-anim", { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" });
            gsap.set(scrollCueRef.current, { opacity: 0.92, y: 0 });
            return;
          }

          const tl = gsap.timeline();

          // A. Center seam golden light flare as doors anticipate opening
          tl.fromTo(
            seamRef.current,
            { opacity: 0.35, scaleX: 1 },
            { opacity: 1, scaleX: 2.6, duration: 0.38, ease: "power2.out" },
          )
            .to(seamRef.current, { opacity: 0, duration: 0.45, ease: "power2.in" }, "+=0.05")
            // B. Left & right carved doors swing open in smooth 3D
            .to(
              leftDoorRef.current,
              {
                rotateY: -108,
                duration: 1.65,
                ease: "power3.inOut",
              },
              0.22,
            )
            .to(
              rightDoorRef.current,
              {
                rotateY: 108,
                duration: 1.65,
                ease: "power3.inOut",
              },
              0.22,
            )
            .to(
              [leftDoorRef.current, rightDoorRef.current],
              { opacity: 0, duration: 0.45, ease: "power1.out" },
              1.45,
            )
            // C. 3D Ganesh Bhagwan sanctum gentle dolly-in & divine rays fade in
            .fromTo(
              sanctumPhotoRef.current,
              { scale: 1.09, y: 18 },
              { scale: 1, y: 0, duration: 2.1, ease: "power2.out" },
              0.3,
            )
            .fromTo(
              raysRef.current,
              { opacity: 0 },
              { opacity: 0.55, duration: 1.5, ease: "power2.out" },
              0.55,
            )
            // D. Staggered royal typography reveal above Ganesha's crown
            .fromTo(
              ".im-hero-anim-mantra",
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
              0.78,
            )
            .fromTo(
              ".im-hero-anim-eyebrow",
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
              0.92,
            )
            .fromTo(
              ".im-hero-anim-bride",
              isMobile
                ? { opacity: 0, y: 24, scale: 0.96 }
                : { opacity: 0, y: 28, filter: "blur(10px)" },
              isMobile
                ? { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }
                : { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.05, ease: "power3.out" },
              1.05,
            )
            .fromTo(
              ".im-hero-anim-amp",
              { opacity: 0, scale: 0.45 },
              { opacity: 1, scale: 1, duration: 0.65, ease: "back.out(2)" },
              1.35,
            )
            .fromTo(
              ".im-hero-anim-groom",
              isMobile
                ? { opacity: 0, y: 24, scale: 0.96 }
                : { opacity: 0, y: 28, filter: "blur(10px)" },
              isMobile
                ? { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }
                : { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.05, ease: "power3.out" },
              1.52,
            )
            .fromTo(
              ".im-hero-anim-date",
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" },
              1.88,
            )
            .fromTo(
              scrollCueRef.current,
              { opacity: 0, y: 12 },
              { opacity: 0.94, y: 0, duration: 0.65, ease: "power2.out" },
              2.1,
            );
        }, section);
        return () => ctx.revert();
      },
    );

    return () => mm.revert();
  }, [opened]);

  const scrollToInvitation = () => {
    document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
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
        {/* Ornate antique gold inner inlay border */}
        <div className="im-hero-doorway-border" aria-hidden="true" />

        {/* Compact top-corner swaying brass temple bells visible on mobile too */}
        <img
          src="/assets/hanging-bell.webp"
          alt=""
          className="im-hero-mini-bell im-hero-mini-bell--left"
          decoding="async"
          aria-hidden="true"
        />
        <img
          src="/assets/hanging-bell.webp"
          alt=""
          className="im-hero-mini-bell im-hero-mini-bell--right"
          decoding="async"
          aria-hidden="true"
        />

        {/* High-res 3D sculpted Ganesh Bhagwan sanctum inside open doorway */}
        <div className="im-hero-sanctum-scene">
          <div ref={raysRef} className="im-hero-divine-rays" aria-hidden="true" />
          <img
            ref={sanctumPhotoRef}
            src="/assets/ganesha-3d-shrine.webp"
            alt="3D sculpted Lord Ganesha temple shrine blessing"
            className="im-hero-sanctum-photo"
            decoding="async"
            fetchPriority="high"
          />
          <div className="im-hero-sanctum-halo" aria-hidden="true" />
          <div className="im-hero-sanctum-veil" aria-hidden="true" />
          {opened && (
            <div className="im-hero-motes" aria-hidden="true">
              {GOLD_MOTES.map((m, idx) => (
                <i
                  key={idx}
                  style={
                    {
                      left: m.left,
                      top: m.top,
                      width: m.size,
                      height: m.size,
                      animationDelay: m.delay,
                      animationDuration: m.dur,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          )}
        </div>

        {/* Staggered GSAP-revealed royal typography strictly above 3D Ganesha's arch */}
        <div ref={contentRef} className="im-hero-content" aria-hidden={!opened}>
          <p className="im-hero-mantra im-hero-anim im-hero-anim-mantra">
            {weddingData.mantraTop}
          </p>
          <p className="im-hero-eyebrow im-hero-anim im-hero-anim-eyebrow">
            Shubh Vivah · Auspicious Union of
          </p>
          <h1 className="im-hero-name im-hero-anim im-hero-anim-bride">
            {weddingData.bride}
          </h1>
          <span className="im-hero-ampersand im-hero-anim im-hero-anim-amp">
            &amp;
          </span>
          <h2 className="im-hero-name im-hero-anim im-hero-anim-groom">
            {weddingData.groom}
          </h2>
          <span className="im-hero-date-pill im-hero-anim im-hero-anim-date">
            {weddingData.dateLabel}
          </span>
        </div>

        {/* Center golden seam light flare */}
        <div ref={seamRef} className="im-hero-seam-glow" aria-hidden="true" />

        {/* 3D Swinging carved Mughal double doors */}
        <div className="im-hero-doors" aria-hidden="true">
          <div ref={leftDoorRef} className="im-hero-door im-hero-door--left" />
          <div ref={rightDoorRef} className="im-hero-door im-hero-door--right" />
        </div>

        {/* Ornate scalloped floating Tap-to-Open plaque button */}
        <button
          type="button"
          className={`im-hero-tap ${opened ? "is-hidden" : ""}`}
          onClick={onOpen}
          aria-label="Tap to open the wedding invitation"
          tabIndex={opened ? -1 : 0}
        >
          <span className="im-hero-tap-wrap">
            <span className="im-hero-tap-crest" aria-hidden="true">
              ॥ श्री गणेशाय नमः ॥
            </span>
            <span className="im-hero-tap-pill">
              <span className="im-hero-tap-flower" aria-hidden="true">❀</span>
              <span className="im-hero-tap-text">Tap to Open</span>
              <span className="im-hero-tap-flower" aria-hidden="true">❀</span>
            </span>
          </span>
        </button>

        {/* Clean minimal scroll cue after opening */}
        {opened && (
          <button
            ref={scrollCueRef}
            type="button"
            className="im-hero-scroll"
            onClick={scrollToInvitation}
            style={{ opacity: 0 }}
            aria-label="Scroll to invitation"
          >
            <span>Scroll</span>
            <ChevronDown size={18} strokeWidth={2.2} />
          </button>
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
