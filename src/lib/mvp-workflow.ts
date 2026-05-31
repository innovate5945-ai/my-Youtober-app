export type TradeSide = "buy" | "sell";

export interface UserProfile {
  id: string;
  email: string;
  createdAt: string;
}

export interface Account {
  id: string;
  userId: string;
  broker: "korea-investment" | "toss";
  status: "active" | "paused";
  createdAt: string;
}

export interface Trade {
  id: string;
  userId: string;
  accountId: string;
  tradedAt: string;
  symbol: string;
  side: TradeSide;
  quantity: number;
  price: number;
  pnl: number;
  sourceFileHash: string;
}

export interface AlertRule {
  id: string;
  userId: string;
  lossThresholdPct: number;
  tradeCountCap: number;
  cooldownMinutes: number;
  active: boolean;
}

export interface AlertLog {
  id: string;
  ruleId: string;
  triggeredAt: string;
  reason: string;
  cooldownEndsAt: string;
}

export interface TradeReview {
  id: string;
  userId: string;
  date: string;
  title: string;
  summary: string;
  insights: string[];
  riskScore: number;
}

export interface DashboardStats {
  winRatePct: number;
  maxDrawdownPct: number;
  tradeCount: number;
  totalPnl: number;
  impulsiveTradeCount: number;
}

export interface CsvUploadResult {
  accepted: boolean;
  insertedCount: number;
  duplicate: boolean;
  message: string;
  trades: Trade[];
}

export const MOCK_USER: UserProfile = {
  id: "user_demo_001",
  email: "demo@youtober.local",
  createdAt: "2026-05-28T09:00:00.000Z",
};

export const MOCK_ACCOUNT: Account = {
  id: "account_demo_001",
  userId: MOCK_USER.id,
  broker: "korea-investment",
  status: "active",
  createdAt: "2026-05-28T09:05:00.000Z",
};

export const MOCK_TRADES: Trade[] = [
  {
    id: "trade_001",
    userId: MOCK_USER.id,
    accountId: MOCK_ACCOUNT.id,
    tradedAt: "2026-05-25T09:20:00.000Z",
    symbol: "삼성전자",
    side: "buy",
    quantity: 10,
    price: 78100,
    pnl: 42000,
    sourceFileHash: "sample_hash_20260525",
  },
  {
    id: "trade_002",
    userId: MOCK_USER.id,
    accountId: MOCK_ACCOUNT.id,
    tradedAt: "2026-05-25T10:12:00.000Z",
    symbol: "SK하이닉스",
    side: "sell",
    quantity: 4,
    price: 183500,
    pnl: -68000,
    sourceFileHash: "sample_hash_20260525",
  },
  {
    id: "trade_003",
    userId: MOCK_USER.id,
    accountId: MOCK_ACCOUNT.id,
    tradedAt: "2026-05-26T14:31:00.000Z",
    symbol: "NAVER",
    side: "buy",
    quantity: 3,
    price: 196000,
    pnl: -115000,
    sourceFileHash: "sample_hash_20260526",
  },
  {
    id: "trade_004",
    userId: MOCK_USER.id,
    accountId: MOCK_ACCOUNT.id,
    tradedAt: "2026-05-27T11:05:00.000Z",
    symbol: "현대차",
    side: "sell",
    quantity: 2,
    price: 254000,
    pnl: 83000,
    sourceFileHash: "sample_hash_20260527",
  },
  {
    id: "trade_005",
    userId: MOCK_USER.id,
    accountId: MOCK_ACCOUNT.id,
    tradedAt: "2026-05-27T13:42:00.000Z",
    symbol: "카카오",
    side: "buy",
    quantity: 12,
    price: 52700,
    pnl: -54000,
    sourceFileHash: "sample_hash_20260527",
  },
];

export const DEFAULT_ALERT_RULE: AlertRule = {
  id: "alert_rule_demo_001",
  userId: MOCK_USER.id,
  lossThresholdPct: 5,
  tradeCountCap: 5,
  cooldownMinutes: 30,
  active: true,
};

export const MOCK_REVIEWS: TradeReview[] = [
  {
    id: "review_20260527",
    userId: MOCK_USER.id,
    date: "2026-05-27",
    title: "손실 회복 조급함 점검",
    summary:
      "오전 수익 이후 오후 진입에서 손절 기준이 늦어졌습니다. 다음 거래 전 진입 근거를 한 줄로 기록하세요.",
    insights: [
      "수익 직후 포지션 크기가 커지는 경향이 있습니다.",
      "손실 종목의 재진입 간격이 20분 미만으로 짧습니다.",
      "당일 누적 손익을 보며 거래를 멈추는 규칙이 필요합니다.",
    ],
    riskScore: 72,
  },
  {
    id: "review_20260526",
    userId: MOCK_USER.id,
    date: "2026-05-26",
    title: "추격 매수 구간 복기",
    summary:
      "가격 급등 이후 늦은 진입이 손실로 이어졌습니다. 변동성 확대 구간에서는 주문 전 3분 대기를 적용하세요.",
    insights: [
      "뉴스 반응 매매에서 진입 시점이 늦었습니다.",
      "계획된 손절선을 장중에 변경했습니다.",
      "다음 매매에서는 거래 횟수 상한을 먼저 확인해야 합니다.",
    ],
    riskScore: 81,
  },
];

export function loginWithMockCredentials(
  email: string,
  password: string
): { ok: boolean; user?: UserProfile; message: string } {
  if (!email.includes("@") || password.length < 6) {
    return {
      ok: false,
      message: "이메일 형식과 6자 이상 비밀번호를 확인하세요.",
    };
  }

  return {
    ok: true,
    user: { ...MOCK_USER, email },
    message: "mock 세션이 생성되었습니다.",
  };
}

export function processCsvUploadMock(fileName: string): CsvUploadResult {
  const isCsv = fileName.toLowerCase().endsWith(".csv");
  if (!isCsv) {
    return {
      accepted: false,
      insertedCount: 0,
      duplicate: false,
      message: "CSV 파일만 업로드할 수 있습니다.",
      trades: [],
    };
  }

  const duplicate = fileName.toLowerCase().includes("duplicate");
  return {
    accepted: !duplicate,
    insertedCount: duplicate ? 0 : MOCK_TRADES.length,
    duplicate,
    message: duplicate
      ? "이미 업로드된 파일 해시입니다."
      : "샘플 매매 내역을 mock DB에 적재했습니다.",
    trades: duplicate ? [] : MOCK_TRADES.map((trade) => ({ ...trade })),
  };
}

export function calculateDashboardStats(trades: Trade[]): DashboardStats {
  const wins = trades.filter((trade) => trade.pnl > 0).length;
  const totalPnl = trades.reduce((sum, trade) => sum + trade.pnl, 0);
  const losses = trades.filter((trade) => trade.pnl < 0);
  const worstLoss = losses.reduce(
    (worst, trade) => Math.min(worst, trade.pnl),
    0
  );

  return {
    winRatePct: trades.length === 0 ? 0 : Math.round((wins / trades.length) * 100),
    maxDrawdownPct: Math.min(30, Math.round(Math.abs(worstLoss) / 10000)),
    tradeCount: trades.length,
    totalPnl,
    impulsiveTradeCount: trades.filter((trade) => trade.pnl < -50000).length,
  };
}

export function evaluateAlertRule(
  rule: AlertRule,
  trades: Trade[]
): { log: AlertLog | null; remainingCooldownMinutes: number } {
  const stats = calculateDashboardStats(trades);
  const shouldTrigger =
    rule.active &&
    (stats.maxDrawdownPct >= rule.lossThresholdPct ||
      stats.tradeCount >= rule.tradeCountCap);

  if (!shouldTrigger) {
    return { log: null, remainingCooldownMinutes: 0 };
  }

  const triggeredAt = new Date("2026-05-27T14:00:00.000Z");
  const cooldownEndsAt = new Date(triggeredAt);
  cooldownEndsAt.setMinutes(triggeredAt.getMinutes() + rule.cooldownMinutes);

  return {
    log: {
      id: "alert_log_demo_001",
      ruleId: rule.id,
      triggeredAt: triggeredAt.toISOString(),
      reason:
        stats.tradeCount >= rule.tradeCountCap
          ? "매매횟수 상한에 도달했습니다."
          : "당일 손실폭 임계치에 도달했습니다.",
      cooldownEndsAt: cooldownEndsAt.toISOString(),
    },
    remainingCooldownMinutes: rule.cooldownMinutes,
  };
}

export function generateReviewMock(trades: Trade[]): TradeReview {
  const stats = calculateDashboardStats(trades);
  return {
    id: "review_generated_demo",
    userId: MOCK_USER.id,
    date: "2026-05-28",
    title: "자동 생성 복기 요약",
    summary: `총 ${stats.tradeCount}건 거래, 승률 ${stats.winRatePct}%, 누적 손익 ${formatCurrency(
      stats.totalPnl
    )} 기준으로 생성한 mock Gemini 복기입니다.`,
    insights: [
      "손실 거래 직후 다음 주문까지 최소 10분 대기를 권장합니다.",
      "상한 거래 횟수에 가까워지면 신규 진입보다 복기를 우선하세요.",
      "동일 종목 재진입은 사전 근거가 없으면 차단하는 규칙이 필요합니다.",
    ],
    riskScore: Math.min(100, 40 + stats.impulsiveTradeCount * 15),
  };
}

export function getWeeklyReport(trades: Trade[]): {
  title: string;
  lossAmount: number;
  impulsiveTradeCount: number;
  recommendation: string;
} {
  const stats = calculateDashboardStats(trades);
  return {
    title: "주간 뇌동매매 리포트",
    lossAmount: trades
      .filter((trade) => trade.pnl < 0)
      .reduce((sum, trade) => sum + Math.abs(trade.pnl), 0),
    impulsiveTradeCount: stats.impulsiveTradeCount,
    recommendation:
      stats.impulsiveTradeCount > 0
        ? "다음 주에는 손실 직후 30분 쿨타임을 강제하세요."
        : "현재 규율을 유지하되 거래 전 체크리스트를 계속 기록하세요.",
  };
}

export function estimateMonthlyCost(): {
  vercelUsd: number;
  supabaseUsd: number;
  totalUsd: number;
  withinBudget: boolean;
} {
  const vercelUsd = 20;
  const supabaseUsd = 25;
  const totalUsd = vercelUsd + supabaseUsd;
  return {
    vercelUsd,
    supabaseUsd,
    totalUsd,
    withinBudget: totalUsd <= 45,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  }).format(value);
}
