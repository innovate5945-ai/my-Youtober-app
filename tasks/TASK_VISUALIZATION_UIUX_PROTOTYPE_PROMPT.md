# Task Visualization UI/UX Prototype Prompt

## Purpose

Use this prompt to create a UI/UX prototype for visualizing the full MVP task plan of the **Emotional-Control Investment SaaS** project.

The prototype should help a product owner, engineer, or AI coding agent understand:

- What tasks exist
- Which tasks block other tasks
- Which tasks can start immediately
- Which tasks are high-risk or high-complexity
- How work flows across Sprint 0 to Sprint 3
- Which critical paths must be protected during implementation

## Source Documents

Use the following documents as the source of truth:

- `TASKS/06_MVP_Task_Breakdown.md`
- `TASKS/TASK_DEPENDENCY_DETAIL_DIAGRAM.md`
- `TASKS/TASK_QUALITY_AUDIT.md`
- All `TASKS/ISSUE_*.md` files

Do not use `plans-prompt` as implementation truth unless explicitly marked as historical context. The current MVP scope is `05_SRS_v1.md` v1.3.

## Prototype Goal

Design an interactive task dependency dashboard that turns the task breakdown into a navigable visual system.

The dashboard should make it easy to answer:

1. What should we build first?
2. What is blocked right now?
3. What tasks are risky enough to inspect before implementation?
4. Which task belongs to which sprint, domain, and layer?
5. Which tasks are on the CSV ingestion, alert, AI review, dashboard, auth, infra, test, or NFR paths?

## Target Users

- Solo founder or product owner planning MVP execution
- AI coding agent choosing the next issue to implement
- Engineer reviewing dependencies before coding
- Reviewer checking whether task quality is sufficient
- Project manager tracking sprint readiness

## Data Model To Represent

Each task node should include:

- `taskId`: original ID, e.g. `CMD-CSV-003`
- `title`: short task title from `06_MVP_Task_Breakdown.md`
- `epic`: e.g. `CSV Upload`, `Alerts`, `AI Review`, `Dashboard`
- `category`: one of `INFRA`, `DB`, `API`, `MOCK`, `CMD`, `QRY`, `UI`, `TEST`, `SEC`, `PERF`, `COST`
- `sprint`: Sprint 0, Sprint 1, Sprint 2, or Sprint 3
- `complexity`: `L`, `M`, or `H`
- `dependencies`: list of upstream task IDs
- `blocks`: derived downstream task IDs
- `qualityStatus`: `hand-written`, `enhanced-generated`, or `needs-review`
- `riskFocus`: extracted from the issue file if present
- `expectedTouchPoints`: extracted from the issue file if present
- `sourceFile`: path to the corresponding `ISSUE_*.md`

## Required Screens

### 1. Overview Dashboard

Show the execution state at a glance.

Required widgets:

- Total tasks: `75`
- Tasks by sprint
- Tasks by category
- High-complexity tasks
- Independent starter tasks
- Tasks with the most downstream blockers
- Critical paths summary

Suggested layout:

- Top stat cards
- Left filter/sidebar
- Main graph preview
- Right selected-task detail panel

### 2. Dependency Graph View

Render every individual task as a node.

Graph requirements:

- Nodes must show the original task ID.
- Edges must follow the `Dependencies` column from `06_MVP_Task_Breakdown.md`.
- Node color should encode category.
- Node border or badge should encode complexity.
- Sprint can be shown by swimlane, grouping, or filter.
- Clicking a node opens a task detail panel.
- Hovering a node highlights upstream dependencies and downstream blocked tasks.

Required interactions:

- Search by task ID or title
- Filter by sprint
- Filter by category
- Filter by complexity
- Filter by quality status
- Toggle critical paths only
- Toggle orphan/startable tasks only
- Fit to graph
- Reset filters

### 3. Sprint Flow View

Show implementation flow by Sprint 0 to Sprint 3.

Required lanes:

- Sprint 0: Contract / Infra / Data
- Sprint 1: Auth + CSV
- Sprint 2: Alerts + Dashboard
- Sprint 3: AI Review + Tests + NFR

Each lane should show:

- Task cards grouped by category
- Incoming dependencies from previous sprint
- Outgoing blockers to later sprint
- High-complexity warning badges

### 4. Critical Path View

Provide focused views for the highest-risk implementation paths.

Required paths:

- CSV ingestion path
- Impulsive-trading alert path
- AI review path
- Dashboard/reporting path
- Security/NFR path

Each path should show:

- Ordered task chain
- Why the path is risky
- First task to start
- Task that unlocks the most downstream work
- Testing and performance tasks attached to that path

### 5. Task Detail Panel

When a task is selected, show:

- Task ID and title
- Sprint, category, epic, complexity
- Dependencies
- Blocks
- Source issue link
- Expected touch points
- Acceptance criteria summary
- Risks & review focus
- Suggested next action

The panel should make it clear whether a task is ready to implement or still needs clarification.

### 6. Quality Review View

Use `TASK_QUALITY_AUDIT.md` and the issue files.

Show:

- Hand-written tasks: 15
- Enhanced generated tasks: 60
- Any task still missing `Expected Touch Points`
- Any task still missing `Risks & Review Focus`
- Any task still containing legacy or generic template language

This view should help identify weak task specs before coding starts.

## Visual Design Direction

Use a clean technical dashboard style.

Design principles:

- Dense but readable
- Fast scanning over decoration
- Clear color system
- No playful styling
- Strong distinction between blockers, ready tasks, and high-risk tasks
- Keep node labels compact

Suggested category colors:

- Infra: indigo
- DB: green
- API / Mock: yellow
- Command / Query: orange
- UI: blue
- Test: pink
- Security / Performance / Cost: gray

Complexity badges:

- `L`: low emphasis
- `M`: medium emphasis
- `H`: strong warning emphasis

## Interaction Details

### Node Hover

On hover:

- Highlight direct dependencies
- Highlight direct blockers
- Dim unrelated nodes
- Show compact tooltip with task title, sprint, complexity

### Node Click

On click:

- Keep the node selected
- Open detail panel
- Show upstream/downstream count
- Show source issue file path
- Provide CTA: `Open Issue`, `Mark As Next`, `Show Critical Path`

### Search

Search should match:

- `taskId`
- title
- epic
- category

Search results should zoom or scroll to matching nodes.

### Filters

Filters should be combinable.

Required filters:

- Sprint
- Category
- Complexity
- Quality status
- Has blockers
- Is blocked
- Is independent
- Is critical path

## Data Extraction Guidance

If implementing as a live prototype:

1. Parse `06_MVP_Task_Breakdown.md` tables for task rows.
2. Convert `Dependencies` into directed graph edges.
3. Derive `blocks` by reversing the dependency map.
4. Parse each `ISSUE_*.md` file for:
   - `Expected Touch Points`
   - `Acceptance Criteria`
   - `Risks & Review Focus`
   - `Quality Note`
5. Use `TASK_DEPENDENCY_DETAIL_DIAGRAM.md` only as a verification aid, not as the primary data source.

## Prototype Deliverables

Create a clickable prototype that includes:

- Overview dashboard
- Full dependency graph
- Sprint flow view
- Critical path view
- Task detail panel
- Quality review view

If code is required, prefer:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Flow or equivalent graph library

If static design is required, provide:

- Desktop frame
- Tablet frame if practical
- Mobile fallback concept
- Component inventory
- Interaction notes

## Acceptance Criteria

The prototype is successful if:

- All 75 tasks can be represented.
- Every dependency edge from `06_MVP_Task_Breakdown.md` is visible or traceable.
- A user can identify the next startable tasks in under 10 seconds.
- A user can identify the CSV, Alert, and AI Review critical paths without reading the full Markdown.
- A user can open a task detail and understand what it depends on, what it blocks, and what risks to review.
- The design makes high-complexity and high-risk tasks visually obvious.

## Prompt To Use

```text
You are a senior product designer and frontend prototyper.

Create an interactive UI/UX prototype for visualizing the MVP task dependency plan of an Emotional-Control Investment SaaS.

Use these source documents as the single source of truth:
- TASKS/06_MVP_Task_Breakdown.md
- TASKS/TASK_DEPENDENCY_DETAIL_DIAGRAM.md
- TASKS/TASK_QUALITY_AUDIT.md
- TASKS/ISSUE_*.md

The prototype must represent all 75 individual TASK nodes and their dependencies. Each node should preserve the original task ID, such as DB-004, CMD-CSV-003, UI-ALERT-002, TEST-007.

Design the following screens:
1. Overview dashboard
2. Full dependency graph
3. Sprint flow view
4. Critical path view
5. Task detail panel
6. Quality review view

The graph must support search, filtering by sprint/category/complexity/quality status, hover dependency highlighting, selected-node detail panel, and critical path toggles.

Use a clean technical dashboard style. Prioritize readability, dependency clarity, and execution planning. Avoid decorative visuals. Make high-complexity and high-risk tasks obvious.

Important constraints:
- Do not use plans-prompt as current implementation truth.
- The current scope is 05_SRS_v1.md v1.3.
- The MVP uses CSV upload and Gemini review, not broker OpenAPI/OAuth/Cron real-time sync.

Deliver a clickable prototype with clear component structure, realistic task data, and concise interaction notes.
```

## Notes For Future Implementation

The prototype can later become an internal project planning tool. If implemented as a real app, keep the task data source file-based at first and avoid adding a database until task status tracking becomes necessary.
