import { expect, test } from "bun:test";
import { coachStoryFormSchema } from "./coach-story-form";

const entry = {
  name: "김코치", academy: "테니스 아카데미", region: "서울",
  quote: "레슨 기록을 회원과 나눌 수 있어 좋습니다.", interview: "실제 사용 경험입니다.",
  includeAcademy: true, academyDescription: "개인 레슨을 진행합니다.",
  photos: [{ name: "coach.png", size: 1000, type: "image/png" }],
  publicationConsent: true, photoConsent: true,
};
test("coach review, academy, photos and consent can be validated together", () => {
  expect(coachStoryFormSchema.safeParse(entry).success).toBe(true);
});
test("publication requires explicit consent", () => {
  expect(coachStoryFormSchema.safeParse({ ...entry, publicationConsent: false }).success).toBe(false);
});
test("photos require confirmation of usage rights and other people's consent", () => {
  expect(coachStoryFormSchema.safeParse({ ...entry, photoConsent: false }).success).toBe(false);
});
test("academy introduction is required only when included", () => {
  expect(coachStoryFormSchema.safeParse({ ...entry, academyDescription: "" }).success).toBe(false);
  expect(coachStoryFormSchema.safeParse({ ...entry, includeAcademy: false, academyDescription: "" }).success).toBe(true);
});