import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarHeart, Flame, Heart, MailOpen, Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { id: "invitation", label: "Invite", icon: MailOpen },
  { id: "couple", label: "Couple", icon: Heart },
  { id: "save-the-date", label: "Date", icon: CalendarHeart },
  { id: "rituals", label: "Rituals", icon: Flame },
  { id: "rsvp", label: "RSVP", icon: Sparkles },
] as const;

type MobileQuickNavProps = {
  visible: boolean;
};

export const MobileQuickNav = ({ visible }: MobileQuickNavProps) => {
  const [showBar, setShowBar] = useState(false);
  const [activeId, setActiveId] = useState<string>("invitation");

  useEffect(() => {
    if (!visible) {
      setShowBar(false);
      return;
    }

    const onScroll = () => {
      const hero = document.getElementById("opening");
      const threshold = (hero?.offsetHeight || window.innerHeight) * 0.65;
      setShowBar(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!elements.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries[0]?.target.id) {
          setActiveId(visibleEntries[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [visible]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="im-quick-nav-anchor" aria-hidden={!(visible && showBar)}>
      <AnimatePresence>
        {visible && showBar && (
          <motion.nav
            className="im-quick-nav"
            aria-label="Quick section navigation"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`im-quick-nav__item ${active ? "is-active" : ""}`}
                  onClick={() => scrollTo(item.id)}
                  aria-current={active ? "location" : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="quick-nav-pill"
                      className="im-quick-nav__pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="im-quick-nav__icon" size={14} strokeWidth={2.1} aria-hidden="true" />
                  <span className="im-quick-nav__label">{item.label}</span>
                </button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
};
