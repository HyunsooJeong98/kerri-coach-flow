import { Container, Reveal, Section, SectionHead } from "@/components/landing/shared";
import { SERVICE_NEWS, getPublicServiceNews } from "./service-news";

const LABELS = { "case-study": "서비스 이용 사례", "field-story": "코칭 현장", "product-update": "제품 업데이트" };

export function ServiceNews() {
  const items = getPublicServiceNews(SERVICE_NEWS);
  if (!items.length) return null;
  return <Section id="service-news" className="premium-section"><Container>
    <SectionHead eyebrow="케리 소식" title="현장과 제품의 이야기" />
    <div className="service-news-list">{items.map((item) => <Reveal key={item.id} as="section">
      <p className="text-sm text-primary">{LABELS[item.kind]} · {item.date}</p>
      <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{item.body}</p>
      {item.imageUrl && <img src={item.imageUrl} alt={item.imageAlt} loading="lazy" width={1200} height={800} className="mt-5 h-auto w-full" />}
    </Reveal>)}</div>
  </Container></Section>;
}