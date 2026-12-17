import profileData from "@/data/profile.json";
import { Profile } from "@/types";

/** Who I am, as one source of truth for the hero, metadata, JSON-LD and terminal. */
export const PROFILE = profileData as Profile;

/**
 * When this build ran. Set in `next.config.ts`, so the server-rendered HTML
 * and the first client render agree on it (no hydration mismatch).
 */
export const BUILD_DATE = new Date(process.env.BUILD_DATE ?? Date.now());

/** Whole years between `careerStart` ("YYYY-MM") and `now`. */
export function yearsOfExperience(
  now: Date = BUILD_DATE,
  careerStart: string = PROFILE.careerStart,
): number {
  const [startYear, startMonth] = careerStart.split("-").map(Number);
  const months =
    (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth);
  return Math.max(0, Math.floor(months / 12));
}

/** "4+" style label used across the site. */
export const yearsLabel = (now?: Date) => `${yearsOfExperience(now)}+`;

/** Replaces `{years}` in profile copy with the label for `now`. */
export const withYears = (text: string, now?: Date) =>
  text.replaceAll("{years}", yearsLabel(now));
