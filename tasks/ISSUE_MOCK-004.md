---
name: Feature Task
about: SRS-based implementation task specification
title: "[Feature] MOCK-004: Gemini 복기 일지 Mock JSON (summary_json 샘플 — 인사이트 3종)"
labels: 'feature, mock, priority:medium, sprint:0, ai-review'
assignees: ''
---

## Summary
- **Task:** [MOCK-004] Gemini 복기 일지 Mock JSON (summary_json 샘플 — 인사이트 3종)
- **Epic:** AI Review
- **Complexity:** M
- **Purpose:** Make the deliverables, boundaries, and verification criteria specific enough for implementation.

## References
- SRS: [05_SRS_v1.md](../05_SRS_v1.md) - §6.1 #7~8
- Task breakdown: [06_MVP_Task_Breakdown.md#MOCK-004](./06_MVP_Task_Breakdown.md)
- Dependencies:
  - API-005

## Expected Touch Points
- src/mocks/**
- src/fixtures/**
- tests/fixtures/**

## Task Breakdown

### Phase A: Scope And Contract
- [ ] Confirm that `05_SRS_v1.md` v1.3 is the implementation source of truth.
- [ ] Re-read the MOCK-004 row in `06_MVP_Task_Breakdown.md`.
- [ ] Check whether a hand-written issue or existing implementation already owns the same responsibility.
- [ ] Do not import legacy broker API, OAuth, or Cron assumptions from `plans-prompt` unless the SRS is updated.

### Phase B: Deliverables
- [ ] Create success, validation failure, auth failure, and empty-state fixtures.
- [ ] Keep mock fixtures type-compatible with DTO definitions.
- [ ] Provide enough data for UI work without a live API.
- [ ] Cover SRS edge cases such as duplicate uploads, no trades, and new users.
- [ ] Document how to switch from mock data to real actions.

### Phase C: Integration And Documentation
- [ ] Document exports, paths, and naming conventions used by downstream tasks.
- [ ] Update related mocks, fixtures, tests, README, or `.env.local.example` if needed.
- [ ] Record any SRS conflict or product decision as a follow-up issue.

## Acceptance Criteria

**Scenario 1:** Given UI work starts without a live API, When mock fixtures are imported, Then success, failure, and empty states can all render.

**Scenario 2:** Given DTOs change, When type checking runs, Then incompatible mock fixtures fail at compile time.

**Scenario 3:** Given SRS edge cases exist, When fixtures are reviewed, Then at least one fixture covers each relevant edge case.

## Risks & Review Focus
- Fixtures may not cover SRS edge cases.
- Fixtures may become stale after DTO changes.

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
  - API-005
- **Blocks:**
  - Tasks that list MOCK-004 as a dependency in the task breakdown.

## Quality Note
- This issue was upgraded from the initial generated template during TASK quality review.
- Add code-level examples before implementation if this task becomes high risk in the actual codebase.
