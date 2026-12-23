import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { weddingData } from "@/data/weddingData";
import { GaneshaEmblem } from "@/components/GaneshaEmblem";

type ConfettiPiece = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  w: number;
  h: number;
  rot: number;
  vr: number;
  color: string;
  alpha: number;
  kind: "ribbon" | "spark";
};

const GOLD_PALETTE = ["#fbe7ad", "#d8ad55", "#a9792c", "#fff3c4", "#e6c36c"];

export const ScratchCard = () => {
  const foilRef = useRef<HTMLCanvasElement>(null);
  const confettiRef = useRef<HTMLCanvasElement>(null);
  const scratchingRef = useRef(false);
  const revealedRef = useRef(false);
  const movesCountRef = useRef(0);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const lastWidthRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const fireConfetti = useCallback(() => {
    const canvas = confettiRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const pieces: ConfettiPiece[] = Array.from({ length: 92 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9;
      return {
        x: cx + (Math.random() - 0.5) * 160,
        y: cy + (Math.random() - 0.5) * 65,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.8,
        size: 3 + Math.random() * 4.2,
        w: 6 + Math.random() * 9,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.25,
        color: GOLD_PALETTE[i % GOLD_PALETTE.length],
        alpha: 1,
        kind: i % 3 === 0 ? "spark" : "ribbon",
      };
    });

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let alive = 0;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.985;
        p.rot += p.vr;
        p.alpha -= 0.011;
        if (p.alpha <= 0) continue;
        alive++;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.kind === "spark") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }
      if (alive > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const triggerReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setRevealed(true);
    fireConfetti();
  }, [fireConfetti]);

  const drawFoil = useCallback(() => {
    if (revealedRef.current) return;
    const canvas = foilRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    lastWidthRef.current = Math.round(rect.width);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Rich brushed metallic gold foil gradient
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, "#b98632");
    grad.addColorStop(0.22, "#fbe7ad");
    grad.addColorStop(0.45, "#d8ad55");
    grad.addColorStop(0.7, "#fbe7ad");
    grad.addColorStop(1, "#a9792c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Subtle brushed foil grain lines
    ctx.globalAlpha = 0.09;
    ctx.strokeStyle = "#fff";
    for (let y = 0; y < rect.height; y += 3) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y + (y % 2 === 0 ? 1 : -1));
      ctx.stroke();
    }

    // Gold shimmer speckles
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = "#fff9dc";
    for (let i = 0; i < 72; i++) {
      const px = (i * 127) % rect.width;
      const py = (i * 73) % rect.height;
      ctx.beginPath();
      ctx.arc(px, py, 0.8 + (i % 3) * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine inner engraved gold border
    ctx.globalAlpha = 0.65;
    ctx.strokeStyle = "#7a5216";
    ctx.lineWidth = 1.5;
    const inset = 12;
    ctx.strokeRect(inset, inset, rect.width - inset * 2, rect.height - inset * 2);

    // Corner decorative brackets
    ctx.lineWidth = 2;
    const b = 20;
    const corners: [number, number, number, number][] = [
      [inset + 6, inset + 6, 1, 1],
      [rect.width - inset - 6, inset + 6, -1, 1],
      [inset + 6, rect.height - inset - 6, 1, -1],
      [rect.width - inset - 6, rect.height - inset - 6, -1, -1],
    ];
    for (const [cx, cy, dx, dy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * b);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * b, cy);
      ctx.stroke();
    }

    // Subtle sacred watermark circle in center
    ctx.globalAlpha = 0.14;
    ctx.strokeStyle = "#6e3b1c";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(rect.width / 2, rect.height / 2, Math.min(rect.width, rect.height) * 0.36, 0, Math.PI * 2);
    ctx.stroke();

    // Engraved prompt typography
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = "#6e3b1c";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const fontSize = Math.max(20, Math.min(34, rect.width * 0.045));
    ctx.font = `600 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText("Scratch To Reveal", rect.width / 2, rect.height / 2 - fontSize * 0.56);
    ctx.fillText("Our Wedding Date", rect.width / 2, rect.height / 2 + fontSize * 0.56);

    // Engraved diamond rule above & below
    ctx.strokeStyle = "#6e3b1c";
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1;
    for (const ry of [rect.height / 2 - fontSize * 1.42, rect.height / 2 + fontSize * 1.42]) {
      ctx.beginPath();
      ctx.moveTo(rect.width / 2 - 58, ry);
      ctx.lineTo(rect.width / 2 - 10, ry);
      ctx.moveTo(rect.width / 2 + 10, ry);
      ctx.lineTo(rect.width / 2 + 58, ry);
      ctx.stroke();
      ctx.fillStyle = "#6e3b1c";
      ctx.fillText("✦", rect.width / 2, ry + 1);
    }

    ctx.globalAlpha = 1;
  }, []);

  useEffect(() => {
    drawFoil();
    const onResize = () => {
      const canvas = foilRef.current;
      if (!canvas) return;
      const w = Math.round(canvas.getBoundingClientRect().width);
      if (w > 0 && w !== lastWidthRef.current) {
        drawFoil();
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [drawFoil]);

  const checkScratchProgress = () => {
    const canvas = foilRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx || revealedRef.current) return;
    try {
      const { width, height } = canvas;
      const sample = ctx.getImageData(0, 0, width, height).data;
      let cleared = 0;
      let total = 0;
      const stride = 64;
      for (let i = 3; i < sample.length; i += stride * 4) {
        total++;
        if (sample[i] < 128) cleared++;
      }
      if (total > 0 && cleared / total > 0.34) {
        triggerReveal();
      }
    } catch {
      // Ignore canvas readback restriction if any
    }
  };

  const eraseAt = (clientX: number, clientY: number) => {
    const canvas = foilRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx || revealedRef.current) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.lineWidth = Math.max(46, rect.width * 0.088);

    ctx.beginPath();
    if (lastPosRef.current) {
      ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    } else {
      ctx.moveTo(x, y);
    }
    ctx.lineTo(x + 0.1, y + 0.1);
    ctx.stroke();

    lastPosRef.current = { x, y };
    movesCountRef.current += 1;
    if (movesCountRef.current % 6 === 0) {
      checkScratchProgress();
    }
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (revealedRef.current) return;
    scratchingRef.current = true;
    lastPosRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    eraseAt(e.clientX, e.clientY);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!scratchingRef.current) return;
    eraseAt(e.clientX, e.clientY);
  };

  const onPointerUp = () => {
    scratchingRef.current = false;
    lastPosRef.current = null;
    checkScratchProgress();
  };

  return (
    <div className="im-gold-scratch__card-wrap">
      <canvas ref={confettiRef} className="im-gold-scratch__sparkles" aria-hidden="true" />

      <div className={`im-gold-scratch__card ${revealed ? "is-revealed" : ""}`}>
        {/* Subtle Ganesha watermark on the card interior */}
        <GaneshaEmblem className="im-gs-watermark" />

        {/* Corner floral sprays & swaying bells tucked inside corners */}
        <img src="/assets/blush-floral-corner.webp" alt="" className="im-gs-corner im-gs-corner--tl" loading="lazy" decoding="async" aria-hidden="true" />
        <img src="/assets/blush-floral-corner.webp" alt="" className="im-gs-corner im-gs-corner--tr" loading="lazy" decoding="async" aria-hidden="true" />
        <img src="/assets/blush-floral-corner.webp" alt="" className="im-gs-corner im-gs-corner--bl" loading="lazy" decoding="async" aria-hidden="true" />
        <img src="/assets/blush-floral-corner.webp" alt="" className="im-gs-corner im-gs-corner--br" loading="lazy" decoding="async" aria-hidden="true" />
        <img src="/assets/hanging-bell.webp" alt="" className="im-gs-bell im-gs-bell--left" loading="lazy" decoding="async" aria-hidden="true" />
        <img src="/assets/hanging-bell.webp" alt="" className="im-gs-bell im-gs-bell--right" loading="lazy" decoding="async" aria-hidden="true" />

        <div className="im-gold-scratch__revealed" aria-hidden={!revealed}>
          <div className="im-gs-rule-row">
            <span />
            <GaneshaEmblem className="im-gs-ganesha" />
            <span />
          </div>
          <span className="im-gs-day">{weddingData.dayOfWeek}</span>
          <strong className="im-gs-date-num">{weddingData.dayNumber}</strong>
          <span className="im-gs-month-year">{weddingData.monthYear}</span>
          <div className="im-gs-lotus-divider" aria-hidden="true">
            <span />
            <i>❀</i>
            <span />
          </div>
        </div>

        <canvas
          ref={foilRef}
          className={`im-gold-scratch__canvas ${revealed ? "is-revealed" : ""}`}
          aria-label="Scratch to reveal the wedding date"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />
      </div>

      {!revealed && (
        <div className="im-gold-scratch__hint">
          <span className="im-gold-scratch__hint-text">Gently swipe to reveal</span>
          <div className="im-gold-scratch__ornament" aria-hidden="true">
            <span />
            ✦
            <span />
          </div>
          <button
            type="button"
            className="im-gs-reveal-btn"
            onClick={triggerReveal}
          >
            Reveal Date
          </button>
        </div>
      )}
    </div>
  );
};
