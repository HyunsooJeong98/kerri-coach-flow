import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Check, RefreshCw } from "lucide-react";
import appHome from "@/assets/app-home.png.asset.json";
import appPayment from "@/assets/app-payment-ledger.png.asset.json";
import appNotifyAlerts from "@/assets/app-notify-alerts.png.asset.json";
import appReportPlan from "@/assets/app-report-plan.png.asset.json";
import appReportSummary from "@/assets/app-report-summary.png.asset.json";
import memberAppIcon from "@/assets/member-app-icon.png.asset.json";
import scheduleDaily from "@/assets/schedule-daily.png.asset.json";
import scheduleMonthly from "@/assets/schedule-monthly.png.asset.json";
import scheduleWeekly from "@/assets/schedule-weekly.png.asset.json";
import { Container, Reveal, Section, SectionHead, scrollTo } from "@/components/landing/shared";

function ProductImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      width={884}
      height={1920}
      className={`block h-auto w-full rounded-[1.15rem] border border-foreground/10 bg-card ${className}`}
    />
  );
}

function CourtLines({ dark = false }: { dark?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 700"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${dark ? "text-primary-foreground/25" : "text-ink/15"}`}
    >
      <path d="M60 0v700M540 0v700M0 180h600M0 520h600M300 180v340" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="300" cy="350" r="108" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 42]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 18]);
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" ref={ref} className="signature-hero relative overflow-hidden">
      <Container className="relative py-7 sm:py-10 lg:py-8">
        <motion.div {...enter(0.02)} className="flex items-center justify-between border-b border-ink/15 pb-4 text-[0.65rem] font-bold tracking-[0.16em] text-foreground/55 sm:text-xs">
          <span>KERRI / COACHING SYSTEM</span>
          <span className="hidden sm:inline">FOR TENNIS COACHES</span>
          <span className="text-primary">01 — START</span>
        </motion.div>

        <div className="grid items-center gap-9 pb-8 pt-8 sm:pt-12 lg:min-h-[calc(100svh-8.5rem)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:pb-12 lg:pt-8">
          <motion.div style={{ y: copyY }} className="relative z-10 lg:pb-8">
            <motion.div {...enter(0.08)} className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 bg-primary" aria-hidden="true" />
              <p className="text-xs font-bold tracking-[0.12em] text-primary sm:text-sm">AI 레슨 기록 · 회원 관리</p>
            </motion.div>
            <motion.h1 {...enter(0.15)} className="signature-display mt-6 break-keep">
              <span className="block">회원이 알아보는</span>
              <span className="relative mt-1 block w-fit text-primary">
                좋은 강사의 차이
                <svg aria-hidden="true" viewBox="0 0 520 24" className="absolute -bottom-3 left-0 h-5 w-full text-primary/65" preserveAspectRatio="none">
                  <path d="M4 15C120 4 324 3 514 11M38 20c142-8 280-7 402-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h1>
            <motion.p {...enter(0.25)} className="lead mt-7 max-w-[32ch] break-keep lg:mt-9">
              가르치는 순간부터 회원의 성장까지.
              <br />
              코칭의 모든 순간을 케리와 함께하세요.
            </motion.p>
            <motion.div {...enter(0.34)} className="mt-7 flex flex-row gap-2 sm:mt-8 sm:gap-3">
              <Link to="/download" className="btn-base btn-primary flex-1 whitespace-nowrap !px-3 text-[0.82rem] min-[380px]:!px-5 min-[380px]:text-sm sm:flex-none sm:!px-8 sm:text-base">
                코치앱 설치하기 <ArrowRight size={17} />
              </Link>
              <button type="button" onClick={() => scrollTo("features")} className="btn-base btn-ghost flex-1 whitespace-nowrap !px-3 text-[0.82rem] min-[380px]:!px-5 min-[380px]:text-sm sm:flex-none sm:!px-8 sm:text-base">
                기능 살펴보기 <ArrowDown size={17} />
              </button>
            </motion.div>
            <motion.div {...enter(0.42)} className="mt-5 flex items-center gap-3 text-sm text-muted-foreground lg:mt-6">
              <span className="h-px w-7 bg-primary" aria-hidden="true" />
              14일 무료 체험 · 언제든 해지 가능
            </motion.div>
          </motion.div>

          <motion.div style={{ y: visualY }} className="relative mx-auto w-full max-w-[620px] lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, y: 34, rotate: 1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="signature-stage relative h-[370px] overflow-hidden bg-primary sm:h-[510px] lg:h-[590px]"
              aria-label="KERRI 코치앱의 레슨 기록, 회원 관리, 일정 관리 실제 화면"
            >
              <CourtLines dark />
              <div className="absolute left-5 top-5 z-30 text-[0.6rem] font-bold tracking-[0.18em] text-primary-foreground/75 sm:left-7 sm:top-7 sm:text-xs">
                REAL KERRI COACH APP
              </div>
              <div className="absolute bottom-5 right-5 z-30 text-right text-[0.6rem] font-bold leading-relaxed tracking-[0.14em] text-primary-foreground/70 sm:bottom-7 sm:right-7 sm:text-xs">
                LESSON<br />TO GROWTH
              </div>
              <motion.div {...enter(0.3)} className="absolute left-[25%] top-[13%] z-20 w-[50%] max-w-[285px] -rotate-2 sm:left-[27%] sm:top-[11%]">
                <ProductImage
                  src={appReportSummary.url}
                  alt="KERRI AI 레슨 기록. 오늘 레슨 요약과 이전 레슨 대비 변화를 보여줍니다."
                  priority
                  className="shadow-[var(--shadow-device)]"
                />
              </motion.div>
              <motion.div {...enter(0.43)} className="absolute -left-[3%] bottom-[8%] z-10 w-[36%] max-w-[205px] -rotate-6 sm:left-[2%]">
                <ProductImage
                  src={appHome.url}
                  alt="KERRI 코치앱 홈. 전체 회원 수와 오늘 레슨, 회원별 남은 횟수를 보여줍니다."
                  priority
                  className="shadow-[var(--shadow-lift)]"
                />
              </motion.div>
              <motion.div {...enter(0.53)} className="absolute -right-[2%] bottom-[12%] z-30 w-[35%] max-w-[205px] rotate-6 sm:right-[2%]">
                <ProductImage
                  src={scheduleWeekly.url}
                  alt="KERRI 코치앱 주간 일정. 시간대별 레슨을 한눈에 보여줍니다."
                  priority
                  className="shadow-[var(--shadow-lift)]"
                />
              </motion.div>
            </motion.div>
            <motion.p {...enter(0.6)} className="mt-3 flex justify-between text-[0.65rem] font-semibold tracking-[0.08em] text-muted-foreground">
              <span>레슨 기록</span><span>회원 관리</span><span>일정 관리</span>
            </motion.p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

const STORY_STEPS = [
  {
    label: "레슨 준비",
    title: "오늘의 레슨을 한눈에",
    body: "일정과 회원 정보를 확인하며 레슨을 준비합니다.",
    src: scheduleWeekly.url,
    alt: "KERRI 코치앱 주간 일정 화면",
  },
  {
    label: "레슨 진행",
    title: "코칭에 집중하는 시간",
    body: "하루 일정을 따라가며 회원에게 필요한 코칭에 집중합니다.",
    src: scheduleDaily.url,
    alt: "KERRI 코치앱 일간 일정 화면",
  },
  {
    label: "AI 기록 생성",
    title: "레슨의 핵심을 기록으로",
    body: "오늘 배운 내용과 교정 포인트, 다음 목표를 정리합니다.",
    src: appReportSummary.url,
    alt: "KERRI AI 레슨 기록 상단 화면",
  },
  {
    label: "회원 전달",
    title: "레슨이 끝나도 이어지는 코칭",
    body: "코치가 확인한 기록을 회원앱에서 다시 살펴볼 수 있습니다.",
    src: null,
    alt: "",
  },
  {
    label: "운영 관리",
    title: "다음 레슨까지 한곳에서",
    body: "회원과 일정, 남은 횟수와 결제 현황을 한곳에서 관리합니다.",
    src: appHome.url,
    alt: "KERRI 코치앱 회원 및 운영 관리 화면",
  },
] as const;

function MemberDeliveryVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`grid w-full items-center gap-4 ${compact ? "grid-cols-[72px_auto_1fr]" : "grid-cols-[1fr_auto_1fr]"}`}>
      <ProductImage src={appReportPlan.url} alt="코치가 작성한 KERRI 레슨 기록" />
      <ArrowRight className="text-primary" size={compact ? 20 : 26} strokeWidth={1.5} />
      <div className="flex flex-col items-center text-center">
        <img
          src={memberAppIcon.url}
          alt="케리 회원앱 아이콘"
          width={88}
          height={88}
          loading="lazy"
          className={`${compact ? "h-14 w-14" : "h-20 w-20"} rounded-[1.25rem]`}
        />
        {!compact && <p className="mt-4 font-semibold">케리 회원앱</p>}
      </div>
    </div>
  );
}

export function CoachDay() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }

    let cancelled = false;
    let context: { revert: () => void } | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, triggerModule]) => {
      if (cancelled) return;
      const { gsap } = gsapModule;
      const { ScrollTrigger } = triggerModule;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        ScrollTrigger.create({
          trigger: section,
          start: "top top+=64",
          end: "bottom bottom",
          onUpdate: (self) => {
            const next = Math.min(STORY_STEPS.length - 1, Math.floor(self.progress * STORY_STEPS.length));
            setActive(next);
          },
        });
      }, section);
    });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  const current = STORY_STEPS[active] ?? STORY_STEPS[0];

  return (
    <section id="features" ref={sectionRef} className="relative bg-ink text-primary-foreground lg:h-[430vh]">
      <div className="hidden lg:sticky lg:top-16 lg:block lg:h-[calc(100svh-4rem)] lg:min-h-[640px]">
        <Container className="grid h-full grid-cols-[0.78fr_1.22fr] items-center gap-20 py-10">
          <div>
            <p className="eyebrow">A Coach's Day</p>
            <h2 className="display-2 mt-4 break-keep">코치의 하루가<br />하나의 기록으로</h2>
            <p className="lead mt-5 max-w-[32ch] break-keep !text-primary-foreground/60">레슨 준비부터 회원의 성장까지,<br />흩어진 순간을 하나로 연결합니다.</p>
            <ol className="mt-9 border-t border-primary-foreground/15">
              {STORY_STEPS.map((step, index) => (
                <li key={step.label} className="border-b border-primary-foreground/15">
                  <div className={`flex min-h-12 items-center gap-4 py-3 transition-colors duration-300 ${index === active ? "text-primary-foreground" : "text-primary-foreground/35"}`}>
                    <span className={`text-xs font-bold ${index === active ? "text-primary" : ""}`}>0{index + 1}</span>
                    <span className="font-semibold">{step.label}</span>
                    {index === active && <motion.span layoutId="story-active" className="ml-auto h-1.5 w-8 bg-primary" />}
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 h-px overflow-hidden bg-primary-foreground/15">
              <div className="h-full origin-left bg-primary transition-transform duration-500" style={{ transform: `scaleX(${(active + 1) / STORY_STEPS.length})` }} />
            </div>
          </div>

          <div className="story-stage relative flex h-[min(68vh,650px)] min-h-[510px] items-center justify-center overflow-hidden bg-cream px-10 text-foreground">
            <CourtLines />
            <div className="absolute left-8 top-7 z-10 text-xs font-bold tracking-[0.14em] text-primary">0{active + 1} / 05</div>
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 right-3 text-[12rem] font-extrabold leading-none tracking-[-0.08em] text-ink/5">0{active + 1}</span>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex w-full flex-col items-center"
              >
                <div className="mb-6 text-center">
                  <h3 className="text-2xl font-bold tracking-tight">{current.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{current.body}</p>
                </div>
                {current.src ? (
                  <div className="w-[min(28vh,245px)] min-w-[190px] -rotate-2">
                    <ProductImage src={current.src} alt={current.alt} className="shadow-[var(--shadow-device)]" />
                  </div>
                ) : (
                  <div className="w-full max-w-md border-y border-ink/15 px-7 py-9">
                    <MemberDeliveryVisual />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Container>
      </div>

      <Container className="py-16 sm:py-20 lg:hidden">
        <div className="border-b border-primary-foreground/20 pb-9">
          <p className="eyebrow">A Coach's Day</p>
          <h2 className="display-2 mt-4 break-keep">코치의 하루가<br />하나의 기록으로</h2>
          <p className="mt-5 break-keep leading-[1.75] text-primary-foreground/60">레슨 준비부터 회원의 성장까지<br />흩어진 순간을 하나로 연결합니다.</p>
        </div>
        <ol>
          {STORY_STEPS.map((step, index) => (
            <li key={step.label} className="border-b border-primary-foreground/15 py-8">
              <Reveal>
                <div className="grid grid-cols-[3rem_1fr] gap-4 min-[430px]:grid-cols-[4rem_1fr] min-[430px]:gap-6">
                  <p className="pt-1 text-2xl font-extrabold tracking-[-0.06em] text-primary">0{index + 1}</p>
                  <div>
                    <p className="text-[0.65rem] font-bold tracking-[0.16em] text-primary-foreground/45">{step.label}</p>
                    <h3 className="mt-2 break-keep text-xl font-bold leading-snug">{step.title}</h3>
                    <p className="mt-2 break-keep text-sm leading-[1.7] text-primary-foreground/60">{step.body}</p>
                    <div className="relative mt-5 h-48 overflow-hidden bg-primary/15">
                      {step.src ? (
                        <div className="mx-auto w-28 translate-y-3 -rotate-2">
                          <ProductImage src={step.src} alt={step.alt} />
                        </div>
                      ) : (
                        <div className="flex h-full items-center justify-center gap-5 px-5">
                          <img src={memberAppIcon.url} alt="케리 회원앱 아이콘" width={72} height={72} loading="lazy" className="h-16 w-16 rounded-2xl" />
                          <p className="text-sm font-semibold text-primary-foreground/75">코치의 기록이<br />회원에게 이어집니다</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

const REPORT_ITEMS = [
  { title: "레슨 요약", body: "오늘 배운 내용을 한눈에" },
  { title: "잘한 점", body: "잘한 움직임을 구체적으로" },
  { title: "교정 포인트", body: "다듬을 동작을 명확하게" },
  { title: "개인 맞춤 연습", body: "혼자서도 다음 연습을 이어가도록" },
  { title: "다음 레슨 목표", body: "다음 레슨의 방향까지" },
] as const;
const WAVE_HEIGHTS = [18, 30, 42, 24, 52, 34, 62, 40, 26, 48, 68, 38, 56, 28, 46, 64, 36, 50, 24, 58, 40, 30, 48, 20] as const;

function AiProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setVisibleCount(REPORT_ITEMS.length);
      return;
    }
    if (!inView || visibleCount >= REPORT_ITEMS.length) return;
    const timer = window.setTimeout(() => setVisibleCount((count) => count + 1), visibleCount === 0 ? 250 : 520);
    return () => window.clearTimeout(timer);
  }, [inView, reduceMotion, visibleCount]);

  return (
    <div ref={ref} className="flex h-full flex-col bg-ink p-6 text-primary-foreground sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold tracking-[0.12em] text-primary">AI 기록 생성 과정 · 예시</p>
        <span className="text-xs text-primary-foreground/45">음성 또는 직접 입력</span>
      </div>
      <div className="mt-8 flex h-20 items-center justify-center gap-1.5 border-y border-primary-foreground/15" aria-hidden="true">
        {WAVE_HEIGHTS.map((height, index) => (
          <span
            key={`${height}-${index}`}
            className={`voice-bar w-1 rounded-full ${visibleCount >= REPORT_ITEMS.length ? "bg-primary/35" : "bg-primary"}`}
            style={{ height, animationDelay: `${index * 45}ms`, animationPlayState: visibleCount >= REPORT_ITEMS.length ? "paused" : "running" }}
          />
        ))}
      </div>
      <ol className="mt-5 flex-1 space-y-1">
        {REPORT_ITEMS.map((item, index) => {
          const visible = index < visibleCount;
          return (
            <motion.li
              key={item.title}
              initial={false}
              animate={{ opacity: visible ? 1 : 0.42, y: visible ? 0 : 6 }}
              transition={{ duration: 0.35 }}
              className="flex items-start gap-3 border-b border-primary-foreground/12 py-3 last:border-0"
            >
              <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${visible ? "bg-primary text-primary-foreground" : "border border-primary-foreground/25 text-transparent"}`}>
                <Check size={12} strokeWidth={2.5} />
              </span>
              <div>
                <p className="text-sm font-bold">{item.title}</p>
                <p className="mt-1 text-sm text-primary-foreground/50">{item.body}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>
      <motion.div
        initial={false}
        animate={{ opacity: visibleCount >= REPORT_ITEMS.length ? 1 : 0.35, y: visibleCount >= REPORT_ITEMS.length ? 0 : 8 }}
        className="mt-5 flex items-center justify-between gap-3 border border-primary/45 px-4 py-3"
      >
        <p className="text-sm font-semibold">코치가 검토한 뒤 회원에게 전달</p>
        <img src={memberAppIcon.url} alt="케리 회원앱" width={40} height={40} className="h-10 w-10 rounded-xl" />
      </motion.div>
    </div>
  );
}

export function AiRecord() {
  return (
    <Section id="ai-record" tone="cream" className="overflow-hidden py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid gap-8 border-t border-ink/15 pt-7 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="eyebrow">AI Lesson Report</p>
          <SectionHead
            title={<>코치의 말이<br />회원의 성장 기록이 됩니다</>}
            body="레슨 내용을 정리하고 코치가 검토하면, 회원은 자신의 기록과 다음 목표를 다시 확인할 수 있습니다."
          />
        </div>
        <div className="mt-12 grid items-stretch gap-8 lg:mt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal><AiProcess /></Reveal>
          <Reveal delay={80} className="relative min-h-[510px] overflow-hidden bg-primary/10 px-6 pb-10 pt-8 sm:min-h-[590px] sm:px-10">
            <CourtLines />
            <p className="relative z-10 text-xs font-bold tracking-[0.14em] text-primary">ACTUAL LESSON REPORT</p>
            <div className="relative z-10 mx-auto mt-7 h-[410px] max-w-[430px] sm:h-[480px]">
              <div className="absolute left-0 top-0 w-[62%] -rotate-3">
                <ProductImage
                  src={appReportSummary.url}
                  alt="KERRI 실제 AI 레슨 기록 상단. 오늘 레슨 요약, 이전 레슨 대비 변화, 오늘 잘한 점이 있습니다."
                  className="shadow-[var(--shadow-lift)]"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[58%] rotate-3">
                <ProductImage
                  src={appReportPlan.url}
                  alt="KERRI 실제 AI 레슨 기록 하단. 교정 포인트, 개인 맞춤 연습과 다음 레슨 목표가 있습니다."
                  className="shadow-[var(--shadow-device)]"
                />
              </div>
            </div>
            <p className="absolute bottom-5 left-6 z-20 text-xs font-semibold leading-relaxed text-muted-foreground sm:left-10">실제 코치앱 화면 · 좌우로 이어지는 하나의 기록</p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

const SCHEDULES = [
  { label: "일간", src: scheduleDaily.url, alt: "KERRI 코치앱 일간 스케줄" },
  { label: "주간", src: scheduleWeekly.url, alt: "KERRI 코치앱 주간 스케줄" },
  { label: "월간", src: scheduleMonthly.url, alt: "KERRI 코치앱 월간 스케줄" },
] as const;

function OperationCard({
  title,
  description,
  number,
  children,
  className = "",
}: {
  title: string;
  description: string;
  number: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={`group relative h-full overflow-hidden border-t border-ink/15 px-1 py-8 sm:px-7 sm:py-9 ${className}`}>
      <div className="flex items-start gap-5">
        <p className="pt-1 text-xs font-bold tracking-[0.12em] text-primary">{number}</p>
        <div>
          <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h3>
          <p className="mt-2 max-w-[32ch] break-keep text-[0.95rem] leading-[1.7] text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </article>
  );
}

export function Operations() {
  const [schedule, setSchedule] = useState<(typeof SCHEDULES)[number]>(SCHEDULES[1]);
  const [renewalOpen, setRenewalOpen] = useState(false);

  return (
    <Section id="operations" className="py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead
            eyebrow="Simple Operation"
            title={<>레슨 밖의 운영도<br />가볍고 명확하게</>}
            body="회원과 일정, 출석과 결제까지. 코치가 매일 확인하는 정보를 한곳에 모았습니다."
          />
          <p className="hidden shrink-0 pb-1 text-xs font-bold tracking-[0.15em] text-muted-foreground lg:block">05 ESSENTIAL TOOLS</p>
        </div>
        <div className="mt-10 border-b border-ink/15 lg:mt-14 lg:grid lg:grid-cols-12">
          <Reveal className="lg:col-span-7 lg:row-span-2 lg:border-r lg:border-ink/15">
            <OperationCard number="01" title="스케줄 관리" description="일간·주간·월간으로 레슨 일정을 확인하세요." className="lg:border-t-0 lg:pl-0">
              <div className="ml-10 mt-6 flex gap-2 sm:ml-12" role="group" aria-label="스케줄 화면 선택">
                {SCHEDULES.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={schedule.label === item.label}
                    onClick={() => setSchedule(item)}
                    className={`min-h-10 border px-4 text-sm font-semibold transition-colors ${schedule.label === item.label ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground hover:text-foreground"}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="relative mx-auto mt-7 h-[390px] max-w-[390px] overflow-hidden bg-cream sm:h-[500px]">
                <CourtLines />
                <AnimatePresence mode="wait">
                  <motion.div key={schedule.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="relative mx-auto mt-7 w-[56%] max-w-[225px] -rotate-2">
                    <ProductImage src={schedule.src} alt={schedule.alt} className="shadow-[var(--shadow-lift)]" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </OperationCard>
          </Reveal>

          <Reveal delay={50} className="lg:col-span-5">
            <OperationCard number="02" title="회원·레슨권 관리" description="회원별 레슨 정보와 레슨권을 함께 관리합니다." className="lg:border-t-0">
              <div className="ml-10 mt-6 h-48 overflow-hidden bg-secondary sm:ml-12 sm:h-56">
                <div className="ml-auto w-28 translate-y-4 rotate-3 sm:w-32"><ProductImage src={appHome.url} alt="KERRI 회원 및 레슨권 관리 화면" className="transition-transform duration-500 group-hover:-translate-y-1" /></div>
              </div>
            </OperationCard>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <OperationCard number="03" title="출석·잔여 횟수" description="출석과 남은 횟수를 확인하고 필요한 알림을 받습니다.">
              <div className="ml-10 mt-6 h-48 overflow-hidden bg-secondary sm:ml-12 sm:h-56">
                <div className="ml-auto w-32 translate-y-3 -rotate-2 sm:w-36"><ProductImage src={appNotifyAlerts.url} alt="KERRI 레슨 일정과 남은 횟수 알림 화면" className="transition-transform duration-500 group-hover:-translate-y-1" /></div>
              </div>
            </OperationCard>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:border-r lg:border-ink/15">
            <OperationCard number="04" title="결제·미납 관리" description="월간 매출과 회원별 납부 내역, 미납 현황을 확인합니다." className="lg:pl-0">
              <div className="ml-10 mt-6 h-56 overflow-hidden bg-cream sm:ml-12">
                <div className="ml-auto w-32 translate-y-4 rotate-2 sm:w-36"><ProductImage src={appPayment.url} alt="KERRI 결제 및 미납 관리 화면" className="transition-transform duration-500 group-hover:-translate-y-1" /></div>
              </div>
            </OperationCard>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-6">
            <OperationCard number="05" title="재등록 관리" description="기존 회원의 다음 레슨도 같은 흐름에서 이어갑니다." className="flex flex-col">
              <div className="ml-10 mt-auto sm:ml-12">
                <p aria-hidden="true" className="py-8 text-[clamp(3.5rem,8vw,7rem)] font-extrabold leading-none tracking-[-0.08em] text-primary/15">AGAIN.</p>
                <button type="button" aria-expanded={renewalOpen} onClick={() => setRenewalOpen((open) => !open)} className="flex min-h-12 w-full items-center justify-between gap-3 border-t border-ink/15 pt-5 text-left text-sm font-semibold text-primary">
                  재등록 관리 살펴보기
                  <RefreshCw size={18} className={`transition-transform duration-300 ${renewalOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {renewalOpen && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden text-sm leading-relaxed text-muted-foreground">
                      <span className="block pt-4">회원 관리에서 재등록까지 이어서 확인할 수 있습니다.</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </OperationCard>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

export function Connection() {
  return (
    <section id="connection" className="relative overflow-hidden bg-ink py-20 text-primary-foreground sm:py-24 lg:py-28">
      <CourtLines dark />
      <Container className="relative">
        <Reveal>
          <div className="flex items-center justify-between border-b border-primary-foreground/20 pb-5">
            <p className="eyebrow">Coach to Member</p>
            <p className="text-[0.65rem] font-bold tracking-[0.16em] text-primary-foreground/45">ONE CONTINUOUS RECORD</p>
          </div>
          <h2 className="display-2 mt-8 max-w-[20ch] break-keep">기록이 전달되고<br />코칭이 이어집니다</h2>
          <p className="mt-5 max-w-[42ch] break-keep leading-[1.75] text-primary-foreground/60">
            코치가 남긴 레슨 기록과 일정, 메시지가 회원앱으로 연결됩니다. 레슨이 끝난 뒤에도 코치와 회원의 관계는 계속됩니다.
          </p>
        </Reveal>
        <Reveal className="mx-auto mt-12 grid max-w-4xl items-center gap-6 sm:grid-cols-[1fr_auto_1fr] lg:mt-16">
          <div className="mx-auto w-[min(58vw,220px)] -rotate-3 sm:w-full sm:max-w-[220px]">
            <ProductImage src={appReportPlan.url} alt="코치앱의 레슨 기록. 교정 포인트와 개인 맞춤 연습, 다음 목표가 있습니다." className="shadow-[var(--shadow-device)]" />
          </div>
          <div className="relative flex h-16 items-center justify-center text-primary sm:h-full sm:w-24">
            <span className="absolute h-px w-20 bg-primary/40 sm:w-24" aria-hidden="true" />
            <ArrowRight className="relative rotate-90 bg-ink sm:rotate-0" size={28} strokeWidth={1.4} />
            <span className="home-connection-dot absolute h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          </div>
          <div className="mx-auto flex w-full max-w-[260px] flex-col items-center border-y border-primary-foreground/20 px-7 py-9 text-center">
            <img src={memberAppIcon.url} alt="케리 회원앱 아이콘" width={80} height={80} loading="lazy" className="h-20 w-20 rounded-[1.25rem]" />
            <h3 className="mt-5 text-xl font-bold">케리 회원앱</h3>
            <p className="mt-2 break-keep text-sm leading-[1.75] text-primary-foreground/60">내 레슨 기록과 성장을<br />언제든 다시 확인해요</p>
          </div>
        </Reveal>
        <div className="mt-9 text-center sm:text-right">
          <Link to="/member" className="inline-flex min-h-12 items-center gap-2 font-semibold text-primary-foreground underline decoration-primary/60 underline-offset-8 transition-colors hover:decoration-primary-foreground">
            회원앱 기능 자세히 보기 <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
