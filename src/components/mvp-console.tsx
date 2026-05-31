"use client";

import * as React from "react";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  FileText,
  LockKeyhole,
  Upload,
  UserRound,
} from "lucide-react";

import {
  AlertSettingForm,
  type AlertSettingFormValues,
} from "@/components/alert-setting-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  DEFAULT_ALERT_RULE,
  MOCK_REVIEWS,
  MOCK_TRADES,
  calculateDashboardStats,
  estimateMonthlyCost,
  evaluateAlertRule,
  formatCurrency,
  generateReviewMock,
  getWeeklyReport,
  loginWithMockCredentials,
  processCsvUploadMock,
  type AlertRule,
  type CsvUploadResult,
  type Trade,
  type TradeReview,
} from "@/lib/mvp-workflow";

const executionTracks = [
  "INFRA/DB/API contracts",
  "Auth mock",
  "CSV upload mock",
  "Alert rules and cooldown",
  "Dashboard statistics",
  "AI review mock",
  "Security/cost checklist",
];

export function MvpConsole(): JSX.Element {
  const [email, setEmail] = React.useState("demo@youtober.local");
  const [password, setPassword] = React.useState("demo1234");
  const [authMessage, setAuthMessage] = React.useState("mock 세션 대기 중");
  const [trades, setTrades] = React.useState<Trade[]>(MOCK_TRADES);
  const [fileName, setFileName] = React.useState("korea-investment-sample.csv");
  const [uploadResult, setUploadResult] =
    React.useState<CsvUploadResult | null>(null);
  const [alertRule, setAlertRule] =
    React.useState<AlertRule>(DEFAULT_ALERT_RULE);
  const [reviews, setReviews] = React.useState<TradeReview[]>(MOCK_REVIEWS);

  const stats = React.useMemo(() => calculateDashboardStats(trades), [trades]);
  const alertStatus = React.useMemo(
    () => evaluateAlertRule(alertRule, trades),
    [alertRule, trades]
  );
  const weeklyReport = React.useMemo(() => getWeeklyReport(trades), [trades]);
  const cost = React.useMemo(() => estimateMonthlyCost(), []);

  const handleLogin = (): void => {
    const result = loginWithMockCredentials(email, password);
    setAuthMessage(result.message);
  };

  const handleUpload = (): void => {
    const result = processCsvUploadMock(fileName);
    setUploadResult(result);
    if (result.accepted) {
      setTrades(result.trades);
    }
  };

  const handleSaveAlert = async (
    values: AlertSettingFormValues
  ): Promise<void> => {
    setAlertRule((current) => ({
      ...current,
      lossThresholdPct: values.lossThresholdPct,
      tradeCountCap: values.tradeCountCap,
    }));
  };

  const handleGenerateReview = (): void => {
    const generated = generateReviewMock(trades);
    setReviews((current) => [generated, ...current]);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              my-Youtober MVP Console
            </p>
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                tasks 전체 흐름 mock 실행
              </h1>
              <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
                Supabase, Vercel, Gemini, 이메일 발송처럼 외부 계정이 필요한
                항목은 mock/in-memory 경계로 대체했습니다. 로컬에서는 주요
                사용자 흐름과 검증 포인트를 한 화면에서 확인합니다.
              </p>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:min-w-80">
            {executionTracks.map((track) => (
              <StatusPill key={track} label={track} />
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserRound className="h-5 w-5" aria-hidden />
              Auth
            </CardTitle>
            <CardDescription>
              회원가입/로그인 DTO와 세션 흐름을 mock으로 확인합니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <Button type="button" onClick={handleLogin} className="w-full">
              mock 로그인 실행
            </Button>
            <p role="status" className="rounded-md bg-muted p-3 text-sm">
              {authMessage}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" aria-hidden />
              CSV Upload
            </CardTitle>
            <CardDescription>
              확장자 검증, 중복 해시 차단, mock 적재 결과를 확인합니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="csv-file">파일명</Label>
              <Input
                id="csv-file"
                value={fileName}
                onChange={(event) => setFileName(event.target.value)}
              />
            </div>
            <Button type="button" onClick={handleUpload} className="w-full">
              CSV 업로드 mock 실행
            </Button>
            <div className="rounded-md bg-muted p-3 text-sm">
              {uploadResult ? (
                <p>
                  {uploadResult.message} 적재 건수:{" "}
                  <strong>{uploadResult.insertedCount}</strong>
                </p>
              ) : (
                <p>샘플 파일명을 입력하고 업로드를 실행하세요.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LockKeyhole className="h-5 w-5" aria-hidden />
              Security / Infra
            </CardTitle>
            <CardDescription>
              RLS, TLS, 비용 조건은 로컬 체크리스트로 노출합니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <ChecklistItem label="사용자 ID 기준 mock 격리" />
            <ChecklistItem label="Supabase RLS 적용 예정 경계 문서화" />
            <ChecklistItem label="Vercel HTTPS/TLS 1.3 배포 전 확인 필요" />
            <ChecklistItem
              label={`월 비용 $${cost.totalUsd} / 예산 $45 ${
                cost.withinBudget ? "이내" : "초과"
              }`}
            />
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <AlertSettingForm
          initialValues={alertRule}
          onSubmit={handleSaveAlert}
        />

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" aria-hidden />
              Cooldown / Fact-Bomb
            </CardTitle>
            <CardDescription>
              손실폭 또는 매매횟수 상한 도달 시 강제 휴식 알림을 표시합니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {alertStatus.log ? (
              <div
                role="alert"
                className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
              >
                <p className="font-semibold">팩트폭행 알림 발동</p>
                <p className="mt-1">{alertStatus.log.reason}</p>
                <p className="mt-2">
                  남은 쿨타임: {alertStatus.remainingCooldownMinutes}분
                </p>
              </div>
            ) : (
              <div className="rounded-lg border bg-muted p-4 text-sm">
                현재 알림 조건에 도달하지 않았습니다.
              </div>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              <Metric label="손실폭 기준" value={`${alertRule.lossThresholdPct}%`} />
              <Metric label="매매횟수 상한" value={`${alertRule.tradeCountCap}회`} />
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" aria-hidden />
              Dashboard
            </CardTitle>
            <CardDescription>
              승률, MDD, 매매횟수, 주간 리포트를 mock 데이터로 집계합니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <Metric label="승률" value={`${stats.winRatePct}%`} />
              <Metric label="MDD" value={`${stats.maxDrawdownPct}%`} />
              <Metric label="매매횟수" value={`${stats.tradeCount}회`} />
              <Metric label="누적 손익" value={formatCurrency(stats.totalPnl)} />
            </div>
            <div className="space-y-3">
              {trades.map((trade) => (
                <TradeBar key={trade.id} trade={trade} />
              ))}
            </div>
            <div className="rounded-lg bg-muted p-4 text-sm">
              <p className="font-semibold">{weeklyReport.title}</p>
              <p className="mt-1">
                손실액 {formatCurrency(weeklyReport.lossAmount)}, 뇌동매매 의심{" "}
                {weeklyReport.impulsiveTradeCount}건
              </p>
              <p className="mt-1 text-muted-foreground">
                {weeklyReport.recommendation}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" aria-hidden />
              AI Review
            </CardTitle>
            <CardDescription>
              Gemini 응답은 mock JSON으로 대체하고 복기 목록/상세를 표시합니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button type="button" onClick={handleGenerateReview}>
              복기 일지 자동 생성 mock
            </Button>
            <div className="space-y-3">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-lg border p-4 text-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{review.title}</h3>
                      <p className="text-muted-foreground">{review.date}</p>
                    </div>
                    <span className="rounded-full bg-muted px-3 py-1 text-xs">
                      위험도 {review.riskScore}
                    </span>
                  </div>
                  <p className="mt-3 leading-6">{review.summary}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
                    {review.insights.map((insight) => (
                      <li key={insight}>{insight}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}

function StatusPill({ label }: { label: string }): JSX.Element {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-xs font-medium">
      <CheckCircle2 className="h-4 w-4 text-success" aria-hidden />
      {label}
    </span>
  );
}

function ChecklistItem({ label }: { label: string }): JSX.Element {
  return (
    <p className="flex items-center gap-2">
      <CheckCircle2 className="h-4 w-4 text-success" aria-hidden />
      <span>{label}</span>
    </p>
  );
}

function Metric({ label, value }: { label: string; value: string }): JSX.Element {
  return (
    <div className="rounded-lg border bg-background p-4">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
    </div>
  );
}

function TradeBar({ trade }: { trade: Trade }): JSX.Element {
  const width = Math.min(100, Math.max(12, Math.abs(trade.pnl) / 1500));
  const positive = trade.pnl >= 0;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span>
          {trade.symbol} · {trade.side}
        </span>
        <span className={positive ? "text-success" : "text-destructive"}>
          {formatCurrency(trade.pnl)}
        </span>
      </div>
      <div className="h-2 rounded-full bg-muted">
        <div
          className={
            positive
              ? "h-2 rounded-full bg-success"
              : "h-2 rounded-full bg-destructive"
          }
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
