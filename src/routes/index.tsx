import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import appHome from "@/assets/app-home.png.asset.json";
import appPayment from "@/assets/app-payment-ledger.png.asset.json";
import scheduleWeekly from "@/assets/schedule-weekly.png.asset.json";
import appReportSummary from "@/assets/app-report-summary.png.asset.json";
import appReportPlan from "@/assets/app-report-plan.png.asset.json";
import memberAppIcon from "@/assets/member-app-icon.png.asset.json";
import { ContactLink } from "@/components/landing/ContactLink";
import {
  COACH_APP_URL,
  COACH_PLAY_URL,
  StoreBadges,
} from "@/components/landing/download";
import {
  Container,
  Footer,
  Nav,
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
    <section id="top" className="bg-background">
      <Container className="flex flex-col items-center py-16 text-center sm:py-20 lg:py-24">
        <p className="text-sm font-semibold text-foreground/65">스포츠 강사를 위한 AI 레슨·회원 관리앱</p>
        <h1 className="hero-display mt-6 break-keep">
          <span className="block">회원이 알아보는</span>
          <span className="block text-primary">좋은 강사의 차이</span>
        </h1>
        <p className="lead mt-6 max-w-[36ch] break-keep">
          레슨 기록부터 회원·일정·결제 관리까지
          <br />
          코칭에 집중할 수 있도록 케리가 함께해요
        </p>
        <div className="mt-9 flex w-full flex-col justify-center gap-3 min-[420px]:w-auto min-[420px]:flex-row">
          <Link to="/download" className="btn-base btn-primary">
            무료로 시작하기
          </Link>
          <button type="button" onClick={() => scrollTo("features")} className="btn-base btn-ghost">
            기능 살펴보기
            <ArrowRight size={17} />
          </button>
        </div>
      </Container>
    </section>
  );
}

function Shot({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      width={884}
      height={1920}
      style={{ aspectRatio: "884 / 1920", height: "auto" }}
      className={`block w-full rounded-[1.25rem] border border-foreground/10 bg-card shadow-[var(--shadow-soft)] ${className}`}
    />
  );
}

function FeatureHeading({
  number,
  category,
  title,
  description,
}: {
  number: string;
  category: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-sm font-bold tracking-[0.12em] text-primary">{number} · {category}</p>
      <h3 className="mt-4 break-keep text-[clamp(1.55rem,1.2rem+1.5vw,2.35rem)] font-bold leading-[1.35] tracking-tight">
        {title}
      </h3>
      <p className="mt-4 max-w-[34ch] break-keep leading-[1.75] text-muted-foreground">{description}</p>
    </div>
  );
}

function Features() {
  const operationShots = [
    {
      src: appHome.url,
      alt: "KERRI 코치앱 홈 화면. 전체 회원 수와 오늘 예정된 레슨, 회원별 남은 횟수를 확인할 수 있습니다.",
      label: "회원·레슨 현황",
    },
    {
      src: scheduleWeekly.url,
      alt: "KERRI 코치앱 주간 스케줄 화면. 한 주의 레슨 일정과 회원 이름이 시간대별로 정리되어 있습니다.",
      label: "일정 관리",
    },
    {
      src: appPayment.url,
      alt: "KERRI 코치앱 결제 화면. 월간 매출과 회원별 납부 내역, 미납 현황을 확인할 수 있습니다.",
      label: "횟수·결제 관리",
    },
  ];

  return (
    <Section id="features" tone="cream">
      <Container>
        <SectionHead
          eyebrow="핵심 기능"
          title={<>코칭의 전문성부터<br />회원과의 연결까지</>}
          body="복잡한 설명 대신 실제 앱 화면으로 확인하세요"
          center
        />

        <Reveal className="mt-12 border-t border-border/70 pt-12 lg:mt-16 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <FeatureHeading
              number="01"
              category="코칭의 전문성"
              title="개인 맞춤 AI 레슨 기록"
              description="레슨의 핵심 내용부터 교정 포인트와 다음 목표까지. 코치가 검토한 기록을 회원에게 전달하세요."
            />
            <div className="relative mx-auto w-[88%] max-w-[480px] pb-[12%]">
              <div className="w-[76%]">
                <Shot
                  src={appReportSummary.url}
                  alt="KERRI AI 레슨 기록 상단. 오늘 레슨 요약, 이전 레슨 대비 변화, 오늘 잘한 점이 표시되어 있습니다."
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[62%]">
                <Shot
                  src={appReportPlan.url}
                  alt="KERRI AI 레슨 기록 하단. 교정 포인트, 개인 맞춤 연습 플랜, 다음 레슨 목표가 표시되어 있습니다."
                />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-16 border-t border-border/70 pt-12 lg:mt-20 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <FeatureHeading
              number="02"
              category="체계적인 회원 관리"
              title="회원·일정·횟수·결제 관리"
              description="복잡했던 레슨 운영을 한곳에서 간편하게. 오늘 레슨과 회원별 관리 내역을 한눈에 확인하세요."
            />
            <div className="-mx-[clamp(1.125rem,4.5vw,2.5rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.125rem,4.5vw,2.5rem)] pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:items-center lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
              {operationShots.map((shot, index) => (
                <figure key={shot.label} className={`m-0 w-[64vw] max-w-[270px] flex-none snap-center lg:w-auto lg:max-w-none ${index === 1 ? "lg:-translate-y-3" : ""}`}>
                  <Shot src={shot.src} alt={shot.alt} />
                  <figcaption className="mt-3 text-center text-sm font-medium text-muted-foreground">{shot.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-14 border-t border-border/70 pt-10 lg:mt-16">
          <div className="flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-5">
              <img
                src={memberAppIcon.url}
                alt="케리 회원앱 아이콘"
                width={64}
                height={64}
                loading="lazy"
                className="h-16 w-16 shrink-0 rounded-[1.1rem]"
              />
              <FeatureHeading number="03" category="회원과의 연결" title="케리 회원앱" description="레슨이 끝난 이후에도 이어지는 코칭 경험" />
            </div>
            <Link to="/member" className="inline-flex min-h-12 shrink-0 items-center gap-2 font-semibold text-primary hover:underline hover:underline-offset-4">
              회원앱 기능 자세히 보기 <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

function Connection() {
  return (
    <Section id="connection">
      <Container>
        <SectionHead
          eyebrow="코치앱과 회원앱"
          title={<>좋은 코칭은<br />레슨이 끝나도 이어지니까</>}
          body={<>코치가 남긴 레슨 기록부터 회원의 성장까지<br />케리로 연결되는 새로운 레슨 경험</>}
          center
        />
        <Reveal className="mt-12 lg:mt-16">
          <div className="mx-auto grid max-w-4xl items-center gap-8 sm:grid-cols-[1fr_auto_1fr] sm:gap-5">
            <div className="mx-auto w-[min(68vw,280px)] sm:w-full">
              <Shot
                src={appReportPlan.url}
                alt="코치앱의 실제 레슨 기록 화면. 교정 포인트와 연습 플랜, 다음 레슨 목표가 정리되어 있습니다."
              />
              <p className="mt-4 text-center text-sm font-semibold">코치가 확인한 레슨 기록</p>
            </div>
            <div className="relative flex h-10 items-center justify-center text-primary sm:h-full sm:w-16">
              <ArrowRight className="rotate-90 sm:rotate-0" size={26} strokeWidth={1.5} />
              <span className="home-connection-dot absolute h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            </div>
            <div className="mx-auto flex w-[min(82vw,320px)] flex-col items-center rounded-[1.5rem] border border-border bg-[var(--cream)] px-7 py-10 text-center sm:w-full">
              <img src={memberAppIcon.url} alt="케리 회원앱 아이콘" width={72} height={72} loading="lazy" className="h-[4.5rem] w-[4.5rem] rounded-[1.2rem]" />
              <h3 className="mt-5 text-xl font-bold">케리 회원앱</h3>
              <p className="mt-3 break-keep leading-[1.75] text-muted-foreground">전달받은 레슨 기록과 성장을<br />언제든 다시 확인해요</p>
            </div>
          </div>
          <ol className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-2 border-y border-border py-6 text-center sm:gap-6">
            {["레슨 기록", "회원에게 전달", "성장 기록"].map((step, index) => (
              <li key={step} className="break-keep text-sm font-semibold sm:text-base">
                <span className="mr-1.5 text-xs text-primary">0{index + 1}</span>{step}
              </li>
            ))}
          </ol>
          <div className="mt-7 text-center">
            <Link to="/member" className="inline-flex min-h-12 items-center gap-2 font-semibold text-primary hover:underline hover:underline-offset-4">
              회원앱 살펴보기 <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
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
    <Section id="pricing" tone="cream">
      <Container>
        <SectionHead
          eyebrow="요금제"
          title={<>필요한 만큼 선택하고<br />부담 없이 시작하세요</>}
          body="기존 요금과 구독 정책은 그대로입니다"
          center
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 60}>
              <div className={`flex h-full flex-col border-t-2 pt-7 ${plan.name === "Pro" ? "border-primary" : "border-foreground/15"}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  {plan.name === "Pro" && <span className="text-xs font-bold text-primary">가장 인기</span>}
                </div>
                <p className="mt-6 text-[2rem] font-extrabold tracking-tight">
                  {plan.price}<span className="ml-1 text-sm font-medium text-muted-foreground">{plan.suffix}</span>
                </p>
                <p className="mt-2 min-h-6 text-sm text-muted-foreground">{plan.note}</p>
                <ul className="mt-7 space-y-3 border-t border-border/70 pt-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 break-keep text-[0.94rem] leading-[1.6] text-foreground/80">
                      <Check size={17} className="mt-0.5 shrink-0 text-primary" />{feature}
                    </li>
                  ))}
                </ul>
                <Link to="/download" className={`btn-base mt-8 w-full ${plan.name === "Pro" ? "btn-primary" : "btn-ghost"}`}>
                  {plan.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-9 text-center">
          <Link to="/pricing" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline hover:underline-offset-4">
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
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex min-h-[4.5rem] w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="break-keep font-semibold leading-[1.5]">{item.q}</span>
                    <ChevronDown size={19} className={`shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <p id={`faq-answer-${index}`} className="whitespace-pre-line break-keep pb-6 leading-[1.8] text-muted-foreground animate-[fadeUp_0.35s_ease-out_both]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
        <p className="mt-7 break-keep text-center text-sm leading-[1.8] text-muted-foreground">
          더 궁금한 점이 있으신가요? <ContactLink className="font-semibold text-primary">케리 카카오톡 채널</ContactLink>로 문의해주세요
        </p>
      </div>
    </Section>
  );
}

function FinalCTA() {
  return (
    <section id="install" className="bg-primary py-16 text-primary-foreground sm:py-20 lg:py-24">
      <Container className="text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[24ch] break-keep text-[clamp(1.8rem,1.25rem+2.4vw,3.1rem)] font-extrabold leading-[1.3] tracking-tight">
            좋은 강사의 차이를<br />케리와 함께 만들어보세요
          </h2>
          <p className="mx-auto mt-5 break-keep text-lg leading-[1.75] text-primary-foreground/80">
            코칭은 더 전문적으로<br />레슨 관리는 더 간편하게
          </p>
          <Link to="/download" className="btn-base btn-light mt-8">
            묣료로 시작하기 <ArrowRight size={18} />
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
    const observer = new IntersectionObserver((entries) => setHide(entries[0]?.isIntersecting ?? false), { threshold: 0.15 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  if (hide) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-background/95 p-4 backdrop-blur-md md:hidden">
      <button type="button" onClick={() => scrollTo("install")} className="btn-base btn-primary w-full">
        묣료로 시작하기
      </button>
    </div>
  );
}

function Landing() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background pb-24 text-foreground md:pb-0">
      <Nav />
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
