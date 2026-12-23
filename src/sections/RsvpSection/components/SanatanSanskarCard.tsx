import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Flame, Flower2 } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import {
  MangalKalashSvg,
  SacredChakraBackdrop,
  SacredDiyaSvg,
  SacredSwastikaIcon,
} from "@/components/SanatanMotifs";

type TabId = "mangalashtak" | "saptapadi" | "aashirwad";

const AASHIRWAD_STORAGE_KEY = "wedding_aashirwad_tiwari_2027";

const TABS: { id: TabId; label: string; devanagari: string }[] = [
  { id: "mangalashtak", label: "Mangalashtak", devanagari: "मंगलाष्टक" },
  { id: "saptapadi", label: "Saptapadi", devanagari: "सप्तपदी" },
  { id: "aashirwad", label: "Aashirwad", devanagari: "आशीर्वाद" },
];

const SHOWER_PETALS = [
  { x: -110, y: -92, rot: -160, delay: 0, color: "#f6b244", size: 11 },
  { x: -72, y: -115, rot: 140, delay: 0.05, color: "#ea7f94", size: 13 },
  { x: -34, y: -124, rot: -200, delay: 0.08, color: "#f8c84e", size: 10 },
  { x: 0, y: -132, rot: 180, delay: 0.03, color: "#f08fa2", size: 12 },
  { x: 38, y: -120, rot: -145, delay: 0.09, color: "#f6b244", size: 11 },
  { x: 76, y: -110, rot: 210, delay: 0.04, color: "#ea7f94", size: 13 },
  { x: 112, y: -88, rot: -175, delay: 0.07, color: "#f8c84e", size: 10 },
  { x: -88, y: -56, rot: 125, delay: 0.12, color: "#f39fb0", size: 10 },
  { x: 88, y: -58, rot: -130, delay: 0.11, color: "#ffda6b", size: 10 },
  { x: -48, y: -86, rot: 220, delay: 0.14, color: "#f6a236", size: 9 },
  { x: 50, y: -84, rot: -195, delay: 0.13, color: "#e86f86", size: 9 },
  { x: 0, y: -96, rot: 165, delay: 0.1, color: "#ffe078", size: 10 },
];

export const SanatanSanskarCard = () => {
  const [activeTab, setActiveTab] = useState<TabId>("mangalashtak");
  const [vowIndex, setVowIndex] = useState(0);
  const [diyaLit, setDiyaLit] = useState(false);
  const [showerCount, setShowerCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(AASHIRWAD_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as { lit?: boolean; count?: number };
      if (parsed?.lit) setDiyaLit(true);
      if (typeof parsed?.count === "number" && parsed.count > 0) {
        setShowerCount(parsed.count);
      }
    } catch {
      // Ignore corrupt localStorage entries
    }
  }, []);

  const handleOfferBlessing = () => {
    const nextCount = showerCount + 1;
    setDiyaLit(true);
    setShowerCount(nextCount);
    setBurstKey((k) => k + 1);
    try {
      localStorage.setItem(
        AASHIRWAD_STORAGE_KEY,
        JSON.stringify({ lit: true, count: nextCount }),
      );
    } catch {
      // Ignore storage quota issues
    }
  };

  const activeVow = weddingData.saptapadiVows[vowIndex];
  const shlokaLines = weddingData.mangalashtak.shloka.split("\n");

  const prevVow = () =>
    setVowIndex(
      (i) => (i - 1 + weddingData.saptapadiVows.length) % weddingData.saptapadiVows.length,
    );
  const nextVow = () =>
    setVowIndex((i) => (i + 1) % weddingData.saptapadiVows.length);

  return (
    <aside className="im-sanatan-card" aria-label="Sacred Vedic traditions and blessings">
      {/* Subtle rotating sacred mandala geometry */}
      <SacredChakraBackdrop className="im-sanatan-chakra" />

      {/* Top Sacred Invocation Banner */}
      <header className="im-sanatan-header">
        <div className="im-sanatan-emblem-row" aria-hidden="true">
          <SacredSwastikaIcon className="im-sanatan-swastika" />
          <div className="im-sanatan-kalash-badge">
            <MangalKalashSvg className="im-sanatan-kalash" />
          </div>
          <SacredSwastikaIcon className="im-sanatan-swastika" />
        </div>
        <p className="im-sanatan-invocation">॥ शुभ विवाह · सनातन संस्कृति ॥</p>
        <h3 className="im-sanatan-title">Sacred Vedic Traditions</h3>
      </header>

      {/* Animated 3-Tab Switcher */}
      <div
        className="im-sanatan-tabs"
        role="tablist"
        aria-label="Explore Sanatan wedding traditions"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`sanatan-tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`sanatan-panel-${tab.id}`}
              className={`im-sanatan-tab ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="sanatan-active-tab"
                  className="im-sanatan-tab-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  aria-hidden="true"
                />
              )}
              <span className="im-sanatan-tab-text">
                <strong>{tab.label}</strong>
                <small>{tab.devanagari}</small>
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Panel Content */}
      <div className="im-sanatan-body">
        <AnimatePresence mode="wait">
          {activeTab === "mangalashtak" && (
            <motion.div
              key="mangalashtak"
              id="sanatan-panel-mangalashtak"
              role="tabpanel"
              aria-labelledby="sanatan-tab-mangalashtak"
              className="im-sanatan-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="im-sanatan-shloka-box">
                <span className="im-shloka-corner im-shloka-corner--tl" aria-hidden="true">❖</span>
                <span className="im-shloka-corner im-shloka-corner--tr" aria-hidden="true">❖</span>
                <span className="im-shloka-corner im-shloka-corner--bl" aria-hidden="true">❖</span>
                <span className="im-shloka-corner im-shloka-corner--br" aria-hidden="true">❖</span>

                <p className="im-sanatan-shloka">
                  {shlokaLines.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < shlokaLines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
                <div className="im-sanatan-shloka-rule" aria-hidden="true" />
                <p className="im-sanatan-translation">
                  {weddingData.mangalashtak.translation}
                </p>
              </div>

              <div className="im-sanatan-calendar">
                <p className="im-sanatan-calendar-label">
                  <span>Shubh Vivah Calendar</span>
                </p>
                <div className="im-sanatan-dates-grid">
                  {weddingData.events.map((ev) => {
                    const isFeatured = ev.id === "shadi";
                    return (
                      <div
                        key={ev.id}
                        className={`im-sanatan-date-tile ${isFeatured ? "is-featured" : ""}`}
                      >
                        {isFeatured && (
                          <span className="im-date-tile-badge">Main Ceremony</span>
                        )}
                        <span className="im-date-tile-date">{ev.shortDate}</span>
                        <strong className="im-date-tile-name">{ev.name}</strong>
                        <small className="im-date-tile-sanskrit">{ev.sanskritTitle}</small>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "saptapadi" && (
            <motion.div
              key="saptapadi"
              id="sanatan-panel-saptapadi"
              role="tabpanel"
              aria-labelledby="sanatan-tab-saptapadi"
              className="im-sanatan-panel im-saptapadi-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="im-saptapadi-lead">
                Seven sacred steps around the holy Agni binding two souls forever
              </p>

              {/* 7 Numbered Vow Step Pills */}
              <div className="im-saptapadi-steps" role="group" aria-label="Choose sacred vow">
                {weddingData.saptapadiVows.map((vow, idx) => (
                  <button
                    key={vow.step}
                    type="button"
                    aria-pressed={idx === vowIndex}
                    aria-label={`Step ${vow.step}: ${vow.title}`}
                    className={`im-saptapadi-step-btn ${idx === vowIndex ? "is-active" : ""}`}
                    onClick={() => setVowIndex(idx)}
                  >
                    {vow.devanagariStep}
                  </button>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="im-saptapadi-progress" aria-hidden="true">
                <motion.div
                  className="im-saptapadi-progress-fill"
                  animate={{
                    scaleX: (vowIndex + 1) / weddingData.saptapadiVows.length,
                  }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              {/* Active Vow Display */}
              <div className="im-saptapadi-card-stage">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeVow.step}
                    className="im-saptapadi-vow-card"
                    initial={{ opacity: 0, x: 18, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -18, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="im-saptapadi-badge">
                      {activeVow.sanskrit} · Vow {activeVow.step} of 7
                    </span>
                    <h4 className="im-saptapadi-title">{activeVow.title}</h4>
                    <p className="im-saptapadi-meaning">“{activeVow.meaning}”</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Prev / Next Navigation */}
              <div className="im-saptapadi-nav">
                <button
                  type="button"
                  className="im-saptapadi-nav-btn"
                  onClick={prevVow}
                  aria-label="Previous vow"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  Previous
                </button>
                <span className="im-saptapadi-counter" aria-live="polite">
                  {activeVow.devanagariStep} / ७
                </span>
                <button
                  type="button"
                  className="im-saptapadi-nav-btn"
                  onClick={nextVow}
                  aria-label="Next vow"
                >
                  Next
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === "aashirwad" && (
            <motion.div
              key="aashirwad"
              id="sanatan-panel-aashirwad"
              role="tabpanel"
              aria-labelledby="sanatan-tab-aashirwad"
              className="im-sanatan-panel im-aashirwad-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="im-aashirwad-subtitle">
                Light an auspicious deepam &amp; shower floral blessings upon the couple
              </p>

              <div className={`im-diya-stage ${diyaLit ? "is-lit" : ""}`}>
                {/* Animated Pushpanjali petal burst on click */}
                <AnimatePresence>
                  {burstKey > 0 && (
                    <div key={burstKey} className="im-pushpanjali-burst" aria-hidden="true">
                      {SHOWER_PETALS.map((p, i) => (
                        <motion.span
                          key={i}
                          className="im-pushpanjali-petal"
                          style={{
                            width: p.size,
                            height: Math.round(p.size * 1.35),
                            backgroundColor: p.color,
                          }}
                          initial={{ x: 0, y: 10, opacity: 0, scale: 0.5, rotate: 0 }}
                          animate={{
                            x: [0, p.x * 0.72, p.x],
                            y: [10, p.y, p.y + 128],
                            opacity: [0, 1, 0.95, 0],
                            scale: [0.5, 1.08, 0.92, 0.65],
                            rotate: p.rot,
                          }}
                          transition={{
                            duration: 2.1,
                            delay: p.delay,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      ))}
                    </div>
                  )}
                </AnimatePresence>

                <motion.div
                  className="im-diya-figure"
                  animate={diyaLit ? { scale: [1, 1.05, 1] } : { scale: 1 }}
                  transition={{ duration: 0.55 }}
                >
                  <SacredDiyaSvg className="im-diya-svg" lit={diyaLit} />
                </motion.div>
              </div>

              <button
                type="button"
                className="im-diya-btn"
                onClick={handleOfferBlessing}
              >
                {diyaLit ? (
                  <>
                    <Flower2 size={16} aria-hidden="true" />
                    Shower Flowers Again ❀
                  </>
                ) : (
                  <>
                    <Flame size={16} aria-hidden="true" />
                    Offer Sacred Diya &amp; Pushpanjali
                  </>
                )}
              </button>

              {diyaLit ? (
                <motion.div
                  className="im-aashirwad-thanks"
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="im-aashirwad-sanskrit">
                    ॥ आपकी मंगलकामनाओं के लिए कोटिशः धन्यवाद ॥
                  </p>
                  <p className="im-aashirwad-meta">
                    Your sacred deepam is glowing
                    {showerCount > 1 ? ` · ${showerCount} floral blessings offered` : ""}
                  </p>
                </motion.div>
              ) : (
                <p className="im-aashirwad-hint">
                  Tap above to illuminate the deepam with love and prayers
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Sacred Mantra Strip */}
      <footer className="im-sanatan-footer">
        <span className="im-sanatan-footer-line" aria-hidden="true" />
        <p>॥ ॐ श्री गणेशाय नमः · ॐ नमो भगवते वासुदेवाय ॥</p>
        <span className="im-sanatan-footer-line" aria-hidden="true" />
      </footer>
    </aside>
  );
};
