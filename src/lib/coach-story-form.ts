import { z } from "zod";

const shortText = z.string().trim().min(1, "내용을 입력해 주세요.").max(100, "100자 이내로 입력해 주세요.");
const longText = z.string().trim().min(1, "내용을 입력해 주세요.").max(3000, "3,000자 이내로 입력해 주세요.");
export const photoSchema = z.object({
  name: z.string().min(1).max(255),
  size: z.number().positive().max(10 * 1024 * 1024, "사진 한 장은 10MB 이하여야 합니다."),
  type: z.enum(["image/jpeg", "image/png", "image/webp"], { errorMap: () => ({ message: "JPG, PNG, WEBP 사진을 선택해 주세요." }) }),
});
export const coachStoryFormSchema = z.object({
  name: shortText,
  academy: shortText,
  region: shortText,
  quote: z.string().trim().min(1, "한 줄 후기를 입력해 주세요.").max(200),
  interview: longText,
  includeAcademy: z.boolean(),
  academyDescription: z.string().trim().max(3000),
  photos: z.array(photoSchema).min(1, "대표 사진을 한 장 이상 선택해 주세요.").max(5, "사진은 최대 5장까지 선택할 수 있습니다."),
  publicationConsent: z.boolean().refine((value) => value, "홈페이지 게시 동의가 필요합니다."),
  photoConsent: z.boolean().refine((value) => value, "사진 사용 권한과 등장인물의 동의를 확인해 주세요."),
}).superRefine((data, context) => {
  if (data.includeAcademy && !data.academyDescription) {
    context.addIssue({ code: z.ZodIssueCode.custom, path: ["academyDescription"], message: "아카데미 소개를 입력해 주세요." });
  }
});