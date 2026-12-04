import { Link } from "@tanstack/react-router";
import kerriLogo from "@/assets/kerri-logo.jpg.asset.json";

/**
 * KERRI 브랜드 락업 (심볼 + 워드마크)
 * - 심볼: 테라코타 타일 + 은은한 광택, hover 시 떠오르며 빛이 한 번 흐름
 * - 워드마크: 잉크→클레이 그라데이션, hover 시 자간이 살짝 열림
 */
export function BrandLockup({
  className = "",
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      to="/"
      onClick={onNavigate}
      aria-label="KERRI 홈으로"
      className={`group/brand flex min-w-0 items-center gap-2.5 ${className}`}
    >
      <span className="relative shrink-0">
        <span
          aria-hidden
          className="brand-halo opacity-0 transition-opacity duration-500 group-hover/brand:opacity-100"
        />
        <span className="brand-mark h-9 w-9 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/brand:-translate-y-[2px]">
          <img
            src={kerriLogo.url}
            alt=""
            className="h-full w-full scale-[1.07] object-cover"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-full w-full -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent transition-transform duration-[900ms] ease-out group-hover/brand:translate-x-[220%]"
          />
        </span>
      </span>

      <span className="flex min-w-0 flex-col gap-[3px] leading-none">
        <span className="brand-wordmark text-[1.24rem] font-extrabold leading-none tracking-[-0.055em] transition-[letter-spacing] duration-500 ease-out group-hover/brand:tracking-[-0.03em]">
          KERRI
        </span>
        <span className="brand-caption truncate">스마트 코칭 플랫폼</span>
      </span>
    </Link>
  );
}
