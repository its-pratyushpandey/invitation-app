import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageCircle, X } from "lucide-react";
import { weddingData } from "@/data/weddingData";

const STORAGE_KEY = "wedding_rsvp_tiwari_2027";
const COUNTRY_CODES = [
  "+91", "+1", "+44", "+971", "+966", "+974", "+968", "+965",
  "+61", "+65", "+60", "+977", "+49", "+33", "+31", "+64",
];

type SavedRsvp = {
  attendance: "attending" | "declined";
  celebrations: string[];
  name: string;
  guests: number;
  countryCode: string;
  mobile: string;
  submittedAt: string;
};

const eventNames = weddingData.events.map((e) => e.name);

export const RsvpForm = () => {
  const [attendance, setAttendance] = useState<"attending" | "declined">("attending");
  const [selectedEvents, setSelectedEvents] = useState<string[]>(eventNames);
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(1);
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [saved, setSaved] = useState<SavedRsvp | null>(null);

  const endpoint = import.meta.env.VITE_RSVP_ENDPOINT as string | undefined;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SavedRsvp;
      if (parsed?.name) {
        const filteredCelebrations = Array.isArray(parsed.celebrations)
          ? parsed.celebrations.filter((ev) => eventNames.includes(ev))
          : eventNames;
        const nextRecord: SavedRsvp = {
          ...parsed,
          celebrations:
            parsed.attendance === "attending" && filteredCelebrations.length === 0
              ? eventNames
              : filteredCelebrations,
        };
        setSaved(nextRecord);
        setAttendance(nextRecord.attendance);
        setSelectedEvents(nextRecord.celebrations);
        setName(nextRecord.name);
        setGuests(nextRecord.guests || 1);
        setCountryCode(nextRecord.countryCode || "+91");
        setMobile(nextRecord.mobile || "");
        setStatus("success");
      }
    } catch {
      // Ignore corrupt localStorage entries
    }
  }, []);

  const allChecked = selectedEvents.length === eventNames.length;

  const toggleAllEvents = () => {
    setSelectedEvents(allChecked ? [] : [...eventNames]);
  };

  const toggleEvent = (label: string) => {
    setSelectedEvents((curr) =>
      curr.includes(label) ? curr.filter((x) => x !== label) : [...curr, label],
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter your full name.");
      return;
    }
    if (attendance === "attending" && selectedEvents.length === 0) {
      setError("Please choose at least one celebration to join.");
      return;
    }
    if (mobile.trim() && !/^[0-9\s-]{7,15}$/.test(mobile.trim())) {
      setError("Please enter a valid mobile number (or leave it blank).");
      return;
    }

    setError("");
    setStatus("loading");

    const record: SavedRsvp = {
      attendance,
      celebrations: attendance === "attending" ? selectedEvents : [],
      name: trimmed,
      guests: attendance === "attending" ? guests : 0,
      countryCode,
      mobile: mobile.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota issues
    }

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
        });
        if (!res.ok) throw new Error("Network error");
      } catch {
        setStatus("error");
        return;
      }
    }

    setSaved(record);
    setStatus("success");
  };

  if (status === "success" && saved) {
    const waText =
      saved.attendance === "attending"
        ? `Namaste! RSVP Confirmation:%0AName: ${encodeURIComponent(saved.name)}%0AAttendance: Joyfully Attending%0AGuests: ${saved.guests}%0ACelebrations: ${encodeURIComponent(saved.celebrations.join(", "))}${saved.mobile ? `%0APhone: ${encodeURIComponent(`${saved.countryCode} ${saved.mobile}`)}` : ""}`
        : `Namaste! RSVP Confirmation:%0AName: ${encodeURIComponent(saved.name)}%0AAttendance: Unable to attend (sending warm blessings).`;

    return (
      <motion.div
        className="im-rsvp-success"
        role="status"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="im-rsvp-success-badge"
          aria-hidden="true"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <Check size={32} />
        </motion.div>
        <h3>Thank You, {saved.name}!</h3>
        <p>
          {saved.attendance === "attending"
            ? `Your RSVP for ${saved.guests} guest${saved.guests > 1 ? "s" : ""} (${saved.celebrations.join(", ")}) has been saved${endpoint ? " and received" : " on this device"}.`
            : "We will miss celebrating with you and thank you for your warm blessings."}
        </p>
        <div className="im-rsvp-success-actions">
          <a
            href={`https://wa.me/${weddingData.whatsappNumber}?text=${waText}`}
            target="_blank"
            rel="noreferrer"
            className="im-rsvp-wa-btn"
          >
            <MessageCircle size={15} /> Share on WhatsApp
          </a>
          <button
            type="button"
            className="im-rsvp-edit-btn"
            onClick={() => setStatus("idle")}
          >
            Edit your response
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form className="im-rsvp-form" onSubmit={handleSubmit} noValidate>
      {/* Full-capsule Attendance toggle pills */}
      <div role="group" aria-label="Attendance selection">
        <span className="im-rsvp-label">Will you attend?</span>
        <div className="im-rsvp-choices">
          <button
            type="button"
            aria-pressed={attendance === "attending"}
            className={`im-rsvp-choice ${attendance === "attending" ? "is-active" : ""}`}
            onClick={() => setAttendance("attending")}
          >
            <span className="im-rsvp-choice-icon" aria-hidden="true">
              <Check size={14} strokeWidth={2.6} />
            </span>
            With joy, we will be there
          </button>

          <button
            type="button"
            aria-pressed={attendance === "declined"}
            className={`im-rsvp-choice ${attendance === "declined" ? "is-active" : ""}`}
            onClick={() => setAttendance("declined")}
          >
            <span className="im-rsvp-choice-icon" aria-hidden="true">
              <X size={14} strokeWidth={2.4} />
            </span>
            With regret, we cannot
          </button>
        </div>
      </div>

      {/* Smoothly animated conditional Celebrations Grid */}
      <AnimatePresence initial={false}>
        {attendance === "attending" && (
          <motion.fieldset
            key="celebrations"
            style={{ border: 0, padding: 0, margin: 0, overflow: "hidden" }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <legend className="im-rsvp-label">Which celebration(s) will you join?</legend>
            <div className="im-rsvp-events-grid">
              <label className={`im-rsvp-event-pill ${allChecked ? "is-checked" : ""}`}>
                <input type="checkbox" checked={allChecked} onChange={toggleAllEvents} />
                All Events
              </label>
              {eventNames.map((ev) => {
                const checked = selectedEvents.includes(ev);
                return (
                  <label
                    key={ev}
                    className={`im-rsvp-event-pill ${checked ? "is-checked" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleEvent(ev)}
                    />
                    {ev}
                  </label>
                );
              })}
            </div>
          </motion.fieldset>
        )}
      </AnimatePresence>

      {/* Name Field */}
      <div>
        <label htmlFor="rsvp-name" className="im-rsvp-label">
          Your Name *
        </label>
        <input
          id="rsvp-name"
          name="name"
          type="text"
          className="im-rsvp-input"
          placeholder="Full name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {/* Guest Stepper + Phone Row */}
      <div
        className="im-rsvp-split-row"
        style={attendance === "declined" ? { gridTemplateColumns: "1fr" } : undefined}
      >
        <AnimatePresence initial={false}>
          {attendance === "attending" && (
            <motion.div
              key="guests"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.28 }}
              style={{ overflow: "hidden" }}
            >
              <span className="im-rsvp-label">Number of Guests *</span>
              <div className="im-rsvp-stepper">
                <button
                  type="button"
                  aria-label="Decrease guests"
                  disabled={guests <= 1}
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                >
                  −
                </button>
                <output aria-live="polite">{guests}</output>
                <button
                  type="button"
                  aria-label="Increase guests"
                  disabled={guests >= 20}
                  onClick={() => setGuests((g) => Math.min(20, g + 1))}
                >
                  +
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div>
          <label htmlFor="rsvp-mobile" className="im-rsvp-label">
            Mobile Number (optional)
          </label>
          <div className="im-rsvp-phone-box">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
            >
              {COUNTRY_CODES.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
            <input
              id="rsvp-mobile"
              name="mobile"
              type="tel"
              placeholder="Enter mobile number"
              autoComplete="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>
        </div>
      </div>

      {error && (
        <p className="im-rsvp-error" role="alert">
          {error}
        </p>
      )}
      {status === "error" && (
        <p className="im-rsvp-error" role="alert">
          Unable to reach the server right now. Your response is saved locally — please try again.
        </p>
      )}

      <button
        type="submit"
        className="im-rsvp-submit"
        disabled={status === "loading" || !name.trim()}
      >
        {status === "loading" ? "Sending…" : "Send RSVP"}
      </button>
    </form>
  );
};
