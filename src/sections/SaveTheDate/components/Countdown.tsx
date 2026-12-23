import { useEffect, useRef, useState } from "react";
import { CalendarPlus, Check } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { weddingData } from "@/data/weddingData";
import { CountdownUnit } from "./CountdownUnit";

export const Countdown = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [finished, setFinished] = useState(false);
  const [savedCal, setSavedCal] = useState(false);

  useEffect(() => {
    const targetMs = new Date(weddingData.weddingDateIso).getTime();
    const update = () => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        setFinished(true);
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setFinished(false);
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".im-flip-unit", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: wrap,
            start: "top 88%",
            once: true,
          },
        });
      }, wrap);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleDownloadIcs = () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Shweta & Raghav//Shubh Vivah 2027//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:shweta-raghav-shubh-vivah-20270129@wedding-invite",
      "DTSTAMP:20261223T000000Z",
      "DTSTART;VALUE=DATE:20270129",
      "DTEND;VALUE=DATE:20270130",
      `SUMMARY:${weddingData.displayCoupleLine} — Shubh Vivah`,
      `DESCRIPTION:Auspicious wedding celebrations of ${weddingData.brideFullName} & ${weddingData.groomFullName}. With the blessings of ${weddingData.brideMother}, ${weddingData.brideFather}, ${weddingData.groomMother}, and ${weddingData.groomFather}.`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Shweta-Raghav-Shubh-Vivah.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSavedCal(true);
    window.setTimeout(() => setSavedCal(false), 2600);
  };

  return (
    <div ref={wrapRef} className="im-countdown">
      <p className="im-countdown__title">“The start of a beautiful journey…”</p>
      {finished ? (
        <p className="im-countdown-celebration">Today, our forever begins! ✦</p>
      ) : (
        <div className="im-countdown__grid" role="timer" aria-live="off">
          <CountdownUnit label="Days" value={time.days} />
          <CountdownUnit label="Hours" value={time.hours} />
          <CountdownUnit label="Minutes" value={time.minutes} />
          <CountdownUnit label="Seconds" value={time.seconds} />
        </div>
      )}

      <div className="im-cal-btn-wrap">
        <button
          type="button"
          className={`im-cal-btn ${savedCal ? "is-saved" : ""}`}
          onClick={handleDownloadIcs}
        >
          {savedCal ? (
            <>
              <Check size={15} aria-hidden="true" />
              Calendar Invite Saved
            </>
          ) : (
            <>
              <CalendarPlus size={15} aria-hidden="true" />
              Save Date to Calendar
            </>
          )}
        </button>
      </div>
    </div>
  );
};
