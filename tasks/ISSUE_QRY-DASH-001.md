---
name: Feature Task
about: SRS-based implementation task specification
title: "[Feature] QRY-DASH-001: Server Action: 전체/기간별 승률·MDD·매매횟수 통계 집계 쿼리 구현"
labels: 'feature, backend, priority:high, sprint:2, dashboard'
assignees: ''
---

## Summary
- **Task:** [QRY-DASH-001] Server Action: 전체/기간별 승률·MDD·매매횟수 통계 집계 쿼리 구현
- **Epic:** Dashboard
- **Complexity:** H
- **Purpose:** Make the deliverables, boundaries, and verification criteria specific enough for implementation.

## References
- SRS: [05_SRS_v1.md](../05_SRS_v1.md) - REQ-FUNC-018, §6.1 #9
- Task breakdown: [06_MVP_Task_Breakdown.md#QRY-DASH-001](./06_MVP_Task_Breakdown.md)
- Dependencies:
  - DB-004
  - API-006

## Expected Touch Points
- src/actions/**/*.ts
- src/lib/queries/**
- src/types/*.dto.ts

## Task Breakdown

### Phase A: Scope And Contract
- [ ] Confirm that `05_SRS_v1.md` v1.3 is the implementation source of truth.
- [ ] Re-read the QRY-DASH-001 row in `06_MVP_Task_Breakdown.md`.
- [ ] Check whether a hand-written issue or existing implementation already owns the same responsibility.
- [ ] Do not import legacy broker API, OAuth, or Cron assumptions from `plans-prompt` unless the SRS is updated.

### Phase B: Deliverables
- [ ] Define query params, filters, pagination, and sorting defaults.
- [ ] Enforce user scoping server-side in addition to Supabase RLS.
- [ ] Return DTOs ready for UI consumption.
- [ ] Handle empty result sets and new-user states.
- [ ] Document required indexes for dashboard or report queries.

### Phase C: Integration And Documentation
- [ ] Document exports, paths, and naming conventions used by downstream tasks.
- [ ] Update related mocks, fixtures, tests, README, or `.env.local.example` if needed.
- [ ] Record any SRS conflict or product decision as a follow-up issue.

## Acceptance Criteria

**Scenario 1:** Given current-user data exists, When QRY-DASH-001 runs, Then the response contains the UI-ready DTO fields.

**Scenario 2:** Given no matching data exists, When the query runs, Then a clear empty-state response is returned.

**Scenario 3:** Given other-user data exists, When the query runs, Then only current-user data is returned.

## Risks & Review Focus
- Relying only on RLS may hide missing server-side filters.
- Aggregates may return NaN for empty datasets.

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
  - DB-004
  - API-006
- **Blocks:**
  - Tasks that list QRY-DASH-001 as a dependency in the task breakdown.

## Quality Note
- This issue was upgraded from the initial generated template during TASK quality review.
- Add code-level examples before implementation if this task becomes high risk in the actual codebase.
