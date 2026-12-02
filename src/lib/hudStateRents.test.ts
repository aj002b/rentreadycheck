import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  affordableStatesForRentCap,
  getStateFmr,
  HUD_FMR_CSV_PATH,
  hudStateRents,
  incomeNeededForFmr,
  statesNearRent,
  statesSortedByFmr,
  usNationalHudFmr,
} from "./hudStateRents";
import { publicRoutes } from "./siteConfig";

describe("FY 2027 HUD state Fair Market Rents dataset", () => {
  it("contains all 50 US states plus Washington, D.C. with unique codes", () => {
    expect(hudStateRents).toHaveLength(51);
    const codes = new Set(hudStateRents.map((s) => s.code));
    expect(codes.size).toBe(51);
    expect(codes.has("DC")).toBe(true);
    expect(codes.has("CA")).toBe(true);
    expect(codes.has("WV")).toBe(true);
  });

  it("has positive, monotonically non-decreasing bedroom FMRs for every state and nationally", () => {
    for (const s of hudStateRents) {
      expect(s.pop2024).toBeGreaterThan(0);
      expect(s.fmr0).toBeGreaterThan(500);
      expect(s.fmr1).toBeGreaterThanOrEqual(s.fmr0);
      expect(s.fmr2).toBeGreaterThanOrEqual(s.fmr1);
      expect(s.fmr3).toBeGreaterThanOrEqual(s.fmr2);
      expect(s.fmr4).toBeGreaterThanOrEqual(s.fmr3);
      expect(s.highestArea1Br).toBeGreaterThanOrEqual(s.lowestArea1Br);
    }

    expect(usNationalHudFmr.pop2024).toBeGreaterThan(300_000_000);
    expect(usNationalHudFmr.fmr1).toBe(1478);
    expect(usNationalHudFmr.fmr2).toBe(1761);
  });

  it("computes 3x, 30%, and 2.5x required incomes accurately", () => {
    const threeX = incomeNeededForFmr(1478, "3x");
    expect(threeX.monthly).toBe(4434);
    expect(threeX.annual).toBe(53208);
    expect(threeX.hourly).toBeCloseTo(53208 / 2080, 4);

    const thirty = incomeNeededForFmr(1478, "30%");
    expect(Math.round(thirty.annual)).toBe(59120);

    const twoHalf = incomeNeededForFmr(1478, "2.5x");
    expect(twoHalf.annual).toBe(1478 * 30);
  });

  it("identifies affordable states and nearest states consistently", () => {
    const sorted = statesSortedByFmr(1);
    expect(sorted[0].code).toBe("WV");
    expect(sorted[sorted.length - 1].code).toBe("DC");

    const low = affordableStatesForRentCap(800, 1);
    expect(low.affordable).toHaveLength(0);
    expect(low.unaffordable).toHaveLength(51);

    const mid = affordableStatesForRentCap(1500, 1);
    expect(mid.affordable.length + mid.unaffordable.length).toBe(51);
    expect(mid.affordable.every((s) => getStateFmr(s, 1) <= 1500)).toBe(true);
    expect(mid.unaffordable.every((s) => getStateFmr(s, 1) > 1500)).toBe(true);

    const high = affordableStatesForRentCap(2500, 1);
    expect(high.affordable).toHaveLength(51);

    const near1500 = statesNearRent(1500, 1, 4);
    expect(near1500).toHaveLength(4);
    expect(Math.abs(near1500[0].fmr1 - 1500)).toBeLessThanOrEqual(Math.abs(near1500[1].fmr1 - 1500));
  });

  it("is wired into publicRoutes and ships the downloadable CSV in public/", () => {
    expect(publicRoutes.some((r) => r.path === "/income-needed-to-rent-by-state")).toBe(true);

    const csvAbsolute = path.join(process.cwd(), "public", HUD_FMR_CSV_PATH.replace(/^\/+/, ""));
    expect(fs.existsSync(csvAbsolute)).toBe(true);
    const lines = fs.readFileSync(csvAbsolute, "utf8").trim().split(/\r?\n/);
    expect(lines).toHaveLength(52); // 1 header + 51 states + DC
    expect(lines[0]).toContain("fmr_1br_monthly");
  });
});
