import { describe, expect, it } from "vitest";
import { shouldRunDailyPriceCheck } from "@/lib/services/daily-price-check";

const timeZone = "America/New_York";
const hour = 8;

describe("shouldRunDailyPriceCheck", () => {
  it("waits until 8:00 AM Eastern", () => {
    const decision = shouldRunDailyPriceCheck({
      now: new Date("2026-11-28T12:30:00.000Z"),
      state: null,
      hour,
      timeZone,
    });
    expect(decision).toEqual({ run: false, dateKey: "2026-11-28", hour: 7 });
  });

  it("runs at 8:00 AM when today has not been checked", () => {
    const decision = shouldRunDailyPriceCheck({
      now: new Date("2026-11-28T13:05:00.000Z"),
      state: null,
      hour,
      timeZone,
    });
    expect(decision.run).toBe(true);
    expect(decision.dateKey).toBe("2026-11-28");
  });

  it("does not catch up in the afternoon", () => {
    const afternoon = shouldRunDailyPriceCheck({
      now: new Date("2026-11-28T18:20:00.000Z"),
      state: null,
      hour,
      timeZone,
    });
    expect(afternoon.run).toBe(false);
    expect(afternoon.hour).toBe(13);
  });

  it("runs once per local day", () => {
    const done = shouldRunDailyPriceCheck({
      now: new Date("2026-11-28T14:00:00.000Z"),
      state: {
        dateKey: "2026-11-28",
        status: "completed",
        startedAt: "2026-11-28T13:00:00.000Z",
      },
      hour,
      timeZone,
    });
    expect(done.run).toBe(false);

    const nextMorning = shouldRunDailyPriceCheck({
      now: new Date("2026-11-29T13:05:00.000Z"),
      state: {
        dateKey: "2026-11-28",
        status: "completed",
        startedAt: "2026-11-28T13:00:00.000Z",
      },
      hour,
      timeZone,
    });
    expect(nextMorning.run).toBe(true);
    expect(nextMorning.dateKey).toBe("2026-11-29");
  });
});
