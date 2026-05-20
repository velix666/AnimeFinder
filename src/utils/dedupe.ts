import type { ContentTitle as DedupeContentTitle } from "../types/content";
import { normalizeText } from "./normalize";

export function dedupeContent(items: DedupeContentTitle[]) {
  const byUid = new Map<string, DedupeContentTitle>();
  for (const item of items) byUid.set(item.uid, item);

  const result: DedupeContentTitle[] = [];
  const fingerprints = new Set<string>();

  for (const item of byUid.values()) {
    const title = normalizeText(item.originalTitle || item.title);
    const fp = `${item.type}:${title}:${item.year || "unknown"}`;
    if (fingerprints.has(fp)) continue;
    fingerprints.add(fp);
    result.push(item);
  }
  return result;
}