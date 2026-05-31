---
name: Feature Task
about: SRS-based implementation task specification
title: "[Feature] API-006: Dashboard Stats DTO 정의 (GET /dashboard/stats — 승률, MDD, 매매횟수 집계)"
labels: 'feature, api-contract, priority:low, sprint:0, dashboard'
assignees: ''
---

## Summary
- **Task:** [API-006] Dashboard Stats DTO 정의 (GET /dashboard/stats — 승률, MDD, 매매횟수 집계)
- **Epic:** Dashboard
- **Complexity:** L
- **Purpose:** Make the deliverables, boundaries, and verification criteria specific enough for implementation.

## References
- SRS: [05_SRS_v1.md](../05_SRS_v1.md) - §6.1 #9, §3.3 actions/dashboard.ts
- Task breakdown: [06_MVP_Task_Breakdown.md#API-006](./06_MVP_Task_Breakdown.md)
- Dependencies:
  - None

## Expected Touch Points
- src/types/*.dto.ts
- src/types/*.schema.ts
- src/lib/errors/*.ts

## Task Breakdown

### Phase A: Scope And Contract
- [ ] Confirm that `05_SRS_v1.md` v1.3 is the implementation source of truth.
- [ ] Re-read the API-006 row in `06_MVP_Task_Breakdown.md`.
- [ ] Check whether a hand-written issue or existing implementation already owns the same responsibility.
- [ ] Do not import legacy broker API, OAuth, or Cron assumptions from `plans-prompt` unless the SRS is updated.

### Phase B: Deliverables
- [ ] Define Request, SuccessResponse, and ErrorResponse DTOs.
- [ ] Define Zod schemas or equivalent runtime validation rules.
- [ ] Map domain error codes to HTTP status and user-facing messages.
- [ ] Export stable types for Command, Query, and UI tasks.
- [ ] Add at least one valid example payload or fixture.

### Phase C: Integration And Documentation
- [ ] Document exports, paths, and naming conventions used by downstream tasks.
- [ ] Update related mocks, fixtures, tests, README, or `.env.local.example` if needed.
- [ ] Record any SRS conflict or product decision as a follow-up issue.

## Acceptance Criteria

**Scenario 1:** Given a downstream task imports API-006 DTOs, When TypeScript builds, Then request, response, and error types compile without missing exports.

**Scenario 2:** Given invalid input, When validation runs, Then a standard error code and user-safe message are returned.

**Scenario 3:** Given a success fixture, When it is checked against the DTO, Then all SRS-required response fields are present.

## Risks & Review Focus
- DTO shape may drift from actual Server Action responses.
- Error codes may be too coupled to UI copy.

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
  - None
- **Blocks:**
  - Tasks that list API-006 as a dependency in the task breakdown.

## Quality Note
- This issue was upgraded from the initial generated template during TASK quality review.
- Add code-level examples before implementation if this task becomes high risk in the actual codebase.
