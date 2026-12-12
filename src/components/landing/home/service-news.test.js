import { expect, test } from "bun:test";
import { getPublicServiceNews } from "./service-news";

const item = { id: "test", kind: "product-update", title: "Confirmed update", body: "Supplied content", date: "2026-12-12", isPublished: true, isVerified: true, hasPublicationConsent: true };

test("unprovided service stories remain hidden", () => {
  expect(getPublicServiceNews([])).toEqual([]);
  expect(getPublicServiceNews([{ ...item, body: "" }])).toEqual([]);
});
test("only verified, published and consented service content is displayed", () => {
  for (const flag of ["isPublished", "isVerified", "hasPublicationConsent"]) {
    expect(getPublicServiceNews([{ ...item, [flag]: false }])).toEqual([]);
  }
  expect(getPublicServiceNews([item])).toEqual([item]);
});
test("field photos require supplied descriptions", () => {
  expect(getPublicServiceNews([{ ...item, imageUrl: "https://example.com/field.jpg" }])).toEqual([]);
  expect(getPublicServiceNews([{ ...item, imageUrl: "https://example.com/field.jpg", imageAlt: "Actual coaching field" }])).toHaveLength(1);
});