import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, Check, ImagePlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { coachStoryFormSchema, photoSchema } from "@/lib/coach-story-form";

export const Route = createFileRoute("/coach-story")({
  staticData: { sitemap: false },
  component: CoachStoryForm,
  head: () => ({
    meta: [
      { title: "코치 후기와 아카데미 소개 | 케리 KERRI" },
      { name: "description", content: "코치님의 실제 케리 사용 경험, 아카데미 소개, 사진 및 홈페이지 게시 동의를 작성하는 양식입니다." },
      { property: "og:title", content: "코치님의 이야기를 들려주세요 | KERRI" },
      { property: "og:description", content: "케리와 함께한 레슨 이야기와 아카데미 소개를 작성해 주세요." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: "https://kerri.co.kr/coach-story" }],
  }),
});

function Field({ name, title, error, children }: { name: string; title: string; error?: string; children: ReactNode }) {
  return <div className="space-y-2"><label htmlFor={name} className="block text-sm font-semibold">{title}</label>{children}{error && <p id={`${name}-error`} className="text-sm text-destructive" role="alert">{error}</p>}</div>;
}

function CoachStoryForm() {
  const [values, setValues] = useState({ name: "", academy: "", region: "", quote: "", interview: "", academyDescription: "" });
  const [includeAcademy, setIncludeAcademy] = useState(false);
  const [publicationConsent, setPublicationConsent] = useState(false);
  const [photoConsent, setPhotoConsent] = useState(false);
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const photoInput = useRef<HTMLInputElement>(null);
  const urls = useRef(new Set<string>());
  useEffect(() => { const active = urls.current; return () => { active.forEach((url) => URL.revokeObjectURL(url)); }; }, []);
  const update = (name: keyof typeof values, value: string) => { setValues((previous) => ({ ...previous, [name]: value })); setChecked(false); };
  const props = (name: keyof typeof values) => ({
    id: name, name, value: values[name], onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(name, event.target.value),
    "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  function addPhotos(files: FileList | null) {
    setChecked(false);
    if (!files) return;
    const selected = Array.from(files);
    if (photos.length + selected.length > 5) { setErrors((previous) => ({ ...previous, photos: "사진은 최대 5장까지 선택할 수 있습니다." })); return; }
    for (const file of selected) {
      const result = photoSchema.safeParse({ name: file.name, size: file.size, type: file.type });
      if (!result.success) { setErrors((previous) => ({ ...previous, photos: result.error.issues[0]?.message ?? "사진을 확인해 주세요." })); return; }
    }
    setPhotos((previous) => [...previous, ...selected.map((file) => { const url = URL.createObjectURL(file); urls.current.add(url); return { file, url }; })]);
    setErrors((previous) => ({ ...previous, photos: "" }));
  }

  return <div className="min-h-screen bg-background [letter-spacing:0] [&_h1]:tracking-normal [&_h2]:tracking-normal">
    <header className="border-b border-border"><div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5"><Link to="/" className="text-xl font-extrabold">KERRI<span className="text-primary">.</span></Link><Button variant="ghost" asChild><Link to="/"><ArrowLeft />홈으로</Link></Button></div></header>
    <main className="mx-auto max-w-3xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
      <p className="text-sm font-semibold text-primary">코치 이야기</p>
      <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">코치님의 이야기를<br />들려주세요.</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">레슨을 고민하는 코치님의 경험과 공간을 소개합니다.<br />실제로 경험한 내용을 편하게 적어주세요.</p>
      <div className="mt-6 border-l-2 border-primary bg-secondary px-4 py-3 text-sm leading-relaxed" role="note"><strong>현재 접수 준비 중입니다.</strong><br />입력 내용과 사진은 전송·저장되지 않습니다. 페이지를 닫거나 새로고침하면 사라집니다.</div>
      <form className="mt-10" noValidate onSubmit={(event) => {
        event.preventDefault();
        const result = coachStoryFormSchema.safeParse({ ...values, includeAcademy, publicationConsent, photoConsent, photos: photos.map(({ file }) => ({ name: file.name, size: file.size, type: file.type })) });
        if (!result.success) {
          const next: Record<string, string> = {};
          for (const issue of result.error.issues) { const key = String(issue.path[0]); if (!next[key]) next[key] = issue.message; }
          setErrors(next); setChecked(false);
          requestAnimationFrame(() => document.getElementById(String(result.error.issues[0]?.path[0]))?.focus());
          return;
        }
        setErrors({}); setChecked(true);
      }}>
        <section className="border-t border-border py-8"><h2 className="mb-6 text-xl font-bold"><span className="mr-3 text-primary">01</span>코치님 소개</h2><div className="grid gap-5 sm:grid-cols-2">
          {([ ["name", "이름"], ["academy", "소속 아카데미"], ["region", "활동 지역"] ] as const).map(([name, title]) => <Field key={name} name={name} title={`${title} *`} {...(errors[name] ? { error: errors[name] } : {})}><Input {...props(name)} required maxLength={100} autoComplete={name === "name" ? "name" : "off"} className="h-12 bg-card md:text-base" /></Field>)}
        </div></section>
        <section className="border-t border-border py-8"><h2 className="mb-6 text-xl font-bold"><span className="mr-3 text-primary">02</span>케리 사용 후기</h2><div className="space-y-6">
          <Field name="quote" title="한 줄 후기 *" {...(errors['quote'] ? { error: errors['quote'] } : {})}><Textarea {...props("quote")} required maxLength={200} placeholder="케리를 사용하며 느낀 점을 한두 문장으로 적어주세요." className="min-h-24 bg-card md:text-base" /><p className="text-right text-xs text-muted-foreground">{values.quote.length} / 200</p></Field>
          <Field name="interview" title="코치님의 이야기 *" {...(errors['interview'] ? { error: errors['interview'] } : {})}><p className="text-sm leading-relaxed text-muted-foreground">어떤 레슨을 지향하시나요? 레슨·회원 관리에서 어려웠던 점과 케리에서 실제로 도움이 된 기능을 알려주세요.</p><Textarea {...props("interview")} required maxLength={3000} className="min-h-44 bg-card md:text-base" /></Field>
        </div></section>
        <section className="border-t border-border py-8"><h2 className="mb-5 text-xl font-bold"><span className="mr-3 text-primary">03</span>아카데미 소개</h2>
          <label className="flex min-h-12 cursor-pointer items-center gap-3"><input type="checkbox" checked={includeAcademy} onChange={(event) => { setIncludeAcademy(event.target.checked); setChecked(false); }} className="size-5 shrink-0 accent-primary" />아카데미도 함께 소개할게요 <span className="text-xs text-muted-foreground">선택</span></label>
          {includeAcademy && <div className="mt-5"><Field name="academyDescription" title="아카데미 소개 *" {...(errors['academyDescription'] ? { error: errors['academyDescription'] } : {})}><Textarea {...props("academyDescription")} maxLength={3000} required placeholder="레슨 종목, 시설, 공간의 특징 등을 소개해 주세요." className="min-h-36 bg-card md:text-base" /></Field><p className="mt-3 text-sm text-muted-foreground">소개 자료만으로 정식 파트너로 표시하지 않습니다. 제휴 여부는 별도로 확인합니다.</p></div>}
        </section>
        <section className="border-t border-border py-8"><h2 className="mb-3 text-xl font-bold"><span className="mr-3 text-primary">04</span>대표 사진</h2><p className="mb-5 text-sm leading-relaxed text-muted-foreground">코치님 사진을 1장 이상 선택해 주세요. 아카데미 사진도 함께 넣을 수 있습니다. JPG·PNG·WEBP, 장당 10MB 이하, 최대 5장.</p>
          <input ref={photoInput} id="photos" type="file" multiple accept="image/jpeg,image/png,image/webp" aria-label="대표 사진 선택" aria-describedby="photos-error" className="sr-only" onChange={(event) => { addPhotos(event.target.files); event.target.value = ""; }} />
          <Button type="button" variant="outline" className="h-12 w-full border-dashed" onClick={() => photoInput.current?.click()}><ImagePlus />사진 선택 ({photos.length}/5)</Button>
          {errors['photos'] && <p id="photos-error" role="alert" className="mt-2 text-sm text-destructive">{errors['photos']}</p>}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{photos.map((photo, index) => <div key={photo.url} className="relative min-w-0"><img src={photo.url} alt={`선택한 사진 ${index + 1}`} className="aspect-[4/3] w-full rounded-lg border border-border object-cover" /><Button type="button" size="icon" variant="secondary" aria-label={`사진 ${index + 1} 삭제`} className="absolute right-2 top-2 size-10" onClick={() => { URL.revokeObjectURL(photo.url); urls.current.delete(photo.url); setPhotos((previous) => previous.filter((item) => item.url !== photo.url)); setChecked(false); }}><X /></Button><p className="mt-2 truncate text-xs text-muted-foreground">{photo.file.name}</p></div>)}</div>
        </section>
        <section className="border-t border-border py-8"><h2 className="mb-5 text-xl font-bold"><span className="mr-3 text-primary">05</span>게시 동의</h2><div className="space-y-5">
          <label className="flex cursor-pointer items-start gap-3"><input id="publicationConsent" type="checkbox" checked={publicationConsent} onChange={(event) => { setPublicationConsent(event.target.checked); setChecked(false); }} className="mt-1 size-5 shrink-0 accent-primary" /><span className="text-sm leading-relaxed">이름·소속·후기·사진 및 선택한 아카데미 소개를 KERRI 공식 홈페이지에 공개하는 데 동의합니다. *</span></label>
          {errors['publicationConsent'] && <p role="alert" className="text-sm text-destructive">{errors['publicationConsent']}</p>}
          <label className="flex cursor-pointer items-start gap-3"><input id="photoConsent" type="checkbox" checked={photoConsent} onChange={(event) => { setPhotoConsent(event.target.checked); setChecked(false); }} className="mt-1 size-5 shrink-0 accent-primary" /><span className="text-sm leading-relaxed">사진과 소개 자료를 제공할 권한이 있으며, 사진에 다른 사람이 등장한다면 해당 분의 홈페이지 공개 동의를 받았습니다. *</span></label>
          {errors['photoConsent'] && <p role="alert" className="text-sm text-destructive">{errors['photoConsent']}</p>}
        </div></section>
        <div className="border-t border-border pt-6"><Button type="submit" variant="outline" className="h-12 w-full">입력 내용 확인</Button>
          {checked && <p role="status" className="mt-4 flex items-start gap-2 text-sm leading-relaxed"><Check className="mt-0.5 size-4 shrink-0 text-primary" />필수 항목을 모두 작성했습니다. 아직 제출되지 않았으며, 접수 기능 연결 전에는 전송할 수 없습니다.</p>}
          <Button type="button" disabled className="mt-3 h-12 w-full">제출하기 · 접수 준비 중</Button>
        </div>
      </form>
    </main>
  </div>;
}