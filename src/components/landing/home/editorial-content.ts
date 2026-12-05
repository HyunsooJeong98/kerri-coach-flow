import appReportSummary from "@/assets/app-report-summary.png.asset.json";

export type CoachStory = {
  id: string;
  name: string;
  academy: string;
  quote: string;
  interview: string;
  imageUrl: string;
  imageAlt: string;
  imageFit?: "contain" | "cover";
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
export const COACH_STORIES: CoachStory[] = [
  {
    id: "jeong-hyeonsu-neo-tennis",
    name: "정현수",
    academy: "네오 테니스",
    quote: "레슨이 끝나고 회원들에게 따로 피드백을 보내주는 게 생각보다 번거로웠는데, 케리를 사용하면서 그 부담이 많이 줄었습니다.",
    interview: "레슨이 끝나고 회원들에게 따로 피드백을 보내주는 게 생각보다 번거로웠는데, 케리를 사용하면서 그 부담이 많이 줄었습니다. 지난 레슨 내용을 확인하고 다음 수업을 준비할 수 있다는 점도 좋았습니다. 회원들에게 조금 더 체계적인 코칭을 제공할 수 있는 것 같습니다",
    imageUrl: appReportSummary.url,
    imageAlt: "KERRI 앱의 실제 AI 레슨 기록 화면 — 코치 인물 사진이 아닌 제품 화면",
    imageFit: "contain",
    order: 1,
    isPublished: true,
    hasPublicationConsent: true,
  },
];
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
