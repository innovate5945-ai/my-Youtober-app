"use server";

import {
  DEFAULT_ALERT_RULE,
  MOCK_REVIEWS,
  MOCK_TRADES,
  calculateDashboardStats,
  estimateMonthlyCost,
  evaluateAlertRule,
  generateReviewMock,
  getWeeklyReport,
  loginWithMockCredentials,
  processCsvUploadMock,
  type AlertRule,
} from "@/lib/mvp-workflow";

export async function loginAction(
  email: string,
  password: string
): Promise<ReturnType<typeof loginWithMockCredentials>> {
  return loginWithMockCredentials(email, password);
}

export async function uploadTradesAction(
  fileName: string
): Promise<ReturnType<typeof processCsvUploadMock>> {
  return processCsvUploadMock(fileName);
}

export async function listTradesAction(): Promise<typeof MOCK_TRADES> {
  return MOCK_TRADES.map((trade) => ({ ...trade }));
}

export async function saveAlertRuleAction(
  values: Pick<AlertRule, "lossThresholdPct" | "tradeCountCap">
): Promise<AlertRule> {
  return {
    ...DEFAULT_ALERT_RULE,
    lossThresholdPct: values.lossThresholdPct,
    tradeCountCap: values.tradeCountCap,
  };
}

export async function getAlertStatusAction(): Promise<
  ReturnType<typeof evaluateAlertRule>
> {
  return evaluateAlertRule(DEFAULT_ALERT_RULE, MOCK_TRADES);
}

export async function getDashboardStatsAction(): Promise<
  ReturnType<typeof calculateDashboardStats>
> {
  return calculateDashboardStats(MOCK_TRADES);
}

export async function getWeeklyReportAction(): Promise<
  ReturnType<typeof getWeeklyReport>
> {
  return getWeeklyReport(MOCK_TRADES);
}

export async function listReviewsAction(): Promise<typeof MOCK_REVIEWS> {
  return MOCK_REVIEWS.map((review) => ({
    ...review,
    insights: [...review.insights],
  }));
}

export async function generateReviewAction(): Promise<
  ReturnType<typeof generateReviewMock>
> {
  return generateReviewMock(MOCK_TRADES);
}

export async function getCostEstimateAction(): Promise<
  ReturnType<typeof estimateMonthlyCost>
> {
  return estimateMonthlyCost();
}
