import { BACKEND_URL } from "./api";

export function backendMediaUrl(source?: string | null, fallback = "") {
  const value = source?.trim();

  if (!value) {
    return fallback;
  }

  if (/^(https?:|data:|blob:)/i.test(value)) {
    return value;
  }

  const normalizedPath = value.startsWith("/") ? value : `/${value}`;
  return `${BACKEND_URL}${normalizedPath}`;
}

export const mediaUrl = backendMediaUrl;
