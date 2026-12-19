import type { CSSProperties } from "react";

const PETALS = [
  { left: "4%", size: 15, delay: "0s", dur: "14s", drift: "42px" },
  { left: "11%", size: 12, delay: "3.2s", dur: "18s", drift: "-36px" },
  { left: "18%", size: 18, delay: "6.4s", dur: "15.5s", drift: "58px" },
  { left: "26%", size: 14, delay: "1.8s", dur: "21s", drift: "-54px" },
  { left: "33%", size: 16, delay: "9.2s", dur: "16s", drift: "38px" },
  { left: "41%", size: 13, delay: "4.6s", dur: "19.5s", drift: "-68px" },
  { left: "49%", size: 19, delay: "11s", dur: "14.8s", drift: "48px" },
  { left: "57%", size: 12, delay: "2.2s", dur: "22.5s", drift: "-42px" },
  { left: "64%", size: 17, delay: "7.8s", dur: "17s", drift: "64px" },
  { left: "71%", size: 14, delay: "5.4s", dur: "20s", drift: "-58px" },
  { left: "78%", size: 15, delay: "12.5s", dur: "16.5s", drift: "46px" },
  { left: "84%", size: 13, delay: "0.9s", dur: "19s", drift: "-48px" },
  { left: "90%", size: 18, delay: "8.6s", dur: "15s", drift: "-34px" },
  { left: "95%", size: 12, delay: "3.8s", dur: "23s", drift: "-60px" },
];

export const FallingDecorations = () => (
  <div className="im-petal-field" aria-hidden="true">
    {PETALS.map((p, idx) => (
      <span
        key={idx}
        className="im-petal"
        style={
          {
            left: p.left,
            width: p.size,
            height: Math.round(p.size * 1.25),
            animationDelay: p.delay,
            animationDuration: p.dur,
            "--drift": p.drift,
          } as CSSProperties
        }
      />
    ))}
  </div>
);
