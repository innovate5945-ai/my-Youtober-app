---
name: Feature Task
about: SRS-based implementation task specification
title: "[Feature] CMD-ALERT-003: Server Action: 임계치 도달 시 ALERT_LOG 기록 + 쿨타임(30분) 시작 기록"
labels: 'feature, backend, priority:medium, sprint:2, alerts'
assignees: ''
---

## Summary
- **Task:** [CMD-ALERT-003] Server Action: 임계치 도달 시 ALERT_LOG 기록 + 쿨타임(30분) 시작 기록
- **Epic:** Alerts
- **Complexity:** M
- **Purpose:** Make the deliverables, boundaries, and verification criteria specific enough for implementation.

## References
- SRS: [05_SRS_v1.md](../05_SRS_v1.md) - §3.4.2, REQ-FUNC-003~004
- Task breakdown: [06_MVP_Task_Breakdown.md#CMD-ALERT-003](./06_MVP_Task_Breakdown.md)
- Dependencies:
  - CMD-ALERT-002
  - DB-006

## Expected Touch Points
- src/actions/alerts.ts
- src/lib/alerts/**
- src/types/alerts.dto.ts

## Task Breakdown

### Phase A: Scope And Contract
- [ ] Confirm that `05_SRS_v1.md` v1.3 is the implementation source of truth.
- [ ] Re-read the CMD-ALERT-003 row in `06_MVP_Task_Breakdown.md`.
- [ ] Check whether a hand-written issue or existing implementation already owns the same responsibility.
- [ ] Do not import legacy broker API, OAuth, or Cron assumptions from `plans-prompt` unless the SRS is updated.

### Phase B: Deliverables
- [ ] Define the Server Action or Route Handler boundary.
- [ ] Validate the authenticated user and resource ownership.
- [ ] Validate inputs and return standardized domain errors.
- [ ] Keep database writes and downstream triggers idempotent where possible.
- [ ] Log success, failure, and partial-failure states at a debuggable level.
- [ ] Enforce loss threshold range 0.5%-30% and trade-count limits.
- [ ] Prevent duplicate alert firing on upload retries.

### Phase C: Integration And Documentation
- [ ] Document exports, paths, and naming conventions used by downstream tasks.
- [ ] Update related mocks, fixtures, tests, README, or `.env.local.example` if needed.
- [ ] Record any SRS conflict or product decision as a follow-up issue.

## Acceptance Criteria

**Scenario 1:** Given valid input and an authenticated user, When CMD-ALERT-003 runs, Then Server Action: 임계치 도달 시 ALERT_LOG 기록 + 쿨타임(30분) 시작 기록 is persisted or triggered exactly once.

**Scenario 2:** Given invalid input, When the action runs, Then no partial write remains and a standard error is returned.

**Scenario 3:** Given a user attempts to access another user resource, When the action runs, Then authorization fails without data leakage.

## Risks & Review Focus
- Server Action and Route Handler responsibilities may blur.
- Validation failures may leave partial writes.
- Upload retries may fire duplicate alerts.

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
  - CMD-ALERT-002
  - DB-006
- **Blocks:**
  - Tasks that list CMD-ALERT-003 as a dependency in the task breakdown.

## Quality Note
- This issue was upgraded from the initial generated template during TASK quality review.
- Add code-level examples before implementation if this task becomes high risk in the actual codebase.
