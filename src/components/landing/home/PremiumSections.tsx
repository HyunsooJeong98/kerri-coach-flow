import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";
import appHome from "@/assets/app-home.png.asset.json";
import appPayment from "@/assets/app-payment-ledger.png.asset.json";
import appNotifyAlerts from "@/assets/app-notify-alerts.png.asset.json";
import appReportPlan from "@/assets/app-report-plan.png.asset.json";
import appReportSummary from "@/assets/app-report-summary.png.asset.json";
import coachAppIcon from "@/assets/coach-app-icon.png.asset.json";
import memberAppIcon from "@/assets/member-app-icon.png.asset.json";
import scheduleDaily from "@/assets/schedule-daily.png.asset.json";
import scheduleMonthly from "@/assets/schedule-monthly.png.asset.json";
import scheduleWeekly from "@/assets/schedule-weekly.png.asset.json";
import { Container, Reveal, Section, SectionHead, scrollTo } from "@/components/landing/shared";

function ProductImage({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" width={884} height={1920} className="product-capture" />;
}

export function Hero() {
  return (
    <section id="top" className="premium-hero">
      <Container className="hero-grid">
        <Reveal className="hero-copy">
          <p className="eyebrow">AI 레슨 기록 · 회원 관리</p>
          <h1 className="premium-title"><span>회원이 알아보는</span><span className="text-primary">좋은 강사의 차이</span></h1>
          <p className="hero-description">가르치는 순간부터 회원의 성장까지.<br />코칭의 모든 순간을 케리와 함께하세요.</p>
          <div className="hero-actions">
            <Link to="/download" className="btn-base btn-primary">코치앱 설치하기 <ArrowRight size={17} /></Link>
            <button type="button" onClick={() => scrollTo("features")} className="btn-base btn-ghost">기능 살펴보기 <ArrowDown size={17} /></button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">14일 무료 체험 · 언제든 해지 가능</p>
        </Reveal>
        <Reveal delay={80} className="hero-showcase">
          <figure>
            <figcaption className="showcase-caption"><span>AI 레슨 기록</span><span>실제 코치앱 화면</span></figcaption>
            <div className="hero-capture"><ProductImage src={appReportSummary.url} alt="KERRI AI 레슨 기록. 오늘 레슨 요약과 이전 레슨 대비 변화, 오늘 잘한 점을 보여줍니다." priority /></div>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

const STORY_STEPS = [
  { label: "레슨 준비", title: "오늘의 레슨을 한눈에", body: "일정과 회원 정보를 확인하며 레슨을 준비합니다." },
  { label: "레슨 진행", title: "코칭에 집중하는 시간", body: "하루 일정을 따라가며 회원에게 필요한 코칭에 집중합니다." },
  { label: "AI 기록 생성", title: "레슨의 핵심을 기록으로", body: "오늘 배운 내용과 교정 포인트, 다음 목표를 정리합니다." },
  { label: "회원 전달", title: "레슨이 끝나도 이어지는 코칭", body: "코치가 확인한 기록을 회원앱에서 다시 살펴볼 수 있습니다." },
  { label: "운영 관리", title: "다음 레슨까지 한곳에서", body: "회원과 일정, 남은 횟수와 결제 현황을 한곳에서 관리합니다." },
] as const;

export function CoachDay() {
  return (
    <Section id="features" className="premium-section workflow-section">
      <Container>
        <div className="section-intro">
          <SectionHead eyebrow="코치의 하루" title={<>코치의 하루가<br />하나의 기록으로</>} />
          <Reveal><p className="lead">레슨 준비부터 회원의 성장까지,<br />흩어진 순간을 하나로 연결합니다.</p></Reveal>
        </div>
        <ol className="workflow-list">
          {STORY_STEPS.map((step, index) => <Reveal as="li" key={step.label} delay={index * 20}>
            <span className="workflow-number">0{index + 1}</span>
            <div><p className="workflow-label">{step.label}</p><h3>{step.title}</h3><p className="workflow-body">{step.body}</p></div>
          </Reveal>)}
        </ol>
      </Container>
    </Section>
  );
}

const REPORT_ITEMS = [
  { title: "레슨 요약", body: "오늘 배운 내용을 한눈에" },
  { title: "잘한 점", body: "잘한 움직임을 구체적으로" },
  { title: "교정 포인트", body: "다듬을 동작을 명확하게" },
  { title: "개인 맞춤 연습", body: "혼자서도 다음 연습을 이어가도록" },
  { title: "다음 레슨 목표", body: "다음 레슨의 방향까지" },
] as const;

export function AiRecord() {
  return (
    <Section id="ai-record" className="premium-section report-section">
      <Container>
        <SectionHead eyebrow="AI 레슨 기록" title={<>코치의 말이<br />회원의 성장 기록이 됩니다</>} body="레슨 내용을 정리하고 코치가 검토하면, 회원은 자신의 기록과 다음 목표를 다시 확인할 수 있습니다." />
        <div className="report-showcase">
          <Reveal className="report-visual">
            <figure><figcaption className="showcase-caption">레슨 요약 · 잘한 점</figcaption><ProductImage src={appReportSummary.url} alt="KERRI 실제 AI 레슨 기록 상단. 오늘 레슨 요약, 이전 레슨 대비 변화, 오늘 잘한 점이 있습니다." /></figure>
            <figure><figcaption className="showcase-caption">교정 포인트 · 다음 목표</figcaption><ProductImage src={appReportPlan.url} alt="KERRI 실제 AI 레슨 기록 하단. 교정 포인트, 개인 맞춤 연습과 다음 레슨 목표가 있습니다." /></figure>
          </Reveal>
          <Reveal delay={60} className="report-content">
            <p className="text-sm font-semibold text-primary">기록부터 다음 레슨까지</p>
            <ol className="report-flow" aria-label="AI 레슨 기록 생성과 전달 흐름">
              {["음성 또는 직접 입력", "AI 기록 생성", "코치 검토", "회원 전달"].map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}
            </ol>
            <p className="report-items-heading">하나의 기록에 담기는 내용</p>
            <dl className="report-items">{REPORT_ITEMS.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>)}</dl>
            <div className="report-delivery"><img src={memberAppIcon.url} alt="케리 회원앱 아이콘" width={36} height={36} loading="lazy" /><p>코치가 검토한 뒤 회원에게 전달</p></div>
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
const OPERATIONS = [
  { title: "스케줄 관리", body: "일간·주간·월간으로 레슨 일정을 확인하세요.", src: scheduleWeekly.url, alt: "KERRI 코치앱 주간 스케줄" },
  { title: "회원·레슨권 관리", body: "회원별 레슨 정보와 레슨권을 함께 관리합니다.", src: appHome.url, alt: "KERRI 회원 및 레슨권 관리 화면" },
  { title: "출석·잔여 횟수", body: "출석과 남은 횟수를 확인하고 필요한 알림을 받습니다.", src: appNotifyAlerts.url, alt: "KERRI 레슨 일정과 남은 횟수 알림 화면" },
  { title: "결제·미납 관리", body: "월간 매출과 회원별 납부 내역, 미납 현황을 확인합니다.", src: appPayment.url, alt: "KERRI 결제 및 미납 관리 화면" },
  { title: "재등록 관리", body: "기존 회원의 다음 레슨도 같은 흐름에서 이어갑니다.", src: appHome.url, alt: "KERRI 회원 관리에서 재등록으로 이어지는 운영 화면" },
] as const;

export function Operations() {
  const [active, setActive] = useState(0);
  const [schedule, setSchedule] = useState<(typeof SCHEDULES)[number]>(SCHEDULES[1]);
  const [renewalOpen, setRenewalOpen] = useState(false);
  const selected = OPERATIONS[active] ?? OPERATIONS[0];
  const image = active === 0 ? schedule : selected;
  return (
    <Section id="operations" className="premium-section">
      <Container>
        <SectionHead eyebrow="간편한 운영 관리" title={<>레슨 밖의 운영도<br />가볍고 명확하게</>} body="회원과 일정, 출석과 결제까지. 코치가 매일 확인하는 정보를 한곳에 모았습니다." />
        <div className="operations-grid">
          <Reveal className="operations-visual">
            <div className="operations-caption"><p className="text-sm font-semibold">{selected.title}</p><p className="text-xs text-muted-foreground">실제 코치앱 화면</p></div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={image.src} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="operations-capture"><ProductImage src={image.src} alt={image.alt} /></motion.div>
            </AnimatePresence>
          </Reveal>
          <Reveal delay={40} className="operations-controls">
            <div role="group" aria-label="운영 관리 기능 선택" className="operation-list">
              {OPERATIONS.map((item, index) => <button key={item.title} type="button" aria-pressed={active === index} aria-controls="operation-details" onClick={() => setActive(index)} className={`operation-choice ${active === index ? "is-active" : ""}`}><span className="operation-number">0{index + 1}</span><span><span className="operation-title">{item.title}</span><span className="operation-body">{item.body}</span></span><ArrowRight size={18} /></button>)}
            </div>
            <div id="operation-details" className="operation-details">
              {active === 0 && <div className="schedule-switch" role="group" aria-label="스케줄 화면 선택">{SCHEDULES.map((item) => <button key={item.label} type="button" aria-pressed={schedule.label === item.label} onClick={() => setSchedule(item)}>{item.label}</button>)}</div>}
              {active === 4 && <><button type="button" aria-expanded={renewalOpen} aria-controls="renewal-details" onClick={() => setRenewalOpen((open) => !open)} className="renewal-button">재등록 관리 살펴보기 <ChevronDown size={18} className={renewalOpen ? "rotate-180" : ""} /></button>{renewalOpen && <p id="renewal-details" className="mt-3 text-sm leading-relaxed text-muted-foreground">회원 관리에서 재등록까지 이어서 확인할 수 있습니다.</p>}</>}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

export function Connection() {
  return (
    <Section id="connection" className="premium-section connection-section">
      <Container className="connection-grid">
        <Reveal>
          <p className="eyebrow">코치에서 회원으로</p>
          <h2 className="display-2 mt-4">기록이 전달되고<br />코칭이 이어집니다</h2>
          <p className="lead mt-5 max-w-[40ch]">코치가 남긴 레슨 기록과 일정, 메시지가 회원앱으로 연결됩니다. 레슨이 끝난 뒤에도 코치와 회원의 관계는 계속됩니다.</p>
          <Link to="/member" className="mt-7 inline-flex min-h-12 items-center gap-2 font-semibold text-primary underline decoration-primary/30 underline-offset-8">회원앱 기능 자세히 보기 <ArrowRight size={18} /></Link>
        </Reveal>
        <Reveal delay={40} className="connection-visual">
          <div className="connected-apps">
            <div><img src={coachAppIcon.url} alt="케리 코치앱 아이콘" width={76} height={76} loading="lazy" /><h3>케리 코치앱</h3><p>코칭과 운영 관리</p></div>
            <div className="connection-line" aria-hidden="true"><ArrowRight size={22} /></div>
            <div><img src={memberAppIcon.url} alt="케리 회원앱 아이콘" width={76} height={76} loading="lazy" /><h3>케리 회원앱</h3><p>내 레슨 기록과 성장</p></div>
          </div>
          <p className="connection-shared">레슨 기록 <span>·</span> 일정 <span>·</span> 메시지</p>
          <p className="text-center text-sm text-muted-foreground">내 레슨 기록과 성장을 언제든 다시 확인해요</p>
        </Reveal>
      </Container>
    </Section>
  );
}
