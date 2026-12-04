import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { ContactLink } from "@/components/landing/ContactLink";
import { COACH_APP_URL, COACH_PLAY_URL, StoreBadges } from "@/components/landing/download";
import { Container, Footer, Nav, Reveal, Section, SectionHead, scrollTo } from "@/components/landing/shared";
import { CoachStories, PartnerAcademies } from "@/components/landing/home/EditorialSections";
import { AiRecord, CoachDay, Connection, Hero, Operations } from "@/components/landing/home/PremiumSections";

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
    <Section id="pricing" tone="cream" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-7 border-t border-ink/15 pt-7 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <p className="eyebrow">요금제</p>
            <p className="mt-4 text-xs font-bold tracking-[0.14em] text-muted-foreground">03 PLANS / 14 DAYS FREE</p>
          </div>
          <SectionHead
            title={<>필요한 만큼 선택하고<br />부담 없이 시작하세요</>}
            body="기존 요금과 구독 정책은 그대로입니다"
          />
        </div>
        <div className="mt-12 border-y border-ink/15 md:grid md:grid-cols-3">
          {PLANS.map((plan, index) => {
            const isPro = plan.name === "Pro";
            return (
              <Reveal key={plan.name} delay={index * 60} className="md:border-l md:border-ink/15 md:first:border-l-0">
                <article className={`flex h-full flex-col border-t border-ink/15 p-7 first:border-t-0 md:border-t-0 md:p-8 ${isPro ? "bg-primary text-primary-foreground" : "bg-transparent"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <p className={`text-xs font-bold tracking-[0.14em] ${isPro ? "text-primary-foreground/65" : "text-muted-foreground"}`}>0{index + 1}</p>
                    {isPro && <span className="border border-primary-foreground/35 px-2.5 py-1 text-[0.65rem] font-bold tracking-[0.08em]">가장 인기</span>}
                  </div>
                  <h3 className="mt-8 text-2xl font-extrabold tracking-tight">{plan.name}</h3>
                  <p className="mt-5 text-[2.25rem] font-extrabold leading-none tracking-[-0.05em]">
                    {plan.price}<span className={`ml-1 text-sm font-medium tracking-normal ${isPro ? "text-primary-foreground/65" : "text-muted-foreground"}`}>{plan.suffix}</span>
                  </p>
                  <p className={`mt-4 min-h-6 break-keep text-sm leading-relaxed ${isPro ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{plan.note}</p>
                  <ul className={`mt-8 space-y-4 border-t pt-7 ${isPro ? "border-primary-foreground/25" : "border-ink/15"}`}>
                    {plan.features.map((feature) => (
                      <li key={feature} className={`flex gap-2.5 break-keep text-[0.94rem] leading-[1.6] ${isPro ? "text-primary-foreground/85" : "text-foreground/80"}`}>
                        <Check size={17} className={`mt-0.5 shrink-0 ${isPro ? "text-primary-foreground" : "text-primary"}`} />{feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/download" className={`btn-base mt-9 w-full ${isPro ? "btn-light" : "btn-ghost"}`}>
                    {plan.cta}
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-8 flex justify-end">
          <Link to="/pricing" className="inline-flex min-h-11 items-center gap-2 border-b border-primary pb-1 text-sm font-semibold text-primary">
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
    <Section id="faq" className="py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="display-2 mt-4 break-keep">자주 묻는 질문</h2>
            <p className="mt-5 max-w-[28ch] break-keep leading-[1.8] text-muted-foreground">시작하기 전, 코치들이 가장 많이 궁금해하는 부분을 모았습니다.</p>
            <p className="mt-7 break-keep text-sm leading-[1.8] text-muted-foreground">
              더 궁금한 점은 <ContactLink className="font-semibold text-primary">케리 카카오톡 채널</ContactLink>로 문의해주세요
            </p>
          </div>
          <Reveal className="border-t border-ink/15">
            <div>
              {FAQS.map((item, index) => {
                const isOpen = open === index;
                return (
                  <div key={item.q} className="border-b border-ink/15">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="group flex min-h-[5rem] w-full items-center gap-4 py-5 text-left"
                    >
                      <span className={`text-xs font-bold ${isOpen ? "text-primary" : "text-muted-foreground"}`}>0{index + 1}</span>
                      <span className={`flex-1 break-keep text-lg font-semibold leading-[1.5] transition-colors ${isOpen ? "text-primary" : "group-hover:text-primary"}`}>{item.q}</span>
                      <ChevronDown size={19} className={`shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : ""}`} />
                    </button>
                    {isOpen && (
                      <p id={`faq-answer-${index}`} className="whitespace-pre-line break-keep pb-7 pl-8 pr-7 leading-[1.85] text-muted-foreground animate-[fadeUp_0.35s_ease-out_both]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function FinalCTA() {
  return (
    <section id="install" className="final-signature relative overflow-hidden bg-primary py-20 text-primary-foreground sm:py-24 lg:py-28">
      <svg aria-hidden="true" viewBox="0 0 1200 500" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full text-primary-foreground/20">
        <path d="M100 0v500M1100 0v500M0 100h1200M0 400h1200M600 100v300" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="600" cy="250" r="150" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <Container className="relative">
        <Reveal>
          <div className="flex items-center justify-between border-b border-primary-foreground/30 pb-4 text-[0.65rem] font-bold tracking-[0.15em] text-primary-foreground/70">
            <span>YOUR NEXT LESSON</span><span>START WITH KERRI</span>
          </div>
          <h2 className="mt-10 max-w-[18ch] break-keep text-[clamp(2.2rem,6vw,5rem)] font-extrabold leading-[1.18] tracking-[-0.05em]">
            좋은 강사의 차이를<br />케리와 함께 만들어보세요
          </h2>
          <div className="mt-9 grid items-end gap-8 md:grid-cols-[1fr_auto]">
            <p className="break-keep text-lg leading-[1.75] text-primary-foreground/75">
              코칭은 더 전문적으로<br />레슨 관리는 더 간편하게
            </p>
            <Link to="/download" className="btn-base btn-light w-full md:w-auto">
              코치앱 설치하기 <ArrowRight size={18} />
            </Link>
          </div>
          <div className="mt-8 flex md:justify-end [&_img]:h-11">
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
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-background/95 p-4 backdrop-blur-md md:hidden">
      <button type="button" onClick={() => scrollTo("install")} className="btn-base btn-primary w-full">
        코치앱 설치하기
      </button>
    </div>
  );
}

function Landing() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-background pb-24 text-foreground md:pb-0">
        <Nav />
        <main>
          <Hero />
          <CoachDay />
          <AiRecord />
          <Operations />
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
    </MotionConfig>
  );
}
