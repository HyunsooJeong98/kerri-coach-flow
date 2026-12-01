export type CoachStory = {
  id: string;
  name: string;
  academy: string;
  quote: string;
  interview: string;
  imageUrl: string;
  imageAlt: string;
  profileImageUrl?: string;
  videoUrl?: string;
  publicProfileUrl?: string;
  order: number;
  isPublished: boolean;
  hasPublicationConsent: boolean;
};

export type PartnerAcademy = {
  id: string;
  name: string;
  imageUrl: string;
  imageAlt: string;
  logoUrl?: string;
  region: string;
  address?: string;
  description: string;
  naverPlaceUrl?: string;
  instagramUrl?: string;
  websiteUrl?: string;
  partnershipStatus: "partner" | "customer";
  order: number;
  isPublished: boolean;
  hasPublicationConsent: boolean;
};

/**
 * 게시 동의와 공개 설정이 모두 확인된 실제 콘텐츠만 추가한다.
 * 공개 가능한 항목이 없으면 홈의 해당 영역은 렌더링하지 않는다.
 */
export const COACH_STORIES: CoachStory[] = [];
export const PARTNER_ACADEMIES: PartnerAcademy[] = [];

export function getPublicCoachStories(stories: CoachStory[]) {
  return stories
    .filter(
      (story) =>
        story.isPublished &&
        story.hasPublicationConsent &&
        Boolean(story.name && story.academy && story.quote && story.interview && story.imageUrl),
    )
    .sort((a, b) => a.order - b.order)
    .slice(0, 3);
}

export function getPublicPartnerAcademies(academies: PartnerAcademy[]) {
  return academies
    .filter(
      (academy) =>
        academy.isPublished &&
        academy.hasPublicationConsent &&
        academy.partnershipStatus === "partner" &&
        Boolean(academy.name && academy.region && academy.description && academy.imageUrl),
    )
    .sort((a, b) => a.order - b.order)
    .slice(0, 3);
}
