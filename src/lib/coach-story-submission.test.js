import { describe, expect, test } from "bun:test";
import { coachStorySchema, createCoachStoryRecord, MAX_PHOTO_SIZE, validatePhoto } from "./coach-story-submission";

const validInput = {
  name: "정현수",
  academy: "네오 테니스",
  sport: "테니스",
  coachingYears: "5",
  review: "레슨 후 회원에게 피드백을 전달하는 부담이 줄었고, 지난 기록을 확인하며 다음 수업을 준비할 수 있었습니다.",
  publicationConsent: true,
  privacyConsent: true,
};

describe("coach story submission rules", () => {
  test("requires a review of at least 30 characters", () => {
    expect(coachStorySchema.safeParse({ ...validInput, review: "짧은 후기" }).success).toBe(false);
    expect(coachStorySchema.safeParse(validInput).success).toBe(true);
  });

  test("limits reviews to 1,000 characters", () => {
    expect(coachStorySchema.safeParse({ ...validInput, review: "가".repeat(1001) }).success).toBe(false);
    expect(coachStorySchema.safeParse({ ...validInput, review: "가".repeat(1000) }).success).toBe(true);
  });

  test("requires explicit publication consent", () => {
    expect(coachStorySchema.safeParse({ ...validInput, publicationConsent: false }).success).toBe(false);
  });

  test("requires explicit privacy consent", () => {
    expect(coachStorySchema.safeParse({ ...validInput, privacyConsent: false }).success).toBe(false);
  });

  test("limits coaching experience to 0 through 80 years", () => {
    expect(coachStorySchema.safeParse({ ...validInput, coachingYears: "81" }).success).toBe(false);
    expect(coachStorySchema.safeParse({ ...validInput, coachingYears: "80" }).success).toBe(true);
  });

  test("stores every new story as pending review with publication consent", () => {
    const record = createCoachStoryRecord(coachStorySchema.parse(validInput), "submission/coaching-photo.jpg", null);
    expect(record.status).toBe("pending");
    expect(record.publication_consent).toBe(true);
    expect(record.coaching_years).toBe(5);
  });

  test("requires a coaching photo", () => {
    expect(validatePhoto(null, true)).not.toBeNull();
    expect(validatePhoto(null, false)).toBeNull();
  });

  test("accepts only JPG, PNG and WEBP photos", () => {
    expect(validatePhoto({ name: "coach.gif", type: "image/gif", size: 100 }, true)).not.toBeNull();
    expect(validatePhoto({ name: "coach.jpg", type: "image/jpeg", size: 100 }, true)).toBeNull();
  });

  test("limits each photo to 5MB", () => {
    expect(validatePhoto({ name: "coach.png", type: "image/png", size: MAX_PHOTO_SIZE + 1 }, true)).not.toBeNull();
    expect(validatePhoto({ name: "coach.png", type: "image/png", size: MAX_PHOTO_SIZE }, true)).toBeNull();
  });
});
