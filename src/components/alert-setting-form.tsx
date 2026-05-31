"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

/**
 * UI-ALERT-001 — Alert Setting Form
 *
 * Implements the loss-threshold slider and trade-count cap input described in
 * `ui_proto-plan/firebase_studio_ui_prompt_v1.md`. The component is fully
 * controlled-by-default but exposes initial values so it can be hydrated from
 * Server Actions or mock fixtures without breaking the API boundary.
 */

export const ALERT_SETTING_DEFAULTS = {
  lossThresholdPct: 5,
  tradeCountCap: 5,
} as const;

export const LOSS_THRESHOLD_MIN_PCT = 1;
export const LOSS_THRESHOLD_MAX_PCT = 20;
export const TRADE_COUNT_MIN = 1;

export const TRADE_COUNT_ERROR_MESSAGE =
  "⚠ 매매 횟수는 최소 1회 이상 입력해야 합니다.";

export interface AlertSettingFormValues {
  /** Loss threshold expressed as a positive percentage (e.g. `5` for −5%). */
  lossThresholdPct: number;
  /** Maximum number of trades allowed per day. */
  tradeCountCap: number;
}

export interface AlertSettingFormProps {
  /** Initial values, typically hydrated from a Server Action or fixture. */
  initialValues?: Partial<AlertSettingFormValues>;
  /** Called with validated values on successful submission. */
  onSubmit?: (values: AlertSettingFormValues) => void | Promise<void>;
  /** Render the skeleton/loading UI. */
  isLoading?: boolean;
  /** Render the top-level error banner. */
  isError?: boolean;
  /** Optional human-readable error message shown inside the banner. */
  errorMessage?: string;
  /** Extra class names forwarded to the root <Card>. */
  className?: string;
}

type FeedbackState =
  | { kind: "idle" }
  | { kind: "saving" }
  | { kind: "success" }
  | { kind: "failure"; message: string };

function clampLossThreshold(value: number): number {
  if (Number.isNaN(value)) return LOSS_THRESHOLD_MIN_PCT;
  return Math.min(
    LOSS_THRESHOLD_MAX_PCT,
    Math.max(LOSS_THRESHOLD_MIN_PCT, Math.round(value))
  );
}

function parseTradeCount(raw: string): number | null {
  if (raw.trim() === "") return null;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return null;
  return Math.trunc(parsed);
}

function isTradeCountValid(value: number | null): value is number {
  return value !== null && value >= TRADE_COUNT_MIN;
}

export function AlertSettingForm({
  initialValues,
  onSubmit,
  isLoading = false,
  isError = false,
  errorMessage,
  className,
}: AlertSettingFormProps): JSX.Element {
  const [lossThresholdPct, setLossThresholdPct] = React.useState<number>(
    clampLossThreshold(
      initialValues?.lossThresholdPct ?? ALERT_SETTING_DEFAULTS.lossThresholdPct
    )
  );

  const [tradeCountRaw, setTradeCountRaw] = React.useState<string>(
    String(
      initialValues?.tradeCountCap ?? ALERT_SETTING_DEFAULTS.tradeCountCap
    )
  );

  const [feedback, setFeedback] = React.useState<FeedbackState>({
    kind: "idle",
  });

  const tradeCountValue = parseTradeCount(tradeCountRaw);
  const tradeCountValid = isTradeCountValid(tradeCountValue);
  const tradeCountErrorId = "trade-count-error";
  const formId = React.useId();

  if (isLoading) {
    return (
      <Card
        className={cn("w-full max-w-xl", className)}
        role="status"
        aria-busy="true"
        aria-live="polite"
        data-testid="alert-setting-form-loading"
      >
        <CardHeader>
          <Skeleton className="h-6 w-40" />
          <Skeleton className="mt-2 h-4 w-64" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-2 w-full" />
          </div>
          <div className="space-y-3">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-10 w-full" />
          </div>
        </CardContent>
        <CardFooter>
          <Skeleton className="h-10 w-24" />
        </CardFooter>
        <span className="sr-only">알람 설정을 불러오는 중입니다.</span>
      </Card>
    );
  }

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    if (!tradeCountValid) return;

    try {
      setFeedback({ kind: "saving" });
      await onSubmit?.({
        lossThresholdPct,
        tradeCountCap: tradeCountValue,
      });
      setFeedback({ kind: "success" });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "설정을 저장하는 중 오류가 발생했습니다.";
      setFeedback({ kind: "failure", message });
    }
  };

  const handleLossThresholdChange = (next: number[]): void => {
    const [first] = next;
    if (typeof first === "number") {
      setLossThresholdPct(clampLossThreshold(first));
      if (feedback.kind === "success") {
        setFeedback({ kind: "idle" });
      }
    }
  };

  const handleTradeCountChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setTradeCountRaw(event.target.value);
    if (feedback.kind === "success") {
      setFeedback({ kind: "idle" });
    }
  };

  return (
    <Card
      className={cn("w-full max-w-xl", className)}
      data-testid="alert-setting-form"
    >
      <CardHeader>
        <CardTitle>알람 설정</CardTitle>
        <CardDescription>
          당일 손실폭과 매매 횟수가 임계치에 도달하면 팩트폭행 알림을 받습니다.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {isError ? (
          <div
            role="alert"
            aria-live="assertive"
            className="mb-6 flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
            data-testid="alert-setting-form-error-banner"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              {errorMessage ??
                "설정을 불러오지 못했습니다. 잠시 후 다시 시도해주세요."}
            </span>
          </div>
        ) : null}

        <form
          id={formId}
          className="flex flex-col gap-8"
          onSubmit={handleSubmit}
          noValidate
          aria-label="알람 설정 폼"
        >
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="loss-threshold-slider">손실폭 설정</Label>
              <span
                className="text-sm text-muted-foreground"
                aria-live="polite"
                data-testid="loss-threshold-display"
              >
                현재 설정: 당일 -{lossThresholdPct}% 손실 시 제한
              </span>
            </div>
            <Slider
              id="loss-threshold-slider"
              aria-label="손실폭 설정 (퍼센트)"
              aria-valuetext={`현재 설정: 당일 -${lossThresholdPct}% 손실 시 제한`}
              min={LOSS_THRESHOLD_MIN_PCT}
              max={LOSS_THRESHOLD_MAX_PCT}
              step={1}
              value={[lossThresholdPct]}
              onValueChange={handleLossThresholdChange}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>-{LOSS_THRESHOLD_MIN_PCT}%</span>
              <span>-{LOSS_THRESHOLD_MAX_PCT}%</span>
            </div>
          </section>

          <section className="space-y-2">
            <Label htmlFor="trade-count-input">매매횟수 상한</Label>
            <div className="relative">
              <Input
                id="trade-count-input"
                type="number"
                inputMode="numeric"
                min={TRADE_COUNT_MIN}
                step={1}
                value={tradeCountRaw}
                onChange={handleTradeCountChange}
                aria-invalid={!tradeCountValid}
                aria-describedby={
                  !tradeCountValid ? tradeCountErrorId : undefined
                }
                className="pr-10"
                data-testid="trade-count-input"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground"
              >
                회
              </span>
            </div>
            {!tradeCountValid ? (
              <p
                id={tradeCountErrorId}
                role="alert"
                className="text-sm text-destructive"
                data-testid="trade-count-error"
              >
                {TRADE_COUNT_ERROR_MESSAGE}
              </p>
            ) : null}
          </section>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <FeedbackMessage feedback={feedback} />
        <Button
          type="submit"
          form={formId}
          disabled={
            !tradeCountValid || isError || feedback.kind === "saving"
          }
          aria-disabled={
            !tradeCountValid || isError || feedback.kind === "saving"
          }
          data-testid="alert-setting-save-button"
        >
          {feedback.kind === "saving" ? "저장 중…" : "설정 저장"}
        </Button>
      </CardFooter>
    </Card>
  );
}

interface FeedbackMessageProps {
  feedback: FeedbackState;
}

function FeedbackMessage({ feedback }: FeedbackMessageProps): JSX.Element {
  if (feedback.kind === "success") {
    return (
      <p
        role="status"
        aria-live="polite"
        className="flex items-center gap-2 text-sm text-success"
        data-testid="alert-setting-success"
      >
        <CheckCircle2 className="h-4 w-4" aria-hidden />
        설정이 저장되었습니다.
      </p>
    );
  }

  if (feedback.kind === "failure") {
    return (
      <p
        role="alert"
        aria-live="assertive"
        className="flex items-center gap-2 text-sm text-destructive"
        data-testid="alert-setting-submit-error"
      >
        <AlertCircle className="h-4 w-4" aria-hidden />
        {feedback.message}
      </p>
    );
  }

  return <span className="text-sm text-muted-foreground" aria-hidden />;
}

export default AlertSettingForm;
