const DEFAULT_BACKEND_URL = "http://localhost:3000";

export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || DEFAULT_BACKEND_URL;

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || `${BACKEND_URL}/api`;

export type ApiSection = {
  id?: number | string;
  title?: string | null;
  description?: string | null;
  phone?: string | null;
  address?: string | null;
  email?: string | null;
  imageURL?: string | null;
  imageUrl?: string | null;
  image?: string | null;
};

export type ApiSectionGroup = {
  title?: string | null;
  pageId?: number | string;
  items?: ApiSection[];
};

export type HomePageData = {
  id: number;
  title: string;
  mainBanner?: ApiSection | null;
  whoWeAre?: ApiSection | null;
  services?: ApiSection[];
  mission?: ApiSection | null;
  groupMission?: ApiSection | null;
  homeTeamMembers?: ApiSection[];
};

export type AboutUsPageData = {
  id: number;
  title: string;
  aboutUsBanner?: ApiSection | null;
  theExpansion?: ApiSection[];
  ourValues?: ApiSection[];
  groupHistory?: ApiSection | null;
  strategicPresence?: ApiSection | null;
  singaporeLeadership?: ApiSection[];
  strategicObjectives?: ApiSection[] | ApiSectionGroup;
};

export type ContactUsPageData = {
  id: number;
  title: string;
  mainBanner?: ApiSection | null;
  contactUs?: ApiSection[];
};

export async function apiFetch<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch API data");
  }

  return response.json();
}

export function getHomePage() {
  return apiFetch<HomePageData>("/home");
}

export function getAboutUsPage() {
  return apiFetch<AboutUsPageData>("/about-us");
}

export function getContactUsPage() {
  return apiFetch<ContactUsPageData>("/contact-us");
}
