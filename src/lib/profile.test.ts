import { describe, expect, it } from "vitest";
import { PROFILE, withYears, yearsLabel, yearsOfExperience } from "./profile";

describe("yearsOfExperience", () => {
  it("counts whole years from the career start month", () => {
    expect(yearsOfExperience(new Date(2026, 11, 17), "2022-01")).toBe(4);
    expect(yearsOfExperience(new Date(2027, 0, 1), "2022-01")).toBe(5);
  });

  it("never goes negative", () => {
    expect(yearsOfExperience(new Date(2021, 5, 1), "2022-01")).toBe(0);
  });

  it("uses the profile's career start by default", () => {
    expect(PROFILE.careerStart).toMatch(/^\d{4}-\d{2}$/);
    expect(yearsLabel(new Date(2027, 0, 1))).toBe("5+");
  });
});

describe("withYears", () => {
  it("replaces every {years} placeholder", () => {
    expect(withYears("{years} and {years}", new Date(2026, 11, 17))).toBe(
      "4+ and 4+",
    );
  });

  it("leaves no placeholder in the profile copy", () => {
    expect(withYears(PROFILE.bio.join(" "))).not.toContain("{years}");
    expect(withYears(PROFILE.summary)).not.toContain("{years}");
  });
});
