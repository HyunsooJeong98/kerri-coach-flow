import { SCREENS, type ScreenKey } from "./screens";

/** 실제 앱 화면을 담는 스마트폰 프레임. 화면이 없으면 교체 위치를 표시한다. */
export function Phone({
  screen,
  className = "",
  priority = false,
}: {
  screen: ScreenKey;
  className?: string;
  priority?: boolean;
}) {
  const s = SCREENS[screen];
  return (
    <div
      className={`relative aspect-[9/19.5] overflow-hidden rounded-[2.1rem] border-[6px] border-[var(--ink)] bg-[var(--ink)] shadow-[var(--shadow-device)] ${className}`}
    >
      {s.src ? (
        <img
          src={s.src}
          alt={`KERRI ${s.label}`}
          width={390}
          height={845}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="h-full w-full rounded-[1.6rem] bg-background object-cover object-top"
        />
      ) : (
        <div
          data-placeholder="member-screen"
          className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-[1.6rem] border-2 border-dashed border-primary/40 bg-[var(--cream)] p-4 text-center"
        >
          <span className="text-[0.65rem] font-bold tracking-[0.14em] text-primary uppercase">
            이미지 교체 예정
          </span>
          <span className="break-keep text-[0.8rem] font-semibold text-foreground/70">{s.label}</span>
        </div>
      )}
    </div>
  );
}
