/**
 * UI-ALERT-001 — AlertSettingForm test suite.
 *
 * Top-level `describe("AlertSettingForm Component", ...)` and the four required
 * `it` blocks match `ui_proto-plan/firebase_studio_ui_prompt_v2.md` verbatim.
 * The nested `describe` groups preserve the expanded coverage from v1 so we
 * don't regress on the global Acceptance Criteria (Happy Path / Edge States /
 * Accessibility).
 */
import * as React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import {
  AlertSettingForm,
  ALERT_SETTING_DEFAULTS,
  LOSS_THRESHOLD_MAX_PCT,
  LOSS_THRESHOLD_MIN_PCT,
  TRADE_COUNT_ERROR_MESSAGE,
} from "@/components/alert-setting-form";

describe("AlertSettingForm Component", () => {
  // ---------------------------------------------------------------------------
  // Required test cases from firebase_studio_ui_prompt_v2.md
  // ---------------------------------------------------------------------------
  it("should render slider and input with default values (5%, 5회) on happy path", () => {
    render(<AlertSettingForm />);

    expect(
      screen.getByRole("heading", { name: "알람 설정" })
    ).toBeInTheDocument();

    // Live counter text right above the slider handler.
    expect(screen.getByText(/현재 설정/)).toHaveTextContent(
      `현재 설정: 당일 -${ALERT_SETTING_DEFAULTS.lossThresholdPct}% 손실 시 제한`
    );

    const slider = screen.getByRole("slider", { name: /손실폭 설정/ });
    expect(slider).toHaveAttribute(
      "aria-valuenow",
      String(ALERT_SETTING_DEFAULTS.lossThresholdPct)
    );
    expect(slider).toHaveAttribute(
      "aria-valuemin",
      String(LOSS_THRESHOLD_MIN_PCT)
    );
    expect(slider).toHaveAttribute(
      "aria-valuemax",
      String(LOSS_THRESHOLD_MAX_PCT)
    );

    const tradeCount = screen.getByLabelText("매매횟수 상한");
    expect(tradeCount).toHaveValue(ALERT_SETTING_DEFAULTS.tradeCountCap);
    expect(screen.getByText("회")).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "설정 저장" })).toBeEnabled();
  });

  it("should display skeleton when isLoading is true, and error banner when isError is true", () => {
    const { rerender } = render(<AlertSettingForm isLoading />);

    const loadingCard = screen.getByTestId("alert-setting-form-loading");
    expect(loadingCard).toHaveAttribute("aria-busy", "true");
    expect(
      within(loadingCard).getByText("알람 설정을 불러오는 중입니다.")
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "설정 저장" })
    ).not.toBeInTheDocument();

    rerender(
      <AlertSettingForm
        isError
        errorMessage="알람 설정을 불러오지 못했습니다."
      />
    );

    const banner = screen.getByTestId("alert-setting-form-error-banner");
    expect(banner).toHaveAttribute("role", "alert");
    expect(banner).toHaveTextContent("알람 설정을 불러오지 못했습니다.");
    expect(screen.getByRole("button", { name: "설정 저장" })).toBeDisabled();
  });

  it("should show inline error and disable submit button when trading cap is less than 1", async () => {
    const user = userEvent.setup();
    const onSubmit = jest.fn();
    render(<AlertSettingForm onSubmit={onSubmit} />);

    const tradeCount = screen.getByLabelText("매매횟수 상한");
    const submit = screen.getByRole("button", { name: "설정 저장" });

    // Empty value -> error
    await user.clear(tradeCount);
    expect(screen.getByText(TRADE_COUNT_ERROR_MESSAGE)).toHaveClass(
      "text-destructive"
    );
    expect(tradeCount).toHaveAttribute("aria-invalid", "true");
    expect(submit).toBeDisabled();

    // Zero -> error persists
    await user.type(tradeCount, "0");
    expect(screen.getByText(TRADE_COUNT_ERROR_MESSAGE)).toBeInTheDocument();
    expect(submit).toBeDisabled();

    // Negative -> error persists
    await user.clear(tradeCount);
    await user.type(tradeCount, "-3");
    expect(screen.getByText(TRADE_COUNT_ERROR_MESSAGE)).toBeInTheDocument();
    expect(submit).toBeDisabled();

    // Submit must not be invoked while the error is present.
    await user.click(submit);
    expect(onSubmit).not.toHaveBeenCalled();

    // Recover with a valid value.
    await user.clear(tradeCount);
    await user.type(tradeCount, "7");
    expect(
      screen.queryByText(TRADE_COUNT_ERROR_MESSAGE)
    ).not.toBeInTheDocument();
    expect(submit).toBeEnabled();
  });

  it("should support keyboard navigation and have correct aria-labels", async () => {
    const user = userEvent.setup();
    render(<AlertSettingForm />);

    // aria-label / htmlFor wiring
    expect(
      screen.getByRole("form", { name: "알람 설정 폼" })
    ).toBeInTheDocument();

    const slider = screen.getByRole("slider", { name: /손실폭 설정/ });
    expect(slider).toHaveAttribute("aria-valuetext");

    const tradeCount = screen.getByLabelText("매매횟수 상한");
    expect(tradeCount.tagName).toBe("INPUT");
    expect(tradeCount).toHaveAttribute("id", "trade-count-input");

    // Logical Tab order: slider -> input -> submit button.
    const submit = screen.getByRole("button", { name: "설정 저장" });
    slider.focus();
    expect(slider).toHaveFocus();

    await user.tab();
    expect(tradeCount).toHaveFocus();

    await user.tab();
    expect(submit).toHaveFocus();
  });

  // ---------------------------------------------------------------------------
  // Extended coverage carried over from v1 (regression safety net).
  // ---------------------------------------------------------------------------
  describe("extended coverage (v1 regression suite)", () => {
    describe("Happy Path", () => {
      it("uses a mobile-first responsive layout (w-full, max-w-xl)", () => {
        render(<AlertSettingForm />);
        const card = screen.getByTestId("alert-setting-form");
        expect(card.className).toMatch(/w-full/);
        expect(card.className).toMatch(/max-w-xl/);
      });

      it("submits validated values and reports success feedback", async () => {
        const user = userEvent.setup();
        const onSubmit = jest.fn().mockResolvedValue(undefined);
        render(<AlertSettingForm onSubmit={onSubmit} />);

        await user.click(screen.getByRole("button", { name: "설정 저장" }));

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith({
          lossThresholdPct: ALERT_SETTING_DEFAULTS.lossThresholdPct,
          tradeCountCap: ALERT_SETTING_DEFAULTS.tradeCountCap,
        });

        expect(
          await screen.findByText("설정이 저장되었습니다.")
        ).toBeInTheDocument();
      });
    });

    describe("Edge States", () => {
      it("surfaces a failure feedback when onSubmit rejects", async () => {
        const user = userEvent.setup();
        const onSubmit = jest
          .fn()
          .mockRejectedValue(new Error("네트워크 오류가 발생했습니다."));

        render(<AlertSettingForm onSubmit={onSubmit} />);
        await user.click(screen.getByRole("button", { name: "설정 저장" }));

        expect(
          await screen.findByText("네트워크 오류가 발생했습니다.")
        ).toBeInTheDocument();
      });

      it("hydrates initial values from props (Server Action / fixture boundary)", () => {
        render(
          <AlertSettingForm
            initialValues={{ lossThresholdPct: 12, tradeCountCap: 9 }}
          />
        );

        expect(screen.getByText(/현재 설정/)).toHaveTextContent(
          "현재 설정: 당일 -12% 손실 시 제한"
        );
        expect(screen.getByLabelText("매매횟수 상한")).toHaveValue(9);
      });
    });

    describe("Accessibility", () => {
      it("links the inline error to the input via aria-describedby", async () => {
        const user = userEvent.setup();
        render(<AlertSettingForm />);

        const tradeCount = screen.getByLabelText("매매횟수 상한");
        await user.clear(tradeCount);

        expect(tradeCount).toHaveAttribute(
          "aria-describedby",
          "trade-count-error"
        );
        const errorNode = document.getElementById("trade-count-error");
        expect(errorNode).not.toBeNull();
        expect(errorNode).toHaveTextContent(TRADE_COUNT_ERROR_MESSAGE);
      });
    });
  });
});
