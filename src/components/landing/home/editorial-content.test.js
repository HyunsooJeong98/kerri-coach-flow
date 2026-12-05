import { expect, test } from "bun:test";
import { COACH_STORIES, getPublicCoachStories, getPublicPartnerAcademies } from "./editorial-content";

const story = {
  id: "story-1",
  name: "실제 코치",
  academy: "실제 아칵데미",
  quote: "실제 후기",
  interview: "실제 인터뷰",
  imageUrl: "https://example.com/coach.jpg",
  imageAlt: "레슨 중인 코치",
  order: 2,
  isPublished: true,
  hasPublicationConsent: true,
};

const partner = {
  id: "partner-1",
  name: "실제 파트너",
  imageUrl: "https://example.com/academy.jpg",
  imageAlt: "파트너 테니스장",
  region: "서울",
  description: "실제 시설 소개",
  partnershipStatus: "partner",
  order: 2,
  isPublished: true,
  hasPublicationConsent: true,
};

test("coach stories require both publication and consent", () => {
  expect(getPublicCoachStories([{ ...story, isPublished: false }])).toEqual([]);
  expect(getPublicCoachStories([{ ...story, hasPublicationConsent: false }])).toEqual([]);
  expect(getPublicCoachStories([story])).toHaveLength(1);
});

test("coach story without an image remains hidden", () => {
  expect(getPublicCoachStories([{ ...story, imageUrl: "" }])).toEqual([]);
});

test("approved coach testimonial is public with a real KERRI product image", () => {
  const submitted = COACH_STORIES.find((item) => item.id === "jeong-hyeonsu-neo-tennis");
  expect(submitted?.hasPublicationConsent).toBe(true);
  expect(getPublicCoachStories(COACH_STORIES).map((item) => item.id)).toContain("jeong-hyeonsu-neo-tennis");
});

test("homepage shows at most three coach stories in editorial order", () => {
  const stories = [4, 1, 3, 2].map((order) => ({ ...story, id: `story-${order}`, order }));
  expect(getPublicCoachStories(stories).map((item) => item.order)).toEqual([1, 2, 3]);
});

test("only verified partners with publication consent are visible", () => {
  expect(getPublicPartnerAcademies([{ ...partner, partnershipStatus: "customer" }])).toEqual([]);
  expect(getPublicPartnerAcademies([{ ...partner, hasPublicationConsent: false }])).toEqual([]);
  expect(getPublicPartnerAcademies([{ ...partner, isPublished: false }])).toEqual([]);
  expect(getPublicPartnerAcademies([partner])).toHaveLength(1);
});

test("homepage shows at most three partner academies in editorial order", () => {
  const partners = [4, 1, 3, 2].map((order) => ({ ...partner, id: `partner-${order}`, order }));
  expect(getPublicPartnerAcademies(partners).map((item) => item.order)).toEqual([1, 2, 3]);
});
