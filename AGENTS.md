<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Legal document pages reuse `PolicyLayout` and its typography primitives so the terms and privacy pages retain the same presentation without duplicating layout styles.
- Privacy policy content lives in a verbatim browser-safe content module; link formatting must not alter the legal text.

- Sitemap is served by src/routes/sitemap[.]xml.ts; every route must declare staticData.sitemap, and coach profiles are included only when is_public is true (same filter as the profile page).
- Keep page-specific SEO metadata and canonical links in leaf route heads; root owns only shared defaults to prevent inherited page identity and duplicate canonicals.
- Customer-support entry points reuse ContactLink and the shared contact URL so destinations remain consistent without changing verbatim legal documents or coach lesson inquiries.
- Member page (/member) app screenshots are registered in src/components/landing/member/screens.ts; a null src renders a visible "이미지 교체 예정" placeholder, so no fake app UI is ever drawn and swapping in real captures is a one-line change.
- Homepage renewal styles are scoped to `.kerri-home`; shared shell variants are opt-in to preserve other pages.
- Homepage product sections live in `PremiumSections.tsx`; operations render one selected real capture and coach-day uses a single compact workflow across breakpoints to avoid duplicate layouts.
- Service news is supplied through `service-news.ts` and rendered only when verified, published and consented; empty collections render nothing to avoid invented credibility content.
