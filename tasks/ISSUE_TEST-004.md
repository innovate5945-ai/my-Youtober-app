---
name: Feature Task
about: SRS-based implementation task specification
title: "[Feature] TEST-004: 유효 CSV 파싱 → DB 적재 성공 (한국투자/토스 템플릿) E2E 테스트"
labels: 'feature, test, priority:medium, sprint:3, csv'
assignees: ''
---

## Summary
- **Task:** [TEST-004] 유효 CSV 파싱 → DB 적재 성공 (한국투자/토스 템플릿) E2E 테스트
- **Epic:** CSV Upload
- **Complexity:** M
- **Purpose:** Lock the SRS acceptance criteria into regression tests.

## References
- SRS: [05_SRS_v1.md](../05_SRS_v1.md) - REQ-FUNC-007 AC
- Task breakdown: [06_MVP_Task_Breakdown.md#TEST-004](./06_MVP_Task_Breakdown.md)
- Dependencies:
  - CMD-CSV-003
  - CMD-CSV-005

## Expected Touch Points
- tests/**
- src/**/*.test.ts
- src/**/*.spec.ts

## Task Breakdown

### Phase A: Scope And Contract
- [ ] Confirm that `05_SRS_v1.md` v1.3 is the implementation source of truth.
- [ ] Re-read the TEST-004 row in `06_MVP_Task_Breakdown.md`.
- [ ] Check whether a hand-written issue or existing implementation already owns the same responsibility.
- [ ] Do not import legacy broker API, OAuth, or Cron assumptions from `plans-prompt` unless the SRS is updated.

### Phase B: Deliverables
- [ ] Map the SRS Given/When/Then to test names and assertions.
- [ ] Cover happy path, validation error, unauthorized, and edge cases.
- [ ] Mock or stub external APIs including Gemini.
- [ ] Use fixtures typed against the real DTOs.
- [ ] Document local test commands and expected outcomes.

### Phase C: Integration And Documentation
- [ ] Document exports, paths, and naming conventions used by downstream tasks.
- [ ] Update related mocks, fixtures, tests, README, or `.env.local.example` if needed.
- [ ] Record any SRS conflict or product decision as a follow-up issue.

## Acceptance Criteria

**Scenario 1:** Given the target feature is implemented, When tests run, Then the SRS acceptance happy path passes.

**Scenario 2:** Given invalid or edge-case input, When tests run, Then expected error or empty-state behavior is asserted.

**Scenario 3:** Given external dependencies exist, When tests run, Then they are mocked or stubbed and require no network.

## Risks & Review Focus
- Tests may become brittle by coupling to implementation details.
- Tests may accidentally call real external APIs.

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
  - CMD-CSV-003
  - CMD-CSV-005
- **Blocks:**
  - Tasks that list TEST-004 as a dependency in the task breakdown.

## Quality Note
- This issue was upgraded from the initial generated template during TASK quality review.
- Add code-level examples before implementation if this task becomes high risk in the actual codebase.
