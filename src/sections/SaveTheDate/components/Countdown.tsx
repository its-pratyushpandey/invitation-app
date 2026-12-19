import { useEffect, useState } from "react";
import { weddingData } from "@/data/weddingData";
import { CountdownUnit } from "./CountdownUnit";

export const Countdown = () => {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [finished, setFinished] = useState(false);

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

  return (
    <div className="im-countdown">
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
    </div>
  );
};
