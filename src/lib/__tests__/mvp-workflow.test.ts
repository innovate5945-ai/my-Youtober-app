import {
  DEFAULT_ALERT_RULE,
  MOCK_TRADES,
  calculateDashboardStats,
  estimateMonthlyCost,
  evaluateAlertRule,
  generateReviewMock,
  loginWithMockCredentials,
  processCsvUploadMock,
} from "@/lib/mvp-workflow";

describe("MVP mock workflow", () => {
  it("validates auth credentials through the mock boundary", () => {
    expect(loginWithMockCredentials("demo@youtober.local", "demo1234")).toMatchObject({
      ok: true,
    });

    expect(loginWithMockCredentials("invalid", "123")).toMatchObject({
      ok: false,
    });
  });

  it("processes CSV upload success and duplicate paths", () => {
    expect(processCsvUploadMock("trades.csv")).toMatchObject({
      accepted: true,
      insertedCount: MOCK_TRADES.length,
    });

    expect(processCsvUploadMock("duplicate-trades.csv")).toMatchObject({
      accepted: false,
      duplicate: true,
    });
  });

  it("calculates dashboard stats and alert cooldown state", () => {
    const stats = calculateDashboardStats(MOCK_TRADES);
    const alertStatus = evaluateAlertRule(DEFAULT_ALERT_RULE, MOCK_TRADES);

    expect(stats.tradeCount).toBe(MOCK_TRADES.length);
    expect(stats.winRatePct).toBeGreaterThan(0);
    expect(alertStatus.log).not.toBeNull();
    expect(alertStatus.remainingCooldownMinutes).toBe(
      DEFAULT_ALERT_RULE.cooldownMinutes
    );
  });

  it("generates review and keeps monthly infrastructure cost within target", () => {
    const review = generateReviewMock(MOCK_TRADES);
    const cost = estimateMonthlyCost();

    expect(review.insights).toHaveLength(3);
    expect(review.summary).toContain("mock Gemini");
    expect(cost).toMatchObject({
      totalUsd: 45,
      withinBudget: true,
    });
  });
});
