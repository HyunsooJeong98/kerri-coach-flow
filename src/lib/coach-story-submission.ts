import { z } from "zod";

export const MAX_REVIEW_LENGTH = 1000;
export const MAX_PHOTO_SIZE = 5 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

export const coachStorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "성함을 2자 이상 입력해 주세요.")
    .max(40, "성함은 40자 이하로 입력해 주세요."),
  academy: z
    .string()
    .trim()
    .min(2, "소속 아침데미를 2자 이상 입력해 주세요.")
    .max(100, "소속 아침데미는 100자 이하로 입력해 주세요."),
  sport: z.string().trim().max(50, "지도 종목은 50자 이하로 입력해 주세요."),
  coachingYears: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || (/^\d{1,2}$/.test(value) && Number(value) <= 80),
      "지도 경력은 0~80 사이의 숫자로 입력해 주세요.",
    ),
  review: z
    .string()
    .trim()
    .min(30, "실제 경험을 30자 이상 작성해 주세요.")
    .max(MAX_REVIEW_LENGTH, "후기는 1,000자 이하로 작성해 주세요."),
  publicationConsent: z.boolean().refine((value) => value, "홈페이지 공개 동의가 필요합니다."),
  privacyConsent: z.boolean().refine((value) => value, "개인정보 수집·이용 동의가 필요합니다."),
});

export type CoachStoryInput = z.input<typeof coachStorySchema>;
export type CoachStoryValues = z.output<typeof coachStorySchema>;

export function createCoachStoryRecord(
  data: CoachStoryValues,
  coachingPhotoPath: string,
  profilePhotoPath: string | null,
) {
  return {
    name: data.name,
    academy: data.academy,
    sport: data.sport || null,
    coaching_years: data.coachingYears === "" ? null : Number(data.coachingYears),
    review: data.review,
    coaching_photo_path: coachingPhotoPath,
    profile_photo_path: profilePhotoPath,
    publication_consent: data.publicationConsent,
    privacy_consent: data.privacyConsent,
    status: "pending" as const,
  };
}

export type PhotoLike = {
  name: string;
  type: string;
  size: number;
};

export function validatePhoto(file: PhotoLike | null, required: boolean): string | null {
  if (!file) return required ? "레슨 또는 코칭 중인 사진을 첨부해 주세요." : null;
  if (!PHOTO_TYPES.includes(file.type as (typeof PHOTO_TYPES)[number])) {
    return "JPG, PNG, WEBP 형식의 사진만 첨부할 수 있습니다.";
  }
  if (file.size <= 0) return "비어 있지 않은 사진 파일을 선택해 주세요.";
  if (file.size > MAX_PHOTO_SIZE) return "사진은 5MB 이하 파일만 첨부할 수 있습니다.";
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (!extension || !["jpg", "jpeg", "png", "webp"].includes(extension)) {
    return "파일 확장자가 JPG, PNG, WEBP인지 확인해 주세요.";
  }
  return null;
}
