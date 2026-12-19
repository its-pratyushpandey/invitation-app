import { useEffect, useRef, useState } from "react";

type CountdownUnitProps = {
  label: string;
  value: number;
};

const pad = (n: number) => String(Math.max(0, n)).padStart(2, "0");

export const CountdownUnit = ({ label, value }: CountdownUnitProps) => {
  const [current, setCurrent] = useState(value);
  const [previous, setPrevious] = useState(value);
  const [flipping, setFlipping] = useState(false);
  const [flipId, setFlipId] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (value === current) return;
    setPrevious(current);
    setCurrent(value);
    setFlipping(true);
    setFlipId((id) => id + 1);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setFlipping(false);
      setPrevious(value);
    }, 660);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [value, current]);

  const currStr = pad(current);
  const prevStr = pad(flipping ? previous : current);

  return (
    <div className="im-flip-unit">
      <div className="im-flip-card" aria-label={`${current} ${label}`}>
        {/* Static top half always shows the incoming/current value */}
        <div className="im-flip-half im-flip-half--top">
          <span>{currStr}</span>
        </div>

        {/* Static bottom half shows previous while flipping, otherwise matches current */}
        <div className="im-flip-half im-flip-half--bottom">
          <span>{prevStr}</span>
        </div>

        {/* Synchronized 3D animated flaps (top folds down 0->-90deg, bottom unfolds 90->0deg) */}
        {flipping && (
          <>
            <div
              key={`top-${flipId}`}
              className="im-flip-half im-flip-half--top im-flip-flap--top"
              aria-hidden="true"
            >
              <span>{prevStr}</span>
            </div>
            <div
              key={`bot-${flipId}`}
              className="im-flip-half im-flip-half--bottom im-flip-flap--bottom"
              aria-hidden="true"
            >
              <span>{currStr}</span>
            </div>
          </>
        )}

        {/* Center split seam with metallic 3D gold rivets */}
        <div className="im-flip-hinge" aria-hidden="true">
          <i />
          <i />
        </div>
      </div>
      <span className="im-flip-label">{label}</span>
    </div>
  );
};
