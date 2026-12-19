import type { CSSProperties } from "react";

const PETALS = [
  { left: "2%", size: 17, delay: "0s", dur: "14.5s", drift: "52px", rot: "520deg" },
  { left: "8%", size: 14, delay: "3.1s", dur: "18.8s", drift: "-42px", rot: "-480deg" },
  { left: "14%", size: 21, delay: "6.4s", dur: "15.2s", drift: "72px", rot: "560deg" },
  { left: "21%", size: 16, delay: "1.6s", dur: "21.4s", drift: "-64px", rot: "420deg" },
  { left: "28%", size: 19, delay: "9.2s", dur: "16.1s", drift: "48px", rot: "-540deg" },
  { left: "35%", size: 14, delay: "4.6s", dur: "19.6s", drift: "-78px", rot: "490deg" },
  { left: "42%", size: 22, delay: "11.2s", dur: "14.9s", drift: "58px", rot: "-460deg" },
  { left: "49%", size: 15, delay: "2.3s", dur: "22.5s", drift: "-52px", rot: "540deg" },
  { left: "56%", size: 20, delay: "7.8s", dur: "17.2s", drift: "68px", rot: "-510deg" },
  { left: "63%", size: 16, delay: "5.4s", dur: "20.2s", drift: "-62px", rot: "470deg" },
  { left: "70%", size: 18, delay: "12.6s", dur: "16.6s", drift: "54px", rot: "-520deg" },
  { left: "76%", size: 14, delay: "0.8s", dur: "19.1s", drift: "-48px", rot: "550deg" },
  { left: "82%", size: 21, delay: "8.4s", dur: "15.4s", drift: "-44px", rot: "-490deg" },
  { left: "88%", size: 15, delay: "3.9s", dur: "23.2s", drift: "-68px", rot: "460deg" },
  { left: "93%", size: 18, delay: "6.9s", dur: "17.8s", drift: "-54px", rot: "-530deg" },
  { left: "97%", size: 13, delay: "10.1s", dur: "20.9s", drift: "-72px", rot: "510deg" },
];

export const RealisticRosePetal = ({ size, idSuffix }: { size: number; idSuffix: string }) => (
  <svg width={size} height={Math.round(size * 1.15)} viewBox="0 0 36 42" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id={`rp-${idSuffix}`} cx="36%" cy="30%" r="72%">
        <stop offset="0%" stopColor="#fde3e7" />
        <stop offset="48%" stopColor="#f2a6b5" />
        <stop offset="86%" stopColor="#d96e84" />
        <stop offset="100%" stopColor="#b84b63" />
      </radialGradient>
    </defs>
    <path
      d="M19 3C11 6 4 14 4 24c0 9 7 15 14 15 7 0 14-7 14-16 0-7-4-11-6-15-2-4-4-6-7-5Z"
      fill={`url(#rp-${idSuffix})`}
    />
    <path
      d="M18 8c-4 5-6 12-5 19 .8 4 3 7 6 8-2-6-2-14 1-22 .6-2 .2-4-2-5Z"
      fill="rgba(255,245,246,0.42)"
    />
  </svg>
);

export const FallingDecorations = () => (
  <div className="im-petal-field" aria-hidden="true">
    {PETALS.map((p, idx) => (
      <span
        key={idx}
        className="im-petal"
        style={
          {
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.dur,
            "--drift": p.drift,
            "--rot": p.rot,
          } as CSSProperties
        }
      >
        <RealisticRosePetal size={p.size} idSuffix={`g-${idx}`} />
      </span>
    ))}
  </div>
);
