import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { weddingData } from "@/data/weddingData";

const TILTS = [-3, 2.4, -1.6, 3.0, -2.4, 1.8];

export const Gallery = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [dragging, setDragging] = useState(false);
  const dragStateRef = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });
  const touchStartX = useRef<number | null>(null);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 10);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [updateScrollButtons]);

  useEffect(() => {
    if (active === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowLeft") {
        setActive((curr) =>
          curr === null ? null : (curr - 1 + weddingData.gallery.length) % weddingData.gallery.length,
        );
      }
      if (e.key === "ArrowRight") {
        setActive((curr) => (curr === null ? null : (curr + 1) % weddingData.gallery.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const scrollTrack = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const onTrackPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return; // Let native touch momentum scroll handle mobile
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: 0,
    };
    setDragging(true);
  };

  const onTrackPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const ds = dragStateRef.current;
    const el = trackRef.current;
    if (!ds.active || !el) return;
    const dx = e.clientX - ds.startX;
    ds.moved = Math.max(ds.moved, Math.abs(dx));
    el.scrollLeft = ds.startScroll - dx;
  };

  const onTrackPointerEnd = () => {
    dragStateRef.current.active = false;
    setDragging(false);
  };

  return (
    <section id="gallery" className="im-gallery-polaroid" aria-labelledby="gallery-heading">
      <div className="im-toran-strip im-toran-drape" aria-hidden="true" />

      <motion.header
        className="im-section-heading im-gallery-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <p className="im-eyebrow gold-shimmer-text">Memories to treasure</p>
        <h2 id="gallery-heading" className="im-title">Blessed Moments</h2>
        <motion.div
          className="im-title-rule"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.12 }}
          viewport={{ once: true, amount: 0.1 }}
          aria-hidden="true"
        />
        <p className="im-subtitle">
          Every smile, every laugh, every stolen glance — captured forever.
        </p>
      </motion.header>

      <motion.div
        className="im-polaroid-viewport"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        viewport={{ once: true, amount: 0.08 }}
      >
        <button
          type="button"
          className="im-gallery-nav-btn im-gallery-nav-btn--prev"
          onClick={() => scrollTrack(-1)}
          disabled={!canPrev}
          aria-label="Previous photos"
        >
          <ChevronLeft size={22} />
        </button>

        <div
          ref={trackRef}
          className={`im-polaroid-track ${dragging ? "is-dragging" : ""}`}
          onPointerDown={onTrackPointerDown}
          onPointerMove={onTrackPointerMove}
          onPointerUp={onTrackPointerEnd}
          onPointerLeave={onTrackPointerEnd}
          onPointerCancel={onTrackPointerEnd}
        >
          {weddingData.gallery.map((item, idx) => (
            <div key={item.src} className="im-polaroid-slot">
              <svg
                className="im-polaroid-wire"
                viewBox="0 0 100 30"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 8 Q50 30 100 8"
                  fill="none"
                  stroke="#5a4630"
                  strokeWidth="1.4"
                />
              </svg>

              <span className="im-polaroid-bulb im-polaroid-bulb--l" aria-hidden="true">
                <i className="im-polaroid-bulb-wire" />
                <i className="im-polaroid-bulb-cap" />
                <i
                  className="im-polaroid-bulb-glass"
                  style={{ animationDelay: `${idx * 0.22}s` }}
                />
              </span>
              <span className="im-polaroid-bulb im-polaroid-bulb--r" aria-hidden="true">
                <i className="im-polaroid-bulb-wire" />
                <i className="im-polaroid-bulb-cap" />
                <i
                  className="im-polaroid-bulb-glass"
                  style={{ animationDelay: `${idx * 0.22 + 0.36}s` }}
                />
              </span>

              <div
                className="im-polaroid-hang"
                style={
                  {
                    "--tilt": `${TILTS[idx % TILTS.length]}deg`,
                    animationDelay: `${-idx * 0.85}s`,
                  } as CSSProperties
                }
              >
                <span className="im-polaroid-clip" aria-hidden="true" />
                <button
                  type="button"
                  className="im-polaroid-card"
                  onClick={() => {
                    if (dragStateRef.current.moved > 6) return;
                    setActive(idx);
                  }}
                  aria-label={`View full-size photograph: ${item.alt}`}
                >
                  <div className="im-polaroid-photo">
                    <img src={item.src} alt={item.alt} loading="lazy" decoding="async" draggable={false} />
                  </div>
                  <span className="im-polaroid-caption">{item.caption ?? ""}</span>
                  <img
                    src="/assets/polaroid-ornament.webp"
                    alt=""
                    className="im-polaroid-sticker"
                    loading="lazy"
                    decoding="async"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="im-gallery-nav-btn im-gallery-nav-btn--next"
          onClick={() => scrollTrack(1)}
          disabled={!canNext}
          aria-label="Next photos"
        >
          <ChevronRight size={22} />
        </button>

        <p className="im-gallery-swipe-hint" aria-hidden="true">
          <span>←</span> Swipe to explore memories <span>→</span>
        </p>
      </motion.div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="im-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActive(null);
            }}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(delta) > 45) {
                setActive((curr) => {
                  if (curr === null) return null;
                  return delta < 0
                    ? (curr + 1) % weddingData.gallery.length
                    : (curr - 1 + weddingData.gallery.length) % weddingData.gallery.length;
                });
              }
              touchStartX.current = null;
            }}
          >
            <button
              type="button"
              className="im-lightbox-btn im-lightbox-close"
              onClick={() => setActive(null)}
              aria-label="Close gallery"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="im-lightbox-btn im-lightbox-prev"
              onClick={() =>
                setActive(
                  (active - 1 + weddingData.gallery.length) % weddingData.gallery.length,
                )
              }
              aria-label="Previous photo"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.img
              key={weddingData.gallery[active].src}
              src={weddingData.gallery[active].src}
              alt={weddingData.gallery[active].alt}
              className="im-lightbox-img"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            />

            <button
              type="button"
              className="im-lightbox-btn im-lightbox-next"
              onClick={() => setActive((active + 1) % weddingData.gallery.length)}
              aria-label="Next photo"
            >
              <ChevronRight size={22} />
            </button>

            <div className="im-lightbox-counter" aria-live="polite">
              {active + 1} / {weddingData.gallery.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
