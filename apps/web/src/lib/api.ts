import type { ListingSummary, UserSummary } from "@coliving/shared";

import { sampleIntent, sampleListings, sampleMatches, sampleSeeker } from "./fallback-data";

const publicApiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
const internalApiUrl =
  process.env.INTERNAL_API_URL ??
  (publicApiUrl.startsWith("http") ? publicApiUrl : "http://127.0.0.1:4000");

const getApiUrl = () => (typeof window === "undefined" ? internalApiUrl : publicApiUrl);

const fetchJson = async <T>(path: string): Promise<T | null> => {
  try {
    const response = await fetch(`${getApiUrl()}${path}`, {
      cache: "no-store"
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
};

export const getListings = async () => {
  const data = await fetchJson<ListingSummary[]>("/listings");
  return data ?? sampleListings;
};

export const getListing = async (slug: string) => {
  const data = await fetchJson<(ListingSummary & { applications?: unknown[] }) | null>(`/listings/${slug}`);
  return data ?? sampleListings.find((listing) => listing.slug === slug) ?? null;
};

export const getMatches = async (userId = sampleSeeker.id) => {
  const data = await fetchJson<{
    seeker: UserSummary;
    intent: typeof sampleIntent;
    matches: typeof sampleMatches;
  }>(`/matching/seeker/${userId}`);

  return (
    data ?? {
      seeker: sampleSeeker,
      intent: sampleIntent,
      matches: sampleMatches
    }
  );
};

export const getProfile = async (userId = sampleSeeker.id) => {
  const data = await fetchJson<(UserSummary & { intent?: typeof sampleIntent }) | null>(`/users/${userId}`);
  return (
    data ?? {
      ...sampleSeeker,
      intent: sampleIntent
    }
  );
};
