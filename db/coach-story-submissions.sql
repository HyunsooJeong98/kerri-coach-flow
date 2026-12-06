-- Existing KERRI Supabase: reviewed coach testimonial submissions.
-- Apply through the Supabase Management API or SQL editor. The private
-- coach-story-submissions bucket must be created through Supabase Storage,
-- with a 5MB file limit and JPEG/PNG/WEBP MIME types, before accepting uploads.

create table if not exists public.coach_story_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  academy text not null,
  sport text,
  coaching_years smallint,
  review text not null,
  coaching_photo_path text not null,
  profile_photo_path text,
  publication_consent boolean not null,
  privacy_consent boolean not null,
  status text not null default 'pending',
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  constraint coach_story_name_length check (char_length(btrim(name)) between 2 and 40),
  constraint coach_story_academy_length check (char_length(btrim(academy)) between 2 and 100),
  constraint coach_story_sport_length check (sport is null or char_length(btrim(sport)) <= 50),
  constraint coach_story_experience_range check (coaching_years is null or coaching_years between 0 and 80),
  constraint coach_story_review_length check (char_length(btrim(review)) between 30 and 1000),
  constraint coach_story_photo_paths check (
    coaching_photo_path ~ '^[0-9a-f-]{36}/coaching-[0-9a-f-]{36}\.(jpg|jpeg|png|webp)$'
    and (profile_photo_path is null or profile_photo_path ~ '^[0-9a-f-]{36}/profile-[0-9a-f-]{36}\.(jpg|jpeg|png|webp)$')
  ),
  constraint coach_story_publication_consent check (publication_consent = true),
  constraint coach_story_privacy_consent check (privacy_consent = true),
  constraint coach_story_status check (status in ('pending', 'approved', 'rejected', 'withdrawn'))
);

grant insert on public.coach_story_submissions to anon;
grant all on public.coach_story_submissions to service_role;

alter table public.coach_story_submissions enable row level security;

-- Best-effort cleanup after a failed submission. Only unreferenced, correctly
-- shaped paths in the dedicated private bucket can be discarded anonymously.
create or replace function public.discard_coach_story_uploads(paths text[])
returns void
language plpgsql
security definer
set search_path = public, storage
as $$
begin
  if paths is null or cardinality(paths) > 2 then
    return;
  end if;

  delete from storage.objects as object
  using unnest(paths) as supplied(path)
  where object.bucket_id = 'coach-story-submissions'
    and object.name = supplied.path
    and supplied.path ~ '^[0-9a-f-]{36}/(coaching|profile)-[0-9a-f-]{36}\.(jpg|jpeg|png|webp)$'
    and not exists (
      select 1 from public.coach_story_submissions as submission
      where submission.coaching_photo_path = supplied.path
        or submission.profile_photo_path = supplied.path
    );
end;
$$;

revoke all on function public.discard_coach_story_uploads(text[]) from public;
grant execute on function public.discard_coach_story_uploads(text[]) to anon;
grant execute on function public.discard_coach_story_uploads(text[]) to service_role;

create policy "Anyone can submit a pending coach story"
on public.coach_story_submissions
for insert
to anon
with check (
  status = 'pending'
  and publication_consent = true
  and privacy_consent = true
  and reviewed_at is null
);

-- Apply after creating the private bucket through the Storage API.
create policy "Anyone can attach photos to a coach story"
on storage.objects
for insert
to anon
with check (
  bucket_id = 'coach-story-submissions'
  and (storage.foldername(name))[1] ~ '^[0-9a-f-]{36}$'
  and (storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp')
);

