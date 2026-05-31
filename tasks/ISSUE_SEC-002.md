---
name: Feature Task
about: SRS-based implementation task specification
title: "[Feature] SEC-002: Supabase RLS 정책 전 테이블 적용 및 교차 사용자 접근 차단 검증 테스트"
labels: 'feature, security, priority:high, sprint:3'
assignees: ''
---

## Summary
- **Task:** [SEC-002] Supabase RLS 정책 전 테이블 적용 및 교차 사용자 접근 차단 검증 테스트
- **Epic:** Security
- **Complexity:** M
- **Purpose:** Make the deliverables, boundaries, and verification criteria specific enough for implementation.

## References
- SRS: [05_SRS_v1.md](../05_SRS_v1.md) - REQ-NF-020
- Task breakdown: [06_MVP_Task_Breakdown.md#SEC-002](./06_MVP_Task_Breakdown.md)
- Dependencies:
  - DB-008

## Expected Touch Points
- supabase/policies/**
- src/lib/security/**
- docs/security.md

## Task Breakdown

### Phase A: Scope And Contract
- [ ] Confirm that `05_SRS_v1.md` v1.3 is the implementation source of truth.
- [ ] Re-read the SEC-002 row in `06_MVP_Task_Breakdown.md`.
- [ ] Check whether a hand-written issue or existing implementation already owns the same responsibility.
- [ ] Do not import legacy broker API, OAuth, or Cron assumptions from `plans-prompt` unless the SRS is updated.

### Phase B: Deliverables
- [ ] Turn security requirements into explicit policies or code.
- [ ] Test unauthorized cross-user access paths.
- [ ] Document consent, retention, deletion, and audit scope for privacy data.
- [ ] Check logs and bundles for secret or PII exposure.
- [ ] Record residual risks after validation.

### Phase C: Integration And Documentation
- [ ] Document exports, paths, and naming conventions used by downstream tasks.
- [ ] Update related mocks, fixtures, tests, README, or `.env.local.example` if needed.
- [ ] Record any SRS conflict or product decision as a follow-up issue.

## Acceptance Criteria

**Scenario 1:** Given cross-user access is attempted, When security tests run, Then access is denied.

**Scenario 2:** Given secrets exist, When bundles and docs are checked, Then no secret value is exposed.

**Scenario 3:** Given privacy data flows exist, When policy is reviewed, Then consent, deletion, and access rules match the SRS.

## Risks & Review Focus
- Policies may lack bypass tests.
- Logs may expose PII or secrets.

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
  - DB-008
- **Blocks:**
  - Tasks that list SEC-002 as a dependency in the task breakdown.

## Quality Note
- This issue was upgraded from the initial generated template during TASK quality review.
- Add code-level examples before implementation if this task becomes high risk in the actual codebase.
