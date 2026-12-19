import { useEffect, useRef, useState } from "react";

type CountdownUnitProps = {
  label: string;
  value: number;
};

const pad = (n: number) => String(n).padStart(2, "0");

export const CountdownUnit = ({ label, value }: CountdownUnitProps) => {
  const prevRef = useRef(value);
  const [flipKey, setFlipKey] = useState(0);
  const [displayPrev, setDisplayPrev] = useState(value);

  useEffect(() => {
    if (prevRef.current !== value) {
      setDisplayPrev(prevRef.current);
      setFlipKey((k) => k + 1);
      prevRef.current = value;
    }
  }, [value]);

  const currStr = pad(value);
  const prevStr = pad(displayPrev);

  return (
    <div className="im-flip-unit">
      <div className="im-flip-card" aria-label={`${value} ${label}`}>
        {/* Static base halves */}
        <div className="im-flip-half im-flip-half--top">
          <span>{currStr}</span>
        </div>
        <div className="im-flip-half im-flip-half--bottom">
          <span>{prevStr}</span>
        </div>

        {/* Animated 3D flaps triggered on value change */}
        {flipKey > 0 && (
          <div key={`t-${flipKey}`} className="im-flip-half im-flip-half--top im-flip-flap--top" aria-hidden="true">
            <span>{prevStr}</span>
          </div>
        )}
        {flipKey > 0 && (
          <div key={`b-${flipKey}`} className="im-flip-half im-flip-half--bottom im-flip-flap--bottom" aria-hidden="true">
            <span>{currStr}</span>
          </div>
        )}
        {flipKey === 0 && (
          <div className="im-flip-half im-flip-half--bottom" aria-hidden="true">
            <span>{currStr}</span>
          </div>
        )}
      </div>
      <span className="im-flip-label">{label}</span>
    </div>
  );
};
