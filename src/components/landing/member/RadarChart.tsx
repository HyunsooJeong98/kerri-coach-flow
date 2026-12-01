import { useEffect, useRef, useState } from "react";

const AXES = ["포핸드", "백핸드", "서브", "발리", "풋워크", "랠리"] as const;
/** 예시 데이터 — 실제 회원 기록이 아님 */
const BEFORE = [0.55, 0.4, 0.45, 0.35, 0.5, 0.45];
const AFTER = [0.75, 0.6, 0.5, 0.45, 0.65, 0.6];

function points(values: number[], r: number, c: number) {
  return values
    .map((v, i) => {
      const a = (Math.PI * 2 * i) / values.length - Math.PI / 2;
      return `${c + Math.cos(a) * r * v},${c + Math.sin(a) * r * v}`;
    })
    .join(" ");
}

/** 섹션 진입 시 이전 기록 → 현재 기록으로 한 번만 보간되는 레이더 차트 */
export function RadarChart() {
  const ref = useRef<SVGSVGElement | null>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setT(1);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 700, 1);
          setT(1 - Math.pow(1 - p, 3));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const size = 300;
  const c = size / 2;
  const r = 108;
  const current = BEFORE.map((b, i) => b + ((AFTER[i] ?? b) - b) * t);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="예시 데이터: 포핸드, 백핸드, 서브, 발리, 풋워크, 랠리 항목의 이전 레슨 대비 현재 레슨 코칭 기록 변화"
      className="h-auto w-full max-w-[340px]"
    >
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <polygon key={k} points={points(AXES.map(() => k), r, c)} fill="none" stroke="var(--border)" strokeWidth="1" />
      ))}
      {AXES.map((label, i) => {
        const a = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
        return (
          <g key={label}>
            <line x1={c} y1={c} x2={c + Math.cos(a) * r} y2={c + Math.sin(a) * r} stroke="var(--border)" />
            <text
              x={c + Math.cos(a) * (r + 22)}
              y={c + Math.sin(a) * (r + 22)}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-muted-foreground text-[12px] font-semibold"
            >
              {label}
            </text>
          </g>
        );
      })}
      <polygon points={points(BEFORE, r, c)} fill="none" stroke="var(--muted-foreground)" strokeWidth="1.5" strokeDasharray="4 4" />
      <polygon points={points(current, r, c)} fill="color-mix(in oklab, var(--clay) 16%, transparent)" stroke="var(--clay)" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}
