import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import appHome from "@/assets/app-home.png.asset.json";
import appPayment from "@/assets/app-payment-ledger.png.asset.json";
import scheduleWeekly from "@/assets/schedule-weekly.png.asset.json";
import appReportSummary from "@/assets/app-report-summary.png.asset.json";
import appReportPlan from "@/assets/app-report-plan.png.asset.json";
import court from "@/assets/kerri-court.webp.asset.json";
import appNotify from "@/assets/app-notify-alerts.png.asset.json";
import { Button } from "@/components/ui/button";
import { HomeNav } from "@/components/landing/home/HomeNav";
import memberAppIcon from "@/assets/member-app-icon.png.asset.json";
import { ContactLink } from "@/components/landing/ContactLink";
import { COACH_APP_URL, COACH_PLAY_URL, StoreBadges } from "@/components/landing/download";
import {
  Container,
  Footer,
  Reveal,
  Section,
  SectionHead,
  scrollTo,
} from "@/components/landing/shared";
import { CoachStories, PartnerAcademies } from "@/components/landing/home/EditorialSections";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "스포츠 강사 회원관리·AI 레슨 기록 | 케리 KERRI" },
      {
        name: "description",
        content:
          "회원·일정·출석·레슨 횟수·결제 관리부터 AI 레슨 기록까지. 관리 시간을 줄이고 회원에게 코칭의 가치를 보여주세요. KERRI로 시작하세요.",
      },
      { property: "og:title", content: "스포츠 강사 회원관리·AI 레슨 기록 | 케리 KERRI" },
      {
        property: "og:description",
        content:
          "회원·일정·출석·레슨 횟수·결제 관리부터 AI 레슨 기록까지. 관리 시간을 줄이고 회원에게 코칭의 가치를 보여주세요. KERRI로 시작하세요.",
      },
      { property: "og:url", content: "https://kerri.co.kr/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "스포츠 강사 회원관리·AI 레슨 기록 | 케리 KERRI" },
      {
        name: "twitter:description",
        content:
          "회원·일정·출석·레슨 횟수·결제 관리부터 AI 레슨 기록까지. 관리 시간을 줄이고 회원에게 코칭의 가치를 보여주세요. KERRI로 시작하세요.",
      },
    ],
    links: [{ rel: "canonical", href: "https://kerri.co.kr/" }],
  }),
  component: Landing,
});

function Hero() {
  return (
    <section id="top" className="home-hero bg-sport-dark text-sport-light">
      <img
        src={court.url}
        alt="초록색 코트와 테라코타색 바닥, 네트가 놓인 테니스 코트"
        fetchPriority="high"
        className="home-hero-photo"
      />
      <Container className="py-8 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          <p className="flex items-center gap-2 text-sm font-semibold text-sport-muted">
            <span className="h-2 w-2 bg-sport-clay" />
            스포츠 강사를 위한 AI 레슨·회원 관리앱
          </p>
          <h1 className="hero-display mt-4 sm:mt-6 break-keep">
            <span className="block">레슨부터 회원 관리까지,</span>
            <span className="mt-2 block text-sport-clay">케리 KERRI</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-[1.8] text-sport-light/85 sm:text-lg">
            회원이 알아보는 좋은 강사의 차이
            <br />
            레슨 기록부터 회원·일정·결제 관리까지
            <br className="sm:hidden" /> 코칭에 집중할 수 있도록 케리가 함께해요
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild className="h-12 px-4 text-sm sm:px-6 sm:text-base">
              <Link to="/download">
                무료로 시작하기
                <ArrowRight />
              </Link>
            </Button>
            <Button
              variant="outline"
              className="h-12 border-sport-light/40 bg-transparent px-4 text-sm sm:px-5 sm:text-base text-sport-light hover:bg-sport-light hover:text-sport-dark"
              onClick={() => scrollTo("features")}
            >
              기능 살펴보기
              <ArrowRight />
            </Button>
          </div>
          <div className="mt-6 flex gap-6 border-t border-sport-light/25 pt-5 sm:gap-10">
            {[
              ["14일", "무료 체험"],
              ["AI", "개인 맞춤 레슨 기록"],
              ["한곳에서", "회원·일정·결제 관리"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-xl font-bold sm:text-2xl">{value}</p>
                <p className="mt-1 text-xs text-sport-muted sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
      <div className="border-t border-sport-light/20 bg-sport-dark/70">
        <Container className="flex flex-wrap items-center gap-x-7 gap-y-2 py-4 text-xs sm:text-sm">
          <span className="font-semibold text-sport-clay">코칭에 집중하는 하루</span>
          <span>레슨 기록</span>
          <span className="text-sport-muted">/</span>
          <span>회원 관리</span>
          <span className="text-sport-muted">/</span>
          <span>일정·횟수·결제</span>
        </Container>
      </div>
    </section>
  );
}

function Shot({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      width={884}
      height={1920}
      style={{ aspectRatio: "884 / 1920", height: "auto" }}
      className={`home-shot block w-full border border-foreground/10 bg-card ${className}`}
    />
  );
}

const COACH_FEATURES = [
  {
    category: "AI 레슨 기록",
    title: "레슨이 끝나면,\n성장이 남습니다",
    description:
      "레슨의 핵심 내용부터 교정 포인트와 다음 목표까지. 코치가 검토한 개인 맞춤 기록을 회원에게 전달하세요.",
    src: appReportSummary.url,
    alt: "케리 AI 레슨 기록: 오늘 레슨 요약, 이전 레슨 대비 변화, 오늘 잘한 점",
  },
  {
    category: "회원·일정 관리",
    title: "오늘의 레슨부터,\n다음 일정까지",
    description:
      "회원별 남은 횟수와 한 주의 일정을 한눈에. 흩어져 있던 레슨 운영을 한곳에서 간편하게 관리하세요.",
    src: scheduleWeekly.url,
    alt: "케리 주간 일정 화면: 시간대별 회원 레슨 일정",
  },
  {
    category: "횟수·결제 관리",
    title: "납부 내역도,\n빠짐없이 한눈에",
    description:
      "월간 매출부터 회원별 납부 내역과 미납 현황까지. 복잡했던 결제 관리를 더 명확하게 확인하세요.",
    src: appPayment.url,
    alt: "케리 결제 화면: 월간 매출과 회원별 납부, 미납 현황",
  },
] as const;

function Features() {
  const [active, setActive] = useState(0);
  const feature = COACH_FEATURES[active] ?? COACH_FEATURES[0];
  return (
    <>
      <Section id="features">
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHead
              eyebrow="KERRI COACH"
              title={
                <>
                  코칭에 필요한 건 다 있고,
                  <br />
                  복잡한 건 덜어냈어요
                </>
              }
            />
            <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
              레슨은 더 전문적으로
              <br />
              회원 관리는 더 간편하게
            </p>
          </div>
          <div
            role="tablist"
            aria-label="코치앱 핵심 기능"
            className="mt-9 grid grid-cols-3 border-b border-border"
          >
            {COACH_FEATURES.map((item, index) => (
              <Button
                key={item.category}
                variant="ghost"
                role="tab"
                id={`feature-tab-${index}`}
                aria-selected={index === active}
                aria-controls="feature-panel"
                onClick={() => setActive(index)}
                className={`h-auto min-h-16 flex-col gap-1 whitespace-normal rounded-none border-b-2 px-2 py-3 text-sm sm:flex-row sm:gap-3 sm:text-base ${active === index ? "border-primary text-primary bg-secondary" : "border-transparent text-muted-foreground"}`}
              >
                <span className="text-xs">0{index + 1}</span>
                {item.category}
              </Button>
            ))}
          </div>
          <div
            id="feature-panel"
            role="tabpanel"
            aria-labelledby={`feature-tab-${active}`}
            className="grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-20 lg:py-14"
          >
            <div>
              <p className="text-sm font-semibold text-primary">{feature.category}</p>
              <h3 className="home-feature-title mt-4 whitespace-pre-line font-bold">
                {feature.title}
              </h3>
              <p className="mt-5 max-w-md text-base leading-[1.8] text-muted-foreground">
                {feature.description}
              </p>
              <Button asChild variant="link" className="mt-5 h-12 px-0 text-base">
                <Link to="/download">
                  코치앱 시작하기
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="flex min-h-[440px] items-center justify-center gap-4 rounded-lg bg-sport-green px-5 py-8 sm:min-h-[560px] sm:gap-5">
              <figure className="w-[58%] max-w-[230px]">
                <Shot src={feature.src} alt={feature.alt} />
              </figure>
              {active === 0 && (
                <figure className="w-[36%] max-w-[160px] self-end">
                  <Shot
                    src={appReportPlan.url}
                    alt="AI 레슨 기록 하단: 개인 맞춤 연습 플랜과 다음 레슨 목표"
                  />
                </figure>
              )}
              {active === 1 && (
                <figure className="w-[36%] max-w-[160px] self-end">
                  <Shot src={appHome.url} alt="코치앱 홈 화면: 회원 현황과 오늘 예정된 레슨" />
                </figure>
              )}
            </div>
          </div>
        </Container>
      </Section>
      <Section id="notifications" className="bg-sport-dark text-sport-light">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            <div>
              <p className="text-sm font-semibold text-sport-clay">놓치지 않는 레슨 운영</p>
              <h2 className="display-2 mt-4">
                필요한 알림을
                <br />
                제때 받아보세요
              </h2>
              <p className="mt-5 max-w-md leading-[1.8] text-sport-muted">
                레슨 일정, 남은 횟수, 회원 문의가 한 화면에
              </p>
              <ul className="mt-8 divide-y divide-sport-line">
                {[
                  "다가오는 레슨 일정",
                  "회원별 남은 레슨 횟수",
                  "새로운 상담 문의와 회원 메시지",
                ].map((text, index) => (
                  <li key={text} className="flex gap-4 py-5">
                    <span className="text-sm text-sport-clay">0{index + 1}</span>
                    <span className="font-medium">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="mx-auto w-[74%] max-w-[300px]">
              <Shot
                src={appNotify.url}
                alt="실제 케리 앱 푸시 알림: 레슨권 잔여 횟수, 보강 신청, 새 상담 문의, 회원 메시지, 레슨 일정 알림"
              />
            </figure>
          </div>
        </Container>
      </Section>
    </>
  );
}

function Connection() {
  return (
    <Section id="connection" tone="cream">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold text-primary">KERRI COACH → KERRI MEMBER</p>
            <h2 className="display-2 mt-4">
              좋은 코칭은
              <br />
              레슨이 끝나도
              <br />
              이어지니까
            </h2>
            <p className="mt-6 max-w-md leading-[1.8] text-muted-foreground">
              코치가 남긴 레슨 기록부터 회원의 성장까지
              <br />
              케리로 연결되는 새로운 레슨 경험
            </p>
            <ol className="mt-8 space-y-5">
              {[
                "코치가 레슨 기록을 확인하고",
                "회원에게 전달하면",
                "다음 레슨을 위한 성장 기록으로",
              ].map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="text-sm font-semibold text-primary">0{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <Button variant="link" asChild className="mt-7 h-12 px-0 text-base">
              <Link to="/member">
                회원앱 살펴보기
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="flex items-center justify-center gap-4">
            <figure className="w-[55%] max-w-[230px]">
              <Shot
                src={appReportPlan.url}
                alt="코치가 검토한 교정 포인트, 개인 맞춤 연습 플랜과 다음 레슨 목표"
              />
            </figure>
            <div className="flex w-[40%] flex-col items-center text-center">
              <ArrowRight className="mb-6 text-primary" />
              <img
                src={memberAppIcon.url}
                alt="케리 회원앱 아이콘"
                width={72}
                height={72}
                loading="lazy"
                className="size-18 rounded-lg"
              />
              <h3 className="mt-4 text-lg font-bold">케리 회원앱</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                전달받은 레슨 기록과 성장을 언제든 다시 확인해요
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

const PLANS = [
  {
    name: "Free",
    price: "무료",
    suffix: "",
    note: "기본 회원 관리를 가볍게 시작",
    features: ["회원 3명까지 등록", "일정·출석·횟수·결제 관리", "AI 레슨 기록 월 3개"],
    cta: "무료로 시작하기",
  },
  {
    name: "Basic",
    price: "9,900원",
    suffix: "/월",
    note: "첫 12개월 출시가 · 14일 무료 체험",
    features: ["회원 무제한 등록", "회원 관리 자동 알림", "AI 레슨 기록 월 10개"],
    cta: "14일 무료로 시작하기",
  },
  {
    name: "Pro",
    price: "19,000원",
    suffix: "/월",
    note: "첫 12개월 출시가 · 14일 무료 체험",
    features: ["Basic의 모든 기능", "AI 레슨 기록 월 50개", "개인화 AI·코치 브랜딩"],
    cta: "14일 무료로 시작하기",
  },
] as const;

function PricingSummary() {
  return (
    <Section id="pricing">
      <Container>
        <SectionHead
          eyebrow="요금제"
          title={
            <>
              필요한 만큼 선택하고
              <br />
              부담 없이 시작하세요
            </>
          }
          body="Free부터 시작하거나, 유료 요금제를 14일 무료로 체험하세요"
          center
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 60}>
              <div
                className={`flex h-full flex-col border-t-2 pt-7 ${plan.name === "Pro" ? "border-primary" : "border-foreground/15"}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  {plan.name === "Pro" && (
                    <span className="text-xs font-bold text-primary">Pro</span>
                  )}
                </div>
                <p className="mt-6 text-[2rem] font-extrabold">
                  {plan.price}
                  <span className="ml-1 text-sm font-medium text-muted-foreground">
                    {plan.suffix}
                  </span>
                </p>
                <p className="mt-2 min-h-6 text-sm text-muted-foreground">{plan.note}</p>
                <ul className="mt-7 space-y-3 border-t border-border/70 pt-6">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2.5 break-keep text-[0.94rem] leading-[1.6] text-foreground/80"
                    >
                      <Check size={17} className="mt-0.5 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/download"
                  className={`mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-md border border-border px-4 text-base font-semibold ${plan.name === "Pro" ? "bg-primary text-primary-foreground" : "bg-card text-foreground"}`}
                >
                  {plan.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-9 text-center">
          <Link
            to="/pricing"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline hover:underline-offset-4"
          >
            연간 요금과 전체 혜택 보기 <ArrowRight size={16} />
          </Link>
        </div>
      </Container>
    </Section>
  );
}

const FAQS = [
  {
    q: "AI 레슨 기록은 어떻게 만들어지나요?",
    a: "레슨 중 코칭 내용을 녹음하면 AI가 핵심 내용을 정리해 회원별 레슨 기록으로 만들어줍니다.\n오늘 배운 내용부터 잘한 점, 개선 포인트, 다음 연습 방향까지 한 번에 정리할 수 있습니다.",
  },
  {
    q: "레슨 전체를 녹음해야 하나요?",
    a: "아니요. 코치가 편한 방식으로 기록할 수 있습니다.\n레슨 전체 내용을 남기고 싶다면 수업 시간 동안 녹음하고, 간단히 기록하고 싶다면 레슨이 끝난 뒤 약 10초 정도 핵심 내용만 녹음해도 됩니다.\n녹음을 놓쳤다면 직접 타이핑해서 기록할 수도 있습니다.",
  },
  {
    q: "별도의 녹음 장비가 꼭 필요한가요?",
    a: "아니요. 스마트폰만으로도 사용할 수 있으며, 현재 사용하고 있는 무선 이어폰이나 무선 마이크도 활용할 수 있습니다.\n레슨 환경에 맞는 편한 방법으로 코칭 내용을 녹음하면 됩니다.",
  },
  {
    q: "회원도 앱을 설치해야 하나요?",
    a: "회원앱 설치는 선택이에요. 강사 혼자서도 코치앱으로 회원을 관리할 수 있어요.\n레슨 기록과 관리 내역을 회원에게 공유하고 싶다면 케리 회원앱으로 초대해주세요.\n회원도 자신의 레슨 기록과 일정, 납부 내역과 남은 횟수를 직접 확인할 수 있어요.",
  },
  {
    q: "테니스 외 다른 스포츠에서도 사용할 수 있나요?",
    a: "현재는 테니스 종목만 지원하고 있어요.\n앞으로 더 다양한 스포츠 강사님들이 이용할 수 있도록 지원 종목을 순차적으로 확대할 예정이에요.",
  },
  {
    q: "무료로 사용해볼 수 있나요?",
    a: "네. 처음 14일 동안 무료로 체험할 수 있습니다.\n직접 사용해보고 계속 이용할지 결정하면 되며, 서비스가 맞지 않는다면 언제든지 해지할 수 있습니다.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Section id="faq">
      <div className="mx-auto w-full max-w-3xl px-[clamp(1.125rem,4.5vw,2.5rem)]">
        <SectionHead eyebrow="FAQ" title="자주 묻는 질문" center />
        <Reveal className="mt-9 border-y border-border">
          <div className="divide-y divide-border">
            {FAQS.map((item, index) => {
              const isOpen = open === index;
              return (
                <div key={item.q}>
                  <Button
                    variant="ghost"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex h-auto min-h-[4.5rem] w-full items-center justify-between gap-4 whitespace-normal rounded-none px-0 py-5 text-left text-base"
                  >
                    <span className="break-keep font-semibold leading-[1.5]">{item.q}</span>
                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </Button>
                  {isOpen && (
                    <p
                      id={`faq-answer-${index}`}
                      className="whitespace-pre-line break-keep pb-6 leading-[1.8] text-muted-foreground animate-[fadeUp_0.35s_ease-out_both]"
                    >
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
        <p className="mt-7 break-keep text-center text-sm leading-[1.8] text-muted-foreground">
          더 궁금한 점이 있으신가요?{" "}
          <ContactLink className="font-semibold text-primary">케리 카카오톡 채널</ContactLink>로
          문의해주세요
        </p>
      </div>
    </Section>
  );
}

function FinalCTA() {
  return (
    <section id="install" className="bg-sport-dark py-16 text-sport-light sm:py-20 lg:py-24">
      <Container className="text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[24ch] break-keep display-2 font-extrabold">
            좋은 강사의 차이를
            <br />
            케리와 함께 만들어보세요
          </h2>
          <p className="mx-auto mt-5 break-keep text-lg leading-[1.75] text-sport-muted">
            코칭은 더 전문적으로
            <br />
            레슨 관리는 더 간편하게
          </p>
          <Link
            to="/download"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-7 font-semibold text-primary-foreground"
          >
            무료로 시작하기 <ArrowRight size={18} />
          </Link>
          <div className="mt-8 flex justify-center [&_img]:h-11">
            <StoreBadges appStoreUrl={COACH_APP_URL} playStoreUrl={COACH_PLAY_URL} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function StickyMobileCTA() {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const target = document.getElementById("install");
    if (!target) return;
    const observer = new IntersectionObserver(
      (entries) => setHide(entries[0]?.isIntersecting ?? false),
      { threshold: 0.15 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  if (hide) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-background/95 p-4 backdrop-blur-md md:hidden">
      <Button type="button" onClick={() => scrollTo("install")} className="h-12 w-full text-base">
        무료로 시작하기
      </Button>
    </div>
  );
}

function Landing() {
  return (
    <div className="home-renewed min-h-screen overflow-x-clip bg-background pb-24 text-foreground md:pb-0">
      <HomeNav />
      <main>
        <Hero />
        <Features />
        <Connection />
        <CoachStories />
        <PartnerAcademies />
        <PricingSummary />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
