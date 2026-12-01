import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, MessageCircle, UserRound, CalendarClock, RefreshCw, Star } from "lucide-react";
import { Container, Footer, Nav, Reveal, Section, SectionHead } from "@/components/landing/shared";
import { StoreBadges, MEMBER_APP_URL, MEMBER_PLAY_URL } from "@/components/landing/download";
import { Phone } from "@/components/landing/member/Phone";
import { RadarChart } from "@/components/landing/member/RadarChart";
import { ShareCoachButton } from "@/components/landing/member/ShareCoachButton";
import type { ScreenKey } from "@/components/landing/member/screens";

const TITLE = "케리 회원앱 | 나만의 레슨 기록과 성장 관리 KERRI";
const DESC =
  "코치와 함께하는 개인 맞춤 레슨 기록부터 성장 관리, 레슨 일정, 남은 횟수까지 케리 회원앱에서 확인하세요.";

export const Route = createFileRoute("/member")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "https://kerri.co.kr/member" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://kerri.co.kr/member" }],
  }),
  component: MemberPage,
});

const btnPrimary =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 text-[0.95rem] font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--clay-dark)] hover:shadow-[var(--shadow-lift)]";
const btnGhost =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-card px-7 text-[0.95rem] font-semibold text-foreground transition-colors duration-300 hover:border-primary hover:text-primary";

function MemberPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <ReportSection />
        <ProgressSection />
        <MyLesson />
        <Connection />
        <Connected />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

function Eyebrow({ children }: { children: string }) {
  return <p className="text-[0.75rem] font-bold tracking-[0.18em] text-primary uppercase">{children}</p>;
}

/* 01 Hero */
function Hero() {
  return (
    <section className="pt-14 pb-16 sm:pt-20 lg:pt-28 lg:pb-24">
      <Container className="max-w-[1240px]">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <Reveal><Eyebrow>KERRI MEMBER</Eyebrow></Reveal>
            <Reveal delay={60}>
              <h1 className="mt-5 break-keep text-[clamp(2rem,1.4rem+3vw,3.6rem)] font-extrabold leading-[1.22] tracking-tight">
                나를 위한 레슨
                <br />
                <span className="text-primary">나의 성장이 되는 기록</span>
              </h1>
            </Reveal>
            <Reveal delay={110}>
              <p className="mx-auto mt-6 max-w-[34ch] break-keep text-[clamp(1rem,0.95rem+0.3vw,1.15rem)] leading-[1.8] text-muted-foreground lg:mx-0">
                오늘 배운 내용부터 나에게 필요한 연습까지
                <br className="hidden sm:block" /> 코치와 함께 만들어가는 나만의 레슨 기록
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
                <a href="#download" className={btnPrimary}>회원앱 다운로드</a>
                <a href="#report" className={btnGhost}>기능 살펴보기</a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="relative mx-auto flex w-full max-w-[520px] items-end justify-center">
              <Phone screen="memberReportTop" className="relative z-0 -mr-[12%] mb-6 w-[30%] opacity-90 sm:w-[32%]" />
              <Phone screen="memberHome" priority className="relative z-10 w-[46%] sm:w-[40%]" />
              <Phone screen="memberProgress" className="relative z-0 -ml-[12%] mb-6 w-[30%] opacity-90 sm:w-[32%]" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* 02 Problem */
function Problem() {
  const before = [
    "시간이 지나면 잊어버리는 레슨 내용",
    "혼자 연습할 때 느끼는 막막함",
    "실력이 늘고 있는지 알기 어려움",
    "매번 확인해야 하는 일정과 남은 횟수",
  ];
  const after = [
    "언제든 다시 확인하는 레슨 기록",
    "나에게 맞는 개인 연습 플랜",
    "기록으로 확인하는 나의 변화",
    "한눈에 확인하는 레슨 현황",
  ];
  return (
    <Section tone="cream">
      <Container>
        <SectionHead
          center
          title={<>열심히 배운 레슨<br />얼마나 기억하고 있나요?</>}
          body="레슨을 받는 순간뿐만 아니라 레슨이 끝난 이후의 시간도 중요하니까요"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[1.5rem] border border-border bg-card p-7 sm:p-9">
              <h3 className="text-[1.05rem] font-bold text-muted-foreground">지금까지의 레슨</h3>
              <ul className="mt-6 space-y-4">
                {before.map((t) => (
                  <li key={t} className="flex gap-3 break-keep text-[0.98rem] leading-[1.6] text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/50" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="h-full rounded-[1.5rem] border border-primary/30 bg-card p-7 shadow-[var(--shadow-lift)] sm:p-9">
              <h3 className="text-[1.05rem] font-bold text-primary">KERRI와 함께하는 레슨</h3>
              <ul className="mt-6 space-y-4">
                {after.map((t) => (
                  <li key={t} className="flex gap-3 break-keep text-[0.98rem] font-semibold leading-[1.6]">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* 03 Personal Lesson Report */
const TABS: { t: string; d: string; screen: ScreenKey }[] = [
  { t: "오늘의 레슨 요약", d: "오늘 배운 핵심 내용을 다시 확인해 보세요", screen: "memberReportTop" },
  { t: "오늘 잘한 점", d: "내가 잘하고 있는 부분을 발견하고 자신감을 쌓아보세요", screen: "memberReportTop" },
  { t: "개선 포인트", d: "나에게 필요한 교정 방향을 정확하게 확인해 보세요", screen: "memberReportBottom" },
  { t: "개인 맞춤 연습 플랜", d: "레슨이 없는 날에도 무엇을 연습해야 할지 알 수 있어요", screen: "memberReportBottom" },
  { t: "이전 대비 변화", d: "지난 레슨과 비교해 달라진 부분을 확인해 보세요", screen: "memberReportTop" },
  { t: "다음 레슨 목표", d: "다음 레슨에서 집중할 목표를 미리 확인해 보세요", screen: "memberReportBottom" },
];

function ReportSection() {
  const [active, setActive] = useState(0);
  const tab = TABS[active] ?? TABS[0]!;
  return (
    <Section id="report" className="lg:!py-28">
      <Container className="max-w-[1240px]">
        <SectionHead
          center
          eyebrow="PERSONAL LESSON REPORT"
          title={<>오늘의 레슨이<br />내일의 연습으로 이어지도록</>}
          body="코치가 알려준 핵심 내용과 나에게 필요한 연습 방법, 이제 기억에만 의존하지 않아도 돼요"
        />
        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
          <div role="tablist" aria-label="레슨 기록 기능" className="-mx-[clamp(1.125rem,4.5vw,2.5rem)] flex snap-x gap-2 overflow-x-auto px-[clamp(1.125rem,4.5vw,2.5rem)] pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {TABS.map((x, i) => (
              <button
                key={x.t}
                role="tab"
                type="button"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`min-h-11 shrink-0 snap-start rounded-2xl border px-4 py-3 text-left transition-all duration-300 lg:px-5 lg:py-4 ${
                  i === active
                    ? "border-primary/40 bg-card shadow-[var(--shadow-soft)]"
                    : "border-transparent bg-muted/60 hover:bg-muted"
                }`}
              >
                <span className={`flex items-center gap-2 text-[0.92rem] font-bold ${i === active ? "text-primary" : "text-foreground/75"}`}>
                  <span className="text-[0.7rem] tabular-nums opacity-70">{String(i + 1).padStart(2, "0")}</span>
                  {x.t}
                </span>
                <span className="mt-1 hidden break-keep text-[0.85rem] leading-[1.6] text-muted-foreground lg:block">{x.d}</span>
              </button>
            ))}
          </div>
          <div className="mx-auto w-[min(72vw,300px)]">
            <div key={tab.screen} className="animate-[fadeUp_0.5s_ease-out_both]">
              <Phone screen={tab.screen} />
            </div>
          </div>
          <div className="text-center lg:text-left">
            <p className="break-keep text-[1.15rem] font-bold lg:text-[1.35rem]">{tab.t}</p>
            <p className="mt-2 break-keep text-[0.98rem] leading-[1.75] text-muted-foreground">{tab.d}</p>
            <p className="mx-auto mt-6 max-w-[34ch] break-keep rounded-2xl bg-[var(--cream)] p-4 text-[0.85rem] leading-[1.7] text-foreground/70 lg:mx-0">
              AI가 정리한 레슨 내용을 <b className="text-foreground">코치가 직접 확인하고 보내드린</b> 나만의 레슨 기록이에요.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* 04 Progress */
function ProgressSection() {
  return (
    <Section tone="cream">
      <Container className="max-w-[1240px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <Reveal><Eyebrow>YOUR PROGRESS</Eyebrow></Reveal>
            <Reveal delay={60}>
              <h2 className="mt-4 break-keep text-[clamp(1.6rem,1.2rem+1.8vw,2.5rem)] font-extrabold leading-[1.3] tracking-tight">
                조금씩 달라지는 나<br />기록으로 확인하세요
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mx-auto mt-5 max-w-[36ch] break-keep text-[1rem] leading-[1.8] text-muted-foreground lg:mx-0">
                레슨마다 쌓이는 기록을 통해 나의 변화와 앞으로의 연습 방향을 확인해 보세요
              </p>
            </Reveal>
            <div className="mx-auto mt-8 w-[min(60vw,240px)] lg:mx-0">
              <Phone screen="memberProgress" />
            </div>
          </div>
          <Reveal delay={80}>
            <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[1.05rem] font-bold">기술별 성장 기록</h3>
                <span className="rounded-full bg-muted px-3 py-1 text-[0.72rem] font-semibold text-muted-foreground">예시 데이터</span>
              </div>
              <div className="mt-4 flex justify-center"><RadarChart /></div>
              <div className="mt-2 flex justify-center gap-6 text-[0.8rem] font-semibold">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <span className="w-5 border-t-2 border-dashed border-muted-foreground" /> 이전 레슨
                </span>
                <span className="flex items-center gap-2 text-primary">
                  <span className="w-5 border-t-2 border-primary" /> 현재 레슨
                </span>
              </div>
              <p className="mt-6 break-keep rounded-2xl bg-[var(--cream)] p-4 text-[0.85rem] leading-[1.7] text-foreground/75">
                <b className="text-foreground">포핸드와 풋워크가 좋아지고 있어요.</b> 이 변화는 경기력 측정 결과가 아니라, 코치의 레슨 기록을 바탕으로 정리한 흐름이에요.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* 05 My Lesson — bento */
function MyLesson() {
  const cards: { t: string; d: string; screen: ScreenKey; big?: boolean }[] = [
    { t: "다가오는 레슨을 한눈에", d: "다가오는 레슨 일정과 오늘의 레슨을 확인하세요", screen: "memberHome", big: true },
    { t: "남은 횟수도 정확하게", d: "몇 번의 레슨이 남았는지 언제든 확인하세요", screen: "memberTicket" },
    { t: "나만의 레슨 캘린더", d: "예정된 레슨과 지난 레슨을 한눈에 확인하세요", screen: "memberCalendar" },
    { t: "놓치지 않는 레슨 안내", d: "일정 변경과 레슨 기록 등 필요한 소식을 받아보세요", screen: "memberNotify" },
    { t: "간편한 보강 요청", d: "필요한 보강 레슨을 코치에게 요청해 보세요", screen: "memberMakeup" },
    { t: "투명한 레슨 내역", d: "지난 레슨과 출석 내역을 확인하세요", screen: "memberCalendar", big: true },
  ];
  return (
    <Section>
      <Container className="max-w-[1240px]">
        <SectionHead
          center
          eyebrow="MY LESSON"
          title={<>복잡한 레슨 관리 없이<br />운동에만 집중하세요</>}
          body="레슨 일정부터 남은 횟수까지 필요한 정보를 한곳에서 확인할 수 있어요"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.t} delay={(i % 3) * 60} className={c.big ? "lg:col-span-2" : ""}>
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-[var(--cream)] p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${
                  c.big ? "lg:flex-row lg:items-end lg:gap-8" : ""
                }`}
              >
                <div className={c.big ? "lg:flex-1 lg:self-center" : ""}>
                  <span className="text-[0.7rem] font-bold tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 break-keep text-[1.15rem] font-bold">{c.t}</h3>
                  <p className="mt-2 break-keep text-[0.92rem] leading-[1.7] text-muted-foreground">{c.d}</p>
                </div>
                <div className={`mx-auto mt-7 w-[56%] max-w-[200px] transition-transform duration-500 group-hover:-translate-y-2 ${c.big ? "lg:mx-0 lg:w-[38%]" : ""}`}>
                  <Phone screen={c.screen} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* 06 Connection */
function Connection() {
  const items = [
    { icon: MessageCircle, t: "코치와 1:1 메시지" },
    { icon: UserRound, t: "코치 프로필 확인" },
    { icon: CalendarClock, t: "레슨 일정 문의" },
    { icon: RefreshCw, t: "보강 요청" },
    { icon: Star, t: "익명 리뷰 작성" },
  ];
  return (
    <Section tone="cream">
      <Container className="max-w-[1240px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 flex justify-center gap-4 lg:order-1">
            <Phone screen="memberMessage" className="w-[min(42vw,230px)]" />
            <Phone screen="memberCoachProfile" className="mt-10 w-[min(42vw,230px)]" />
          </div>
          <div className="order-1 text-center lg:order-2 lg:text-left">
            <Reveal><Eyebrow>STAY CONNECTED</Eyebrow></Reveal>
            <Reveal delay={60}>
              <h2 className="mt-4 break-keep text-[clamp(1.6rem,1.2rem+1.8vw,2.5rem)] font-extrabold leading-[1.3] tracking-tight">
                레슨이 없는 날에도<br />코치와 가까이
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mx-auto mt-5 max-w-[36ch] break-keep text-[1rem] leading-[1.8] text-muted-foreground lg:mx-0">
                운동하면서 궁금했던 부분부터 레슨 일정까지, 나의 코치와 편하게 소통하세요. 레슨과 레슨 사이에도 관계는 이어집니다.
              </p>
            </Reveal>
            <ul className="mx-auto mt-8 flex max-w-md flex-wrap justify-center gap-2 lg:mx-0 lg:justify-start">
              {items.map((x) => (
                <li key={x.t} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[0.88rem] font-semibold">
                  <x.icon size={16} className="text-primary" strokeWidth={1.8} />
                  {x.t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* 07 Connected Experience */
function Connected() {
  const steps = [
    "코치가 레슨을 진행합니다",
    "AI가 레슨 내용을 정리합니다",
    "코치가 내용을 확인하고 회원에게 전달합니다",
    "회원이 레슨 기록과 맞춤 연습 방법을 확인합니다",
    "쌓인 기록이 다음 레슨으로 이어집니다",
  ];
  return (
    <Section className="lg:!py-28">
      <Container className="max-w-[1240px]">
        <SectionHead
          center
          eyebrow="ONE CONNECTED EXPERIENCE"
          title={<>코치의 세심한 관리가<br />회원의 특별한 경험으로</>}
          body="코치가 남긴 레슨 기록이 회원에게 전달되고, 오늘의 배움이 다음 레슨으로 이어집니다"
        />
        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-4 md:flex-row md:justify-center md:gap-0">
            <figure className="w-[min(58vw,230px)] text-center">
              <Phone screen="coachReport" />
              <figcaption className="mt-3 text-[0.8rem] font-bold text-muted-foreground">KERRI 코치앱</figcaption>
            </figure>
            <div aria-hidden className="relative h-16 w-px bg-border md:h-px md:w-40 lg:w-56">
              <span className="record-travel-y absolute -left-[3.25rem] -translate-y-1/2 rounded-full bg-primary px-3 py-1.5 text-[0.72rem] font-bold whitespace-nowrap text-primary-foreground opacity-0 shadow-[var(--shadow-soft)] md:hidden">
                레슨 기록 전달
              </span>
              <span className="record-travel absolute top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary px-3 py-1.5 text-[0.72rem] font-bold whitespace-nowrap text-primary-foreground opacity-0 shadow-[var(--shadow-soft)] md:block">
                레슨 기록 전달
              </span>
            </div>
            <figure className="w-[min(58vw,230px)] text-center">
              <Phone screen="memberReportTop" />
              <figcaption className="mt-3 text-[0.8rem] font-bold text-muted-foreground">KERRI 회원앱</figcaption>
            </figure>
          </div>
        </Reveal>
        <ol className="mx-auto mt-14 grid max-w-5xl gap-3 md:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal as="li" key={s} delay={i * 30}>
              <div className="h-full rounded-2xl border border-border bg-card p-5 transition-shadow duration-300 hover:shadow-[var(--shadow-soft)]">
                <span className="text-[0.7rem] font-bold tracking-[0.12em] text-primary">STEP {String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 break-keep text-[0.92rem] font-semibold leading-[1.55]">{s}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <p className="mt-10 text-center text-[0.95rem] text-muted-foreground">
          스포츠 강사라면?{" "}
          <Link to="/" className="inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline">
            KERRI 코치앱 살펴보기 →
          </Link>
        </p>
      </Container>
    </Section>
  );
}

/* 08 Final CTA */
function FinalCta() {
  return (
    <Section id="download" tone="cream" className="lg:!py-28">
      <Container>
        <Reveal>
          <div className="text-center">
            <h2 className="break-keep text-[clamp(1.7rem,1.2rem+2vw,2.75rem)] font-extrabold leading-[1.3] tracking-tight">
              코치님<br /><span className="text-primary">제 레슨도 케리로 관리해 주세요</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[36ch] break-keep text-[1rem] leading-[1.8] text-muted-foreground">
              나를 위한 레슨 기록부터 성장 관리까지 코치와 함께 케리를 시작해 보세요
            </p>
            <div className="mt-8 flex justify-center">
              <StoreBadges appStoreUrl={MEMBER_APP_URL} playStoreUrl={MEMBER_PLAY_URL} />
            </div>
          </div>
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[1.5rem] border border-border bg-card p-7 sm:p-8">
              <h3 className="break-keep text-[1.05rem] font-bold">이미 코치가 케리를 사용하고 있나요?</h3>
              <p className="mt-3 break-keep text-[0.92rem] leading-[1.75] text-muted-foreground">
                회원앱을 설치하고 코치에게 받은 초대코드 또는 현재 지원되는 초대 방식으로 연결하세요.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="flex h-full flex-col rounded-[1.5rem] border border-border bg-card p-7 sm:p-8">
              <h3 className="break-keep text-[1.05rem] font-bold">아직 코치가 케리를 사용하지 않나요?</h3>
              <p className="mt-3 break-keep text-[0.92rem] leading-[1.75] text-muted-foreground">나의 코치에게 케리를 소개해 보세요.</p>
              <div className="mt-6"><ShareCoachButton /></div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
