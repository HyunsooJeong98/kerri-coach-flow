import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ImagePlus, LoaderCircle, ShieldCheck, X } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ContactLink } from "@/components/landing/ContactLink";
import { Container, Footer, Nav } from "@/components/landing/shared";
import { supabase } from "@/lib/supabase";
import {
  coachStorySchema,
  createCoachStoryRecord,
  MAX_PHOTO_SIZE,
  MAX_REVIEW_LENGTH,
  validatePhoto,
  type CoachStoryInput,
} from "@/lib/coach-story-submission";

export const Route = createFileRoute("/coach-story-submit")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "코치 사용 후기 남기기 | 케리 KERRI" },
      {
        name: "description",
        content: "케리를 사용하는 코치님의 실제 경험과 사진을 볼 수 있는 후기 접수 페이지입니다. 제출된 후기는 확인 후 홈페이지에 게시됩니다.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "코치 사용 후기 남기기 | 케리 KERRI" },
      {
        property: "og:description",
        content: "케리 사용 경험과 코칭 사진을 제출해 주세요. 공개 동의를 확인한 뒤 검토 후 게시합니다.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kerri.co.kr/coach-story-submit" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "코치 사용 후기 남기기 | 케리 KERRI" },
      {
        name: "twitter:description",
        content: "케리 사용 경험과 코칭 사진을 제출해 주세요. 공개 동의를 확인한 뒤 검토 후 게시합니다.",
      },
    ],
    links: [{ rel: "canonical", href: "https://kerri.co.kr/coach-story-submit" }],
  }),
  component: CoachStorySubmit,
});

const initialValues: CoachStoryInput = {
  name: "",
  academy: "",
  sport: "테니스",
  coachingYears: "",
  review: "",
  publicationConsent: false,
  privacyConsent: false,
};

const inputClass =
  "mt-2 min-h-13 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-3 focus:ring-primary/15";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p id={id} role="alert" className="mt-2 text-sm font-medium text-destructive">{message}</p>;
}

function PhotoField({
  id,
  label,
  description,
  file,
  required = false,
  error,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  file: File | null;
  required?: boolean;
  error?: string;
  onChange: (file: File | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const selectFile = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.files?.[0] ?? null);
    event.target.value = "";
  };

  return (
    <div>
      <label htmlFor={id} className="font-semibold text-foreground">
        {label} {required ? <span className="text-primary">필수</span> : <span className="text-sm font-normal text-muted-foreground">선택</span>}
      </label>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        onChange={selectFile}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : `${id}-help`}
        className="sr-only"
      />
      {preview ? (
        <div className="relative mt-3 overflow-hidden rounded-2xl border border-border bg-muted">
          <img src={preview} alt={`${label} 미리보기`} className="h-56 w-full object-cover sm:h-72" />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute right-3 top-3 grid min-h-11 min-w-11 place-items-center rounded-full bg-background/95 text-foreground shadow-sm transition-colors hover:bg-accent"
            aria-label={`${label} 삭제`}
          >
            <X size={19} />
          </button>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-background/95 px-4 py-3 text-sm">
            <span className="truncate font-medium">{file?.name}</span>
            <button type="button" onClick={() => inputRef.current?.click()} className="shrink-0 font-semibold text-primary">바꾸기</button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-3 flex min-h-36 w-full flex-col items-center justify-center rounded-2xl border border-dashed border-primary/35 bg-cream/55 px-5 py-7 text-center transition-colors hover:bg-accent"
        >
          <ImagePlus size={26} className="text-primary" strokeWidth={1.6} />
          <span className="mt-3 font-semibold">사진 선택하기</span>
          <span id={`${id}-help`} className="mt-1 text-sm text-muted-foreground">JPG, PNG, WEBP · 최대 {MAX_PHOTO_SIZE / 1024 / 1024}MB</span>
        </button>
      )}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function CoachStorySubmit() {
  const [values, setValues] = useState<CoachStoryInput>(initialValues);
  const [coachingPhoto, setCoachingPhoto] = useState<File | null>(null);
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const update = <K extends keyof CoachStoryInput>(key: K, value: CoachStoryInput[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
    setSubmitError("");
  };

  const changePhoto = (key: "coachingPhoto" | "profilePhoto", file: File | null) => {
    if (key === "coachingPhoto") setCoachingPhoto(file);
    else setProfilePhoto(file);
    const message = validatePhoto(file, key === "coachingPhoto");
    setErrors((current) => {
      const next = { ...current };
      if (message) next[key] = message;
      else delete next[key];
      return next;
    });
    setSubmitError("");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const parsed = coachStorySchema.safeParse(values);
    const nextErrors: Record<string, string> = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
    }
    const coachingError = validatePhoto(coachingPhoto, true);
    const profileError = validatePhoto(profilePhoto, false);
    if (coachingError) nextErrors.coachingPhoto = coachingError;
    if (profileError) nextErrors.profilePhoto = profileError;

    if (!parsed.success || coachingError || profileError) {
      setErrors(nextErrors);
      setSubmitError("입력 내용을 다시 확인해 주세요.");
      window.setTimeout(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
      return;
    }

    setErrors({});
    setSubmitError("");
    setSubmitting(true);
    const data = parsed.data;
    const submissionId = crypto.randomUUID();
    const uploadedPaths: string[] = [];

    try {
      const upload = async (file: File, kind: "coaching" | "profile") => {
        const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
        const path = `${submissionId}/${kind}-${crypto.randomUUID()}.${extension}`;
        const { error } = await supabase.storage.from("coach-story-submissions").upload(path, file, {
          contentType: file.type,
          cacheControl: "3600",
          upsert: false,
        });
        if (error) throw error;
        uploadedPaths.push(path);
        return path;
      };

      const coachingPhotoPath = await upload(coachingPhoto!, "coaching");
      const profilePhotoPath = profilePhoto ? await upload(profilePhoto, "profile") : null;
      const { error } = await supabase
        .from("coach_story_submissions")
        .insert(createCoachStoryRecord(data, coachingPhotoPath, profilePhotoPath));
      if (error) throw error;
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      if (uploadedPaths.length > 0) {
        await supabase.rpc("discard_coach_story_uploads", { paths: uploadedPaths });
      }
      setSubmitError("접수를 완료하지 못했습니다. 잠시 후 다시 시도해 주세요. 작성한 내용과 사진은 그대로 남아 있습니다.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <section className="border-b border-border/50 bg-cream/55 py-12 sm:py-16 lg:py-20">
          <Container>
            <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">
              <ArrowLeft size={17} /> 홈으로 돌아가기
            </Link>
            <div className="mt-8 max-w-3xl">
              <p className="eyebrow">KERRI COACH STORIES</p>
              <h1 className="mt-4 break-keep text-[clamp(2.25rem,1.7rem+3vw,4rem)] font-extrabold leading-[1.18] tracking-[-0.045em]">
                코치님의 진솔한 경험이<br />다른 코치에게 용기가 됩니다
              </h1>
              <p className="mt-6 max-w-[42ch] break-keep text-base leading-[1.8] text-muted-foreground sm:text-lg">
                케리를 사용하며 좋았던 점과 실제로 도움이 된 부분을 자유롭게 남겨 주세요. 제출해 주신 내용을 확인한 후 홈페이지에 소개합니다.
              </p>
            </div>
          </Container>
        </section>

        <Container className="py-12 sm:py-16 lg:py-20">
          {submitted ? (
            <section className="mx-auto max-w-2xl rounded-[1.75rem] border border-primary/20 bg-card px-6 py-12 text-center shadow-[var(--shadow-soft)] sm:px-12 sm:py-16" aria-live="polite">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary"><CheckCircle2 size={32} /></span>
              <h2 className="mt-6 text-3xl font-extrabold tracking-tight">소중한 후기를 받았습니다</h2>
              <p className="mx-auto mt-4 max-w-md break-keep leading-[1.8] text-muted-foreground">
                제출해 주신 내용과 사진은 검토 후 홈페이지에 게시됩니다. 제출한다고 해서 바로 공개되지는 않습니다.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link to="/" className="btn-base btn-primary">홈으로 돌아가기 <ArrowRight size={17} /></Link>
                <button type="button" onClick={() => { setSubmitted(false); setValues(initialValues); setCoachingPhoto(null); setProfilePhoto(null); }} className="btn-base btn-ghost">다른 후기 작성하기</button>
              </div>
            </section>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
              <form noValidate onSubmit={submit} className="rounded-[1.75rem] border border-border/70 bg-card p-5 shadow-[var(--shadow-soft)] sm:p-8 lg:p-10">
                <div className="border-b border-border/70 pb-7">
                  <p className="text-sm font-bold text-primary">01. 기본 정보</p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight">코치님을 소개해 주세요</h2>
                </div>
                <div className="mt-7 grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="font-semibold">성함 <span className="text-primary">필수</span></label>
                    <input id="name" name="name" autoComplete="name" maxLength={40} value={values.name} onChange={(e) => update("name", e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={inputClass} placeholder="실명을 입력해 주세요" />
                    <FieldError id="name-error" message={errors.name} />
                  </div>
                  <div>
                    <label htmlFor="academy" className="font-semibold">소속 아침데미 <span className="text-primary">필수</span></label>
                    <input id="academy" name="academy" autoComplete="organization" maxLength={100} value={values.academy} onChange={(e) => update("academy", e.target.value)} aria-invalid={Boolean(errors.academy)} aria-describedby={errors.academy ? "academy-error" : undefined} className={inputClass} placeholder="예: 네오 테니스" />
                    <FieldError id="academy-error" message={errors.academy} />
                  </div>
                  <div>
                    <label htmlFor="sport" className="font-semibold">지도 종목 <span className="text-sm font-normal text-muted-foreground">선택</span></label>
                    <input id="sport" name="sport" maxLength={50} value={values.sport} onChange={(e) => update("sport", e.target.value)} aria-invalid={Boolean(errors.sport)} aria-describedby={errors.sport ? "sport-error" : undefined} className={inputClass} />
                    <FieldError id="sport-error" message={errors.sport} />
                  </div>
                  <div>
                    <label htmlFor="coachingYears" className="font-semibold">지도 경력 <span className="text-sm font-normal text-muted-foreground">선택</span></label>
                    <div className="relative">
                      <input id="coachingYears" name="coachingYears" type="number" inputMode="numeric" min={0} max={80} step={1} value={values.coachingYears} onChange={(e) => update("coachingYears", e.target.value)} aria-invalid={Boolean(errors.coachingYears)} aria-describedby={errors.coachingYears ? "coachingYears-error" : undefined} className={`${inputClass} pr-12`} placeholder="5" />
                      <span className="pointer-events-none absolute bottom-4 right-4 text-sm text-muted-foreground">년</span>
                    </div>
                    <FieldError id="coachingYears-error" message={errors.coachingYears} />
                  </div>
                </div>

                <div className="mt-10 border-b border-border/70 pb-7">
                  <p className="text-sm font-bold text-primary">02. 사용 후기</p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight">실제 경험을 들려주세요</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">좋았던 점, 업무에 실제로 도움이 된 부분을 3~5문장으로 작성해 주세요.</p>
                </div>
                <div className="mt-7">
                  <label htmlFor="review" className="font-semibold">후기 내용 <span className="text-primary">필수</span></label>
                  <textarea id="review" name="review" rows={8} maxLength={MAX_REVIEW_LENGTH} value={values.review} onChange={(e) => update("review", e.target.value)} aria-invalid={Boolean(errors.review)} aria-describedby={`review-count${errors.review ? " review-error" : ""}`} className={`${inputClass} resize-y py-4 leading-7`} placeholder="레슨 후 피드백, 회원 관리, 일정 관리 등 케리를 사용하며 달라진 점을 자유롭게 적어 주세요." />
                  <div className="mt-2 flex items-start justify-between gap-4 text-sm">
                    <FieldError id="review-error" message={errors.review} />
                    <span id="review-count" className="ml-auto shrink-0 tabular-nums text-muted-foreground">{values.review.length.toLocaleString()} / {MAX_REVIEW_LENGTH.toLocaleString()}자</span>
                  </div>
                </div>

                <div className="mt-10 border-b border-border/70 pb-7">
                  <p className="text-sm font-bold text-primary">03. 사진</p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight">코칭 중인 모습을 보여주세요</h2>
                </div>
                <div className="mt-7 grid gap-8">
                  <PhotoField id="coachingPhoto" label="레슨 또는 코칭 중인 사진" description="홈페이지 후기 카드에 사용할 가로 사진이면 더 좋습니다." file={coachingPhoto} required error={errors.coachingPhoto} onChange={(file) => changePhoto("coachingPhoto", file)} />
                  <PhotoField id="profilePhoto" label="프로필 사진" description="인터뷰에 함께 사용할 수 있는 정면 사진입니다." file={profilePhoto} error={errors.profilePhoto} onChange={(file) => changePhoto("profilePhoto", file)} />
                </div>

                <div className="mt-10 space-y-4 rounded-2xl bg-cream/70 p-5 sm:p-6">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input type="checkbox" checked={values.publicationConsent} onChange={(e) => update("publicationConsent", e.target.checked)} aria-invalid={Boolean(errors.publicationConsent)} aria-describedby={errors.publicationConsent ? "publicationConsent-error" : undefined} className="mt-1 h-5 w-5 shrink-0 accent-primary" />
                    <span className="text-sm leading-6"><strong>홈페이지 공개에 동의합니다. <span className="text-primary">필수</span></strong><br /><span className="text-muted-foreground">작성한 후기, 성함, 소속 및 사진을 KERRI 공식 홈페이지에 공개하는 것에 동의합니다. 공개 동의는 언제든 철회할 수 있습니다.</span></span>
                  </label>
                  <FieldError id="publicationConsent-error" message={errors.publicationConsent} />
                  <div className="border-t border-border/60" />
                  <label className="flex cursor-pointer items-start gap-3">
                    <input type="checkbox" checked={values.privacyConsent} onChange={(e) => update("privacyConsent", e.target.checked)} aria-invalid={Boolean(errors.privacyConsent)} aria-describedby={errors.privacyConsent ? "privacyConsent-error" : undefined} className="mt-1 h-5 w-5 shrink-0 accent-primary" />
                    <span className="text-sm leading-6"><strong>개인정보 수집·이용에 동의합니다. <span className="text-primary">필수</span></strong><br /><span className="text-muted-foreground">제출 정보는 후기 검토와 홈페이지 게시, 공개 동의 철회 요청 처리를 위해 사용됩니다. </span><Link to="/privacy" search={{ service: "coach" }} target="_blank" className="font-semibold text-primary underline underline-offset-4">개인정보처리방침 보기</Link></span>
                  </label>
                  <FieldError id="privacyConsent-error" message={errors.privacyConsent} />
                </div>

                {submitError && <p role="alert" className="mt-6 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium leading-6 text-destructive">{submitError}</p>}
                <button type="submit" disabled={submitting} className="btn-base btn-primary mt-7 min-h-[54px] w-full disabled:cursor-not-allowed disabled:opacity-60">
                  {submitting ? <><LoaderCircle size={19} className="animate-spin" /> 사진과 후기를 안전하게 접수하는 중</> : <>후기 제출하기 <ArrowRight size={18} /></>}
                </button>
                <p className="mt-3 text-center text-sm leading-6 text-muted-foreground">제출 후 바로 공개되지 않으며, 내용 확인 후 게시됩니다.</p>
              </form>

              <aside className="space-y-5 lg:sticky lg:top-24">
                <div className="rounded-2xl border border-border/70 bg-cream/60 p-6">
                  <ShieldCheck size={25} className="text-primary" strokeWidth={1.6} />
                  <h2 className="mt-4 text-lg font-bold">검토 후 게시합니다</h2>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
                    {["제출된 후기는 검토 전까지 비공개입니다.", "사진은 비공개 저장소에 보관합니다.", "실제 작성자와 내용을 확인한 뒤 소개합니다."].map((item) => <li key={item} className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-primary" />{item}</li>)}
                  </ul>
                </div>
                <p className="break-keep px-1 text-sm leading-7 text-muted-foreground">공개 동의를 철회하거나 제출 내용을 수정하고 싶다면 <ContactLink className="font-semibold text-primary">케리 카카오톡 채널</ContactLink>로 알려 주세요.</p>
              </aside>
            </div>
          )}
        </Container>
      </main>
      <Footer />
    </div>
  );
}
