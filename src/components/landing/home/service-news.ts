export type ServiceNewsItem = {
  id: string;
  kind: "case-study" | "field-story" | "product-update";
  title: string;
  body: string;
  date: string;
  imageUrl?: string;
  imageAlt?: string;
  isPublished: boolean;
  isVerified: boolean;
  hasPublicationConsent: boolean;
};

// Only add real, approved service stories or shipped product updates.
export const SERVICE_NEWS: ServiceNewsItem[] = [];

export function getPublicServiceNews(items: ServiceNewsItem[]) {
  return items.filter((item) => item.isPublished && item.isVerified && item.hasPublicationConsent &&
    Boolean(item.title.trim() && item.body.trim() && item.date.trim()) &&
    (!item.imageUrl || Boolean(item.imageAlt?.trim())));
}