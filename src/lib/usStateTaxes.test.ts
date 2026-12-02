import { describe, expect, it } from "vitest";
import { stateRentLandingPages } from "./hudStateMetros";
import { hudStateRents } from "./hudStateRents";
import { publicRoutes } from "./siteConfig";
import {
  estimateStateIncomeTaxAnnual,
  estimateStateTakeHomeBreakdown,
  getStateTaxProfile,
  usStateTaxProfiles,
} from "./usStateTaxes";

describe("2026 US state income tax estimator", () => {
  it("covers all 50 states plus Washington, D.C.", () => {
    expect(Object.keys(usStateTaxProfiles)).toHaveLength(51);
    for (const s of hudStateRents) {
      expect(getStateTaxProfile(s.code)).toBeDefined();
    }
  });

  it("returns $0 wage tax for all 9 no-income-tax states", () => {
    for (const code of ["AK", "FL", "NH", "NV", "SD", "TN", "TX", "WA", "WY"]) {
      expect(estimateStateIncomeTaxAnnual(75_000, code)).toBe(0);
    }
  });

  it("computes flat and progressive state taxes accurately", () => {
    // Pennsylvania: 3.07% flat, $0 standard deduction
    expect(estimateStateIncomeTaxAnnual(100_000, "PA")).toBeCloseTo(3070, 2);
    // Texas vs California take-home on $80,000
    const tx = estimateStateTakeHomeBreakdown(80_000, "TX");
    const ca = estimateStateTakeHomeBreakdown(80_000, "CA");
    expect(tx.stateTaxMonthly).toBe(0);
    expect(ca.stateTaxMonthly).toBeGreaterThan(250);
    expect(tx.takeHomeMonthly).toBeGreaterThan(ca.takeHomeMonthly);
    // Ohio zero-tax threshold up to $26,050 + $2,400 exemption
    expect(estimateStateIncomeTaxAnnual(25_000, "OH")).toBe(0);
    expect(estimateStateIncomeTaxAnnual(60_000, "OH")).toBeGreaterThan(0);
  });
});

describe("Top-15 state & metro HUD landing pages", () => {
  it("defines 15 unique state pages all wired into publicRoutes with valid metro FMRs", () => {
    expect(stateRentLandingPages).toHaveLength(15);
    const routeSet = new Set<string>(publicRoutes.map((r) => r.path));
    const seen = new Set<string>();

    for (const statePage of stateRentLandingPages) {
      expect(seen.has(statePage.routeSlug)).toBe(false);
      seen.add(statePage.routeSlug);
      expect(routeSet.has(`/${statePage.routeSlug}`)).toBe(true);
      expect(statePage.metros.length).toBeGreaterThanOrEqual(7);

      for (const metro of statePage.metros) {
        expect(metro.pop2024).toBeGreaterThan(0);
        expect(metro.fmr0).toBeGreaterThan(500);
        expect(metro.fmr1).toBeGreaterThanOrEqual(metro.fmr0);
        expect(metro.fmr2).toBeGreaterThanOrEqual(metro.fmr1);
        expect(metro.fmr3).toBeGreaterThanOrEqual(metro.fmr2);
      }
    }
  });
});
