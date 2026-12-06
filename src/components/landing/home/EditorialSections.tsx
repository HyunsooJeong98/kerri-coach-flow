import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, X } from "lucide-react";
import { Container, Reveal, Section, SectionHead } from "@/components/landing/shared";
import {
  COACH_STORIES,
  PARTNER_ACADEMIES,
  getPublicCoachStories,
  getPublicPartnerAcademies,
  type CoachStory,
  type PartnerAcademy,
} from "./editorial-content";

const swipeCards =
  "-mx-[clamp(1.125rem,4.5vw,2.5rem)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(1.125rem,4.5vw,2.5rem)] pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0";
const swipeCard = "w-[84vw] max-w-[390px] flex-none snap-start lg:w-auto lg:max-w-none";

function EditorialDialog({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-[1.5rem] border border-border bg-card p-0 text-foreground shadow-[var(--shadow-lift)] backdrop:bg-ink/45 backdrop:backdrop-blur-sm open:animate-[fadeUp_0.35s_ease-out_both]"
    >
      <div className="p-6 sm:p-9">
        <button
          type="button"
          autoFocus
          onClick={() => ref.current?.close()}
          aria-label="상세 내용 닫기"
          className="absolute right-4 top-4 grid min-h-11 min-w-11 place-items-center rounded-full bg-background text-foreground/70 transition-colors hover:text-foreground"
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline hover:underline-offset-4"
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}

export function CoachStories() {
  const stories = getPublicCoachStories(COACH_STORIES);
  const [selected, setSelected] = useState<CoachStory | null>(null);
  if (stories.length === 0) return null;

  return (
    <Section id="coach-stories">
      <Container>
        <SectionHead
          eyebrow="COACH STORIES"
          title={<>현장에서 만난<br />케리의 이야기</>}
          body="더 나은 레슨을 고민하는 코치들의 이야기"
        />
        <Reveal className="mt-7">
          <Link to="/coach-story-submit" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary/25 bg-card px-5 text-sm font-semibold text-primary transition-colors hover:bg-accent">
            케리 사용 후기 남기기 <ArrowRight size={17} />
          </Link>
        </Reveal>
        <div className={`${swipeCards} mt-10`}>
          {stories.map((story, index) => (
            <Reveal key={story.id} delay={index * 70} className={swipeCard}>
              <button
                type="button"
                onClick={() => setSelected(story)}
                className="group block w-full text-left"
                aria-label={`${story.name} 코치 인터뷰 자세히 보기`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-muted">
                  <img
                    src={story.imageUrl}
                    alt={story.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full ${story.imageFit === "contain" ? "object-contain p-3" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.025]`}
                  />
                </div>
                <blockquote className="mt-6 break-keep text-[1.15rem] font-semibold leading-[1.6]">
                  “{story.quote}”
                </blockquote>
                <p className="mt-3 text-sm text-muted-foreground">{story.name} · {story.academy}</p>
                <span className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary">
                  인터뷰 자세히 보기 →
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>
      {selected && (
        <EditorialDialog title={`${selected.name} 코치 인터뷰`} onClose={() => setSelected(null)}>
          <p className="eyebrow">COACH STORY</p>
          <h3 className="mt-4 pr-10 text-2xl font-bold">{selected.name} 코치</h3>
          <p className="mt-2 text-muted-foreground">{selected.academy}</p>
          <p className="mt-7 whitespace-pre-line break-keep leading-[1.9] text-foreground/80">{selected.interview}</p>
          {selected.videoUrl && (
            <video className="mt-7 w-full rounded-xl" controls preload="metadata" src={selected.videoUrl} />
          )}
          {selected.publicProfileUrl && (
            <div className="mt-6"><ExternalLink href={selected.publicProfileUrl}>코치 공개 프로필</ExternalLink></div>
          )}
        </EditorialDialog>
      )}
    </Section>
  );
}

export function PartnerAcademies() {
  const academies = getPublicPartnerAcademies(PARTNER_ACADEMIES);
  const [selected, setSelected] = useState<PartnerAcademy | null>(null);
  if (academies.length === 0) return null;

  return (
    <Section id="partners" tone="cream">
      <Container>
        <SectionHead
          eyebrow="KERRI PARTNERS"
          title={<>더 나은 레슨을<br />함께 만들어가는 공간</>}
          body="케리와 함께하는 테니스 아카데미를 만나보세요"
        />
        <div className={`${swipeCards} mt-10`}>
          {academies.map((academy, index) => (
            <Reveal key={academy.id} delay={index * 70} className={swipeCard}>
              <button
                type="button"
                onClick={() => setSelected(academy)}
                className="group block w-full text-left"
                aria-label={`${academy.name} 자세히 보기`}
              >
                <div className="aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-muted">
                  <img
                    src={academy.imageUrl}
                    alt={academy.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3">
                  {academy.logoUrl && <img src={academy.logoUrl} alt="" className="h-9 w-9 rounded-lg object-contain" loading="lazy" />}
                  <span className="text-xs font-bold tracking-[0.12em] text-primary">KERRI PARTNER</span>
                </div>
                <h3 className="mt-3 text-xl font-bold">{academy.name}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin size={15} />{academy.region}</p>
                <p className="mt-3 break-keep leading-[1.7] text-foreground/70">{academy.description}</p>
                <span className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary">아카데미 자세히 보기 →</span>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>
      {selected && (
        <EditorialDialog title={`${selected.name} 소개`} onClose={() => setSelected(null)}>
          <p className="eyebrow">KERRI PARTNER</p>
          <h3 className="mt-4 pr-10 text-2xl font-bold">{selected.name}</h3>
          <p className="mt-2 text-muted-foreground">{selected.address || selected.region}</p>
          <img src={selected.imageUrl} alt={selected.imageAlt} className="mt-6 aspect-[16/10] w-full rounded-xl object-cover" />
          <p className="mt-6 break-keep leading-[1.85] text-foreground/80">{selected.description}</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {selected.naverPlaceUrl && <ExternalLink href={selected.naverPlaceUrl}>네이버 플레이스</ExternalLink>}
            {selected.instagramUrl && <ExternalLink href={selected.instagramUrl}>인스타그램</ExternalLink>}
            {selected.websiteUrl && <ExternalLink href={selected.websiteUrl}>공식 홈페이지</ExternalLink>}
          </div>
        </EditorialDialog>
      )}
    </Section>
  );
}
