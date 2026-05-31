# 🚀 Cursor Master Prompt: [UI-ALERT-001] Alert Setting Dashboard Component

## 📋 1. Global Context & Common Acceptance Criteria
You must follow these common principles for this component (Inherited from Global Specification):
- **Happy Path:** Fully mobile-first responsive layout using Tailwind CSS. No layout breaks between 320px and 1440px widths.
- **Edge States:** Explicitly render UI branches for `isLoading` (Skeleton), `isError` (Alert banner), and `isSuccess` (Toast/inline message).
- **Accessibility (A11y):** Logical focus traps, appropriate `aria-label`, and `htmlFor` matching for screen readers.

---

## 🛠️ 2. Tech Stack & Reference Pointer
- **Framework:** Next.js 14+ App Router (`"use client"`)
- **Components to Use:** @components/ui/card, @components/ui/slider, @components/ui/input, @components/ui/button, @components/ui/label
- **Type Safety:** TypeScript strict mode. Define rigorous Props interfaces.

---

## 🎯 3. Target Component Specification: `components/alert-setting-form.tsx`

### [UI / Interaction Details]
1. **Slider (Loss Limit Setting):**
   - Min: 1%, Max: 20%, Default: 5%
   - Live Counter Text: Display `"현재 설정: 당일 -{value}% 손실 시 제한"` right above the slider handler.
2. **Input (Trading Cap):**
   - Numeric input field. Default: 5. Display `"회"` as a trailing suffix inside or adjacent to the input.
3. **Real-time Inline Validation:**
   - On input value <= 0 or empty, instantly render: `⚠ 매매 횟수는 최소 1회 이상 입력해야 합니다.` in red text (`text-destructive`).
   - Disable the Save Button when this error is present.

---

## 🧪 4. Test Suite Specification: `__tests__/alert-setting-form.test.tsx`
Write a comprehensive test suite using Jest and React Testing Library. Include:

```typescript
describe("AlertSettingForm Component", () => {
  it("should render slider and input with default values (5%, 5회) on happy path", () => {});
  it("should display skeleton when isLoading is true, and error banner when isError is true", () => {});
  it("should show inline error and disable submit button when trading cap is less than 1", () => {});
  it("should support keyboard navigation and have correct aria-labels", () => {});
});