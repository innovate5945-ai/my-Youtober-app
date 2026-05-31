---
name: Feature Task
about: SRS-based implementation task specification
title: "[Feature] UI-ALERT-001: 알람 설정 화면 UI (손실폭 슬라이더, 매매횟수 상한 입력, 인라인 에러)"
labels: 'feature, frontend, priority:medium, sprint:2, alerts'
assignees: ''
---

## Summary
- **Task:** [UI-ALERT-001] 알람 설정 화면 UI (손실폭 슬라이더, 매매횟수 상한 입력, 인라인 에러)
- **Epic:** Alerts
- **Complexity:** M
- **Purpose:** Make the deliverables, boundaries, and verification criteria specific enough for implementation.

## References
- SRS: [05_SRS_v1.md](../05_SRS_v1.md) - REQ-FUNC-001~002, 019
- Task breakdown: [06_MVP_Task_Breakdown.md#UI-ALERT-001](./06_MVP_Task_Breakdown.md)
- Dependencies:
  - MOCK-005

## Expected Touch Points
- src/app/**
- src/components/**
- src/components/ui/**

## Task Breakdown

### Phase A: Scope And Contract
- [ ] Confirm that `05_SRS_v1.md` v1.3 is the implementation source of truth.
- [ ] Re-read the UI-ALERT-001 row in `06_MVP_Task_Breakdown.md`.
- [ ] Check whether a hand-written issue or existing implementation already owns the same responsibility.
- [ ] Do not import legacy broker API, OAuth, or Cron assumptions from `plans-prompt` unless the SRS is updated.

### Phase B: Deliverables
- [ ] Define route/component ownership and shadcn/ui components.
- [ ] Render loading, success, empty, and error states.
- [ ] Use a mobile-first responsive layout.
- [ ] Check keyboard navigation, focus behavior, and aria labels.
- [ ] Define props or API boundaries against Server Actions or mock fixtures.
- [ ] Show loss amount, threshold, and remaining cooldown clearly.
- [ ] Define when the cooldown banner remains sticky across dashboard navigation.

### Phase C: Integration And Documentation
- [ ] Document exports, paths, and naming conventions used by downstream tasks.
- [ ] Update related mocks, fixtures, tests, README, or `.env.local.example` if needed.
- [ ] Record any SRS conflict or product decision as a follow-up issue.

## Acceptance Criteria

**Scenario 1:** Given data is loaded, When the page or component renders, Then 알람 설정 화면 UI (손실폭 슬라이더, 매매횟수 상한 입력, 인라인 에러) is visible on mobile and desktop.

**Scenario 2:** Given loading, empty, and error states, When each state renders, Then the user receives distinct feedback.

**Scenario 3:** Given keyboard-only navigation, When key interactions are performed, Then focus and accessible labels work correctly.

## Risks & Review Focus
- Happy path may be implemented without empty/error states.
- Responsive and accessibility checks may be skipped.

## Technical Constraints
- **SSOT:** Use only `05_SRS_v1.md` v1.3 and `06_MVP_Task_Breakdown.md` as implementation references.
- **Stack:** Next.js App Router, Supabase, Vercel AI SDK, Google Gemini, Tailwind CSS, and shadcn/ui.
- **Security:** Enforce user isolation with Supabase RLS and server-side checks.
- **Quality:** Keep TypeScript strict-compatible and use runtime validation where practical.
- **Scope:** Do not implement out-of-scope broker OpenAPI, OAuth, or Cron-based real-time sync for MVP v1.3.

## Definition Of Done
- [ ] Acceptance Criteria pass.
- [ ] Required types, functions, components, tests, or docs are committed.
- [ ] Downstream task references are not broken.
- [ ] No secrets or sensitive values are hard-coded.
- [ ] Implementation assumptions do not conflict with `05_SRS_v1.md` v1.3.
- [ ] Reviewer can evaluate the Risks & Review Focus items.

## Dependencies & Blockers
- **Depends on:**
  - MOCK-005
- **Blocks:**
  - Tasks that list UI-ALERT-001 as a dependency in the task breakdown.

## Quality Note
- This issue was upgraded from the initial generated template during TASK quality review.
- Add code-level examples before implementation if this task becomes high risk in the actual codebase.
