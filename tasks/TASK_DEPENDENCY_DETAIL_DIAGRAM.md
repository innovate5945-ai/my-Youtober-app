# TASK Dependency Detail Diagram

> Source: `06_MVP_Task_Breakdown.md`  
> Scope: 75 individual TASK nodes  
> Rule: Edges follow the `Dependencies` column in the task breakdown.  
> Note: Mermaid node identifiers omit hyphens for compatibility, but node labels preserve the original TASK IDs.

---

## Full Dependency Graph

```mermaid
flowchart TD
    %% Infra
    INFRA001["INFRA-001<br/>Next.js project init"]
    INFRA002["INFRA-002<br/>Vercel deploy setup"]
    INFRA003["INFRA-003<br/>Supabase Pro setup"]

    %% DB
    DB001["DB-001<br/>Supabase + Next.js client"]
    DB002["DB-002<br/>USER schema"]
    DB003["DB-003<br/>ACCOUNT schema"]
    DB004["DB-004<br/>TRADE schema"]
    DB005["DB-005<br/>ALERT_RULE schema"]
    DB006["DB-006<br/>ALERT_LOG schema"]
    DB007["DB-007<br/>TRADE_REVIEW schema"]
    DB008["DB-008<br/>RLS policies"]

    %% API contracts
    API001["API-001<br/>Auth DTO"]
    API002["API-002<br/>Trades upload DTO"]
    API003["API-003<br/>Trades query DTO"]
    API004["API-004<br/>Alert rules DTO"]
    API005["API-005<br/>Reviews DTO"]
    API006["API-006<br/>Dashboard stats DTO"]

    %% Mock
    MOCK001["MOCK-001<br/>Auth mock"]
    MOCK002["MOCK-002<br/>CSV upload mock"]
    MOCK003["MOCK-003<br/>Trades mock"]
    MOCK004["MOCK-004<br/>AI review mock"]
    MOCK005["MOCK-005<br/>Dashboard mock"]

    %% Auth
    CMDAUTH001["CMD-AUTH-001<br/>Signup action"]
    CMDAUTH002["CMD-AUTH-002<br/>Login/session action"]
    UIAUTH001["UI-AUTH-001<br/>Auth UI"]

    %% CSV
    CMDCSV001["CMD-CSV-001<br/>Client file validation"]
    CMDCSV002["CMD-CSV-002<br/>Server CSV validation"]
    CMDCSV003["CMD-CSV-003<br/>CSV parsing/normalization"]
    CMDCSV004["CMD-CSV-004<br/>File hash duplicate check"]
    CMDCSV005["CMD-CSV-005<br/>Bulk insert trades"]
    QRYCSV001["QRY-CSV-001<br/>Trades query"]
    UICSV001["UI-CSV-001<br/>CSV upload UI"]

    %% Alerts
    CMDALERT001["CMD-ALERT-001<br/>Create alert rule"]
    CMDALERT002["CMD-ALERT-002<br/>Loss threshold evaluation"]
    CMDALERT003["CMD-ALERT-003<br/>Alert log + cooldown"]
    CMDALERT004["CMD-ALERT-004<br/>Email alert"]
    CMDALERT005["CMD-ALERT-005<br/>Trade-count brake"]
    CMDALERT006["CMD-ALERT-006<br/>Weekly impulsive trading report"]
    QRYALERT001["QRY-ALERT-001<br/>Alert rules query"]
    QRYALERT002["QRY-ALERT-002<br/>Cooldown query"]
    UIALERT001["UI-ALERT-001<br/>Alert settings UI"]
    UIALERT002["UI-ALERT-002<br/>Alert modal + cooldown banner"]

    %% Review
    CMDREVIEW001["CMD-REVIEW-001<br/>Vercel AI SDK + Gemini setup"]
    CMDREVIEW002["CMD-REVIEW-002<br/>Review prompt assembly"]
    CMDREVIEW003["CMD-REVIEW-003<br/>Gemini response + save review"]
    CMDREVIEW004["CMD-REVIEW-004<br/>Gemini JSON retry"]
    CMDREVIEW005["CMD-REVIEW-005<br/>CSV upload -> review pipeline"]
    CMDREVIEW006["CMD-REVIEW-006<br/>Weekly review PDF"]
    QRYREVIEW001["QRY-REVIEW-001<br/>Review list query"]
    QRYREVIEW002["QRY-REVIEW-002<br/>Review detail query"]
    UIREVIEW001["UI-REVIEW-001<br/>Review list UI"]
    UIREVIEW002["UI-REVIEW-002<br/>Review detail UI"]

    %% Dashboard
    QRYDASH001["QRY-DASH-001<br/>Dashboard stats query"]
    QRYDASH002["QRY-DASH-002<br/>Report data query"]
    UIDASH001["UI-DASH-001<br/>Dashboard main UI"]
    UIDASH002["UI-DASH-002<br/>Report UI"]

    %% Tests
    TEST001["TEST-001<br/>Alert rule validation test"]
    TEST002["TEST-002<br/>Loss threshold alert test"]
    TEST003["TEST-003<br/>Cooldown banner test"]
    TEST004["TEST-004<br/>CSV parse/insert E2E test"]
    TEST005["TEST-005<br/>CSV header error test"]
    TEST006["TEST-006<br/>Duplicate upload test"]
    TEST007["TEST-007<br/>Gemini review integration test"]
    TEST008["TEST-008<br/>Zero-trade review test"]
    TEST009["TEST-009<br/>Dashboard render E2E test"]
    TEST010["TEST-010<br/>Trade-count brake test"]
    TEST011["TEST-011<br/>Gemini retry test"]

    %% NFR / Security / Cost
    SEC001["SEC-001<br/>TLS check"]
    SEC002["SEC-002<br/>RLS isolation test"]
    SEC003["SEC-003<br/>PIPA consent/deletion"]
    PERF001["PERF-001<br/>Dashboard p95 test"]
    PERF002["PERF-002<br/>CSV parse/insert perf test"]
    PERF003["PERF-003<br/>Gemini review latency test"]
    PERF004["PERF-004<br/>Alert queue latency test"]
    COST001["COST-001<br/>Monthly infra cost check"]

    %% Infra and DB dependencies
    INFRA001 --> INFRA002
    INFRA001 --> INFRA003
    INFRA003 --> DB001
    DB001 --> DB002
    DB002 --> DB003
    DB003 --> DB004
    DB002 --> DB005
    DB005 --> DB006
    DB002 --> DB007
    DB002 --> DB008
    DB003 --> DB008
    DB004 --> DB008
    DB005 --> DB008
    DB006 --> DB008
    DB007 --> DB008

    %% API -> Mock
    API001 --> MOCK001
    API002 --> MOCK002
    API003 --> MOCK003
    API005 --> MOCK004
    API006 --> MOCK005

    %% Auth
    DB002 --> CMDAUTH001
    API001 --> CMDAUTH001
    CMDAUTH001 --> CMDAUTH002
    MOCK001 --> UIAUTH001

    %% CSV
    API002 --> CMDCSV001
    DB004 --> CMDCSV002
    API002 --> CMDCSV002
    CMDCSV002 --> CMDCSV003
    DB004 --> CMDCSV004
    CMDCSV003 --> CMDCSV005
    CMDCSV004 --> CMDCSV005
    DB004 --> QRYCSV001
    API003 --> QRYCSV001
    MOCK002 --> UICSV001

    %% Alerts
    DB005 --> CMDALERT001
    API004 --> CMDALERT001
    CMDCSV005 --> CMDALERT002
    DB005 --> CMDALERT002
    CMDALERT002 --> CMDALERT003
    DB006 --> CMDALERT003
    CMDALERT003 --> CMDALERT004
    DB005 --> CMDALERT005
    CMDCSV005 --> CMDALERT005
    CMDALERT003 --> CMDALERT006
    DB005 --> QRYALERT001
    DB006 --> QRYALERT002
    MOCK005 --> UIALERT001
    QRYALERT002 --> UIALERT002

    %% Review
    DB001 --> CMDREVIEW001
    CMDREVIEW001 --> CMDREVIEW002
    DB004 --> CMDREVIEW002
    CMDREVIEW002 --> CMDREVIEW003
    DB007 --> CMDREVIEW003
    CMDREVIEW003 --> CMDREVIEW004
    CMDCSV005 --> CMDREVIEW005
    CMDREVIEW003 --> CMDREVIEW005
    CMDREVIEW003 --> CMDREVIEW006
    DB007 --> QRYREVIEW001
    DB007 --> QRYREVIEW002
    MOCK004 --> UIREVIEW001
    MOCK004 --> UIREVIEW002

    %% Dashboard
    DB004 --> QRYDASH001
    API006 --> QRYDASH001
    DB004 --> QRYDASH002
    DB006 --> QRYDASH002
    MOCK005 --> UIDASH001
    QRYDASH002 --> UIDASH002

    %% Tests
    CMDALERT001 --> TEST001
    CMDALERT002 --> TEST002
    CMDALERT003 --> TEST002
    CMDALERT003 --> TEST003
    QRYALERT002 --> TEST003
    CMDCSV003 --> TEST004
    CMDCSV005 --> TEST004
    CMDCSV002 --> TEST005
    CMDCSV004 --> TEST006
    CMDREVIEW003 --> TEST007
    CMDREVIEW005 --> TEST008
    QRYDASH001 --> TEST009
    UIDASH001 --> TEST009
    CMDALERT005 --> TEST010
    CMDREVIEW004 --> TEST011

    %% NFR / Security / Cost
    INFRA002 --> SEC001
    DB008 --> SEC002
    DB002 --> SEC003
    QRYDASH001 --> PERF001
    CMDCSV005 --> PERF002
    CMDREVIEW003 --> PERF003
    CMDALERT004 --> PERF004
    INFRA002 --> COST001
    INFRA003 --> COST001

    classDef infra fill:#eef2ff,stroke:#6366f1,color:#111827
    classDef db fill:#ecfdf5,stroke:#10b981,color:#111827
    classDef api fill:#fefce8,stroke:#eab308,color:#111827
    classDef cmd fill:#fff7ed,stroke:#f97316,color:#111827
    classDef ui fill:#eff6ff,stroke:#3b82f6,color:#111827
    classDef test fill:#fdf2f8,stroke:#ec4899,color:#111827
    classDef nfr fill:#f3f4f6,stroke:#6b7280,color:#111827

    class INFRA001,INFRA002,INFRA003 infra
    class DB001,DB002,DB003,DB004,DB005,DB006,DB007,DB008 db
    class API001,API002,API003,API004,API005,API006,MOCK001,MOCK002,MOCK003,MOCK004,MOCK005 api
    class CMDAUTH001,CMDAUTH002,CMDCSV001,CMDCSV002,CMDCSV003,CMDCSV004,CMDCSV005,CMDALERT001,CMDALERT002,CMDALERT003,CMDALERT004,CMDALERT005,CMDALERT006,CMDREVIEW001,CMDREVIEW002,CMDREVIEW003,CMDREVIEW004,CMDREVIEW005,CMDREVIEW006,QRYCSV001,QRYALERT001,QRYALERT002,QRYREVIEW001,QRYREVIEW002,QRYDASH001,QRYDASH002 cmd
    class UIAUTH001,UICSV001,UIALERT001,UIALERT002,UIREVIEW001,UIREVIEW002,UIDASH001,UIDASH002 ui
    class TEST001,TEST002,TEST003,TEST004,TEST005,TEST006,TEST007,TEST008,TEST009,TEST010,TEST011 test
    class SEC001,SEC002,SEC003,PERF001,PERF002,PERF003,PERF004,COST001 nfr
```

---

## Implementation-Flow View

This diagram keeps the same individual TASK nodes but emphasizes the expected execution flow by layer.

```mermaid
flowchart LR
    subgraph S0["Sprint 0: Contract / Infra / Data"]
        INFRA001["INFRA-001"] --> INFRA002["INFRA-002"]
        INFRA001 --> INFRA003["INFRA-003"]
        INFRA003 --> DB001["DB-001"] --> DB002["DB-002"]
        DB002 --> DB003["DB-003"] --> DB004["DB-004"]
        DB002 --> DB005["DB-005"] --> DB006["DB-006"]
        DB002 --> DB007["DB-007"]
        DB002 --> DB008["DB-008"]
        DB003 --> DB008
        DB004 --> DB008
        DB005 --> DB008
        DB006 --> DB008
        DB007 --> DB008
        API001["API-001"] --> MOCK001["MOCK-001"]
        API002["API-002"] --> MOCK002["MOCK-002"]
        API003["API-003"] --> MOCK003["MOCK-003"]
        API005["API-005"] --> MOCK004["MOCK-004"]
        API006["API-006"] --> MOCK005["MOCK-005"]
        API004["API-004"]
    end

    subgraph S1["Sprint 1: Auth + CSV"]
        DB002 --> CMDAUTH001["CMD-AUTH-001"] --> CMDAUTH002["CMD-AUTH-002"]
        API001 --> CMDAUTH001
        MOCK001 --> UIAUTH001["UI-AUTH-001"]
        API002 --> CMDCSV001["CMD-CSV-001"]
        API002 --> CMDCSV002["CMD-CSV-002"]
        DB004 --> CMDCSV002 --> CMDCSV003["CMD-CSV-003"] --> CMDCSV005["CMD-CSV-005"]
        DB004 --> CMDCSV004["CMD-CSV-004"] --> CMDCSV005
        DB004 --> QRYCSV001["QRY-CSV-001"]
        API003 --> QRYCSV001
        MOCK002 --> UICSV001["UI-CSV-001"]
    end

    subgraph S2["Sprint 2: Alerts + Dashboard"]
        DB005 --> CMDALERT001["CMD-ALERT-001"]
        API004 --> CMDALERT001
        CMDCSV005 --> CMDALERT002["CMD-ALERT-002"] --> CMDALERT003["CMD-ALERT-003"] --> CMDALERT004["CMD-ALERT-004"]
        DB006 --> CMDALERT003
        CMDCSV005 --> CMDALERT005["CMD-ALERT-005"]
        DB005 --> CMDALERT005
        CMDALERT003 --> CMDALERT006["CMD-ALERT-006"]
        DB005 --> QRYALERT001["QRY-ALERT-001"]
        DB006 --> QRYALERT002["QRY-ALERT-002"] --> UIALERT002["UI-ALERT-002"]
        MOCK005 --> UIALERT001["UI-ALERT-001"]
        DB004 --> QRYDASH001["QRY-DASH-001"]
        API006 --> QRYDASH001
        DB004 --> QRYDASH002["QRY-DASH-002"] --> UIDASH002["UI-DASH-002"]
        DB006 --> QRYDASH002
        MOCK005 --> UIDASH001["UI-DASH-001"]
    end

    subgraph S3["Sprint 3: AI Review + Tests + NFR"]
        DB001 --> CMDREVIEW001["CMD-REVIEW-001"] --> CMDREVIEW002["CMD-REVIEW-002"] --> CMDREVIEW003["CMD-REVIEW-003"]
        DB004 --> CMDREVIEW002
        DB007 --> CMDREVIEW003
        CMDREVIEW003 --> CMDREVIEW004["CMD-REVIEW-004"]
        CMDCSV005 --> CMDREVIEW005["CMD-REVIEW-005"]
        CMDREVIEW003 --> CMDREVIEW005
        CMDREVIEW003 --> CMDREVIEW006["CMD-REVIEW-006"]
        DB007 --> QRYREVIEW001["QRY-REVIEW-001"]
        DB007 --> QRYREVIEW002["QRY-REVIEW-002"]
        MOCK004 --> UIREVIEW001["UI-REVIEW-001"]
        MOCK004 --> UIREVIEW002["UI-REVIEW-002"]
        CMDALERT001 --> TEST001["TEST-001"]
        CMDALERT002 --> TEST002["TEST-002"]
        CMDALERT003 --> TEST002
        CMDALERT003 --> TEST003["TEST-003"]
        QRYALERT002 --> TEST003
        CMDCSV003 --> TEST004["TEST-004"]
        CMDCSV005 --> TEST004
        CMDCSV002 --> TEST005["TEST-005"]
        CMDCSV004 --> TEST006["TEST-006"]
        CMDREVIEW003 --> TEST007["TEST-007"]
        CMDREVIEW005 --> TEST008["TEST-008"]
        QRYDASH001 --> TEST009["TEST-009"]
        UIDASH001 --> TEST009
        CMDALERT005 --> TEST010["TEST-010"]
        CMDREVIEW004 --> TEST011["TEST-011"]
        INFRA002 --> SEC001["SEC-001"]
        DB008 --> SEC002["SEC-002"]
        DB002 --> SEC003["SEC-003"]
        QRYDASH001 --> PERF001["PERF-001"]
        CMDCSV005 --> PERF002["PERF-002"]
        CMDREVIEW003 --> PERF003["PERF-003"]
        CMDALERT004 --> PERF004["PERF-004"]
        INFRA002 --> COST001["COST-001"]
        INFRA003 --> COST001
    end
```

---

## High-Risk Critical Paths

### CSV Ingestion Path

```mermaid
flowchart LR
    API002["API-002"] --> CMDCSV001["CMD-CSV-001"]
    API002 --> CMDCSV002["CMD-CSV-002"]
    DB004["DB-004"] --> CMDCSV002
    CMDCSV002 --> CMDCSV003["CMD-CSV-003"]
    DB004 --> CMDCSV004["CMD-CSV-004"]
    CMDCSV003 --> CMDCSV005["CMD-CSV-005"]
    CMDCSV004 --> CMDCSV005
    CMDCSV005 --> TEST004["TEST-004"]
    CMDCSV002 --> TEST005["TEST-005"]
    CMDCSV004 --> TEST006["TEST-006"]
    CMDCSV005 --> PERF002["PERF-002"]
```

### Impulsive-Trading Alert Path

```mermaid
flowchart LR
    DB005["DB-005"] --> CMDALERT001["CMD-ALERT-001"]
    API004["API-004"] --> CMDALERT001
    CMDCSV005["CMD-CSV-005"] --> CMDALERT002["CMD-ALERT-002"]
    DB005 --> CMDALERT002
    CMDALERT002 --> CMDALERT003["CMD-ALERT-003"]
    DB006["DB-006"] --> CMDALERT003
    CMDALERT003 --> CMDALERT004["CMD-ALERT-004"]
    CMDALERT003 --> CMDALERT006["CMD-ALERT-006"]
    DB006 --> QRYALERT002["QRY-ALERT-002"]
    QRYALERT002 --> UIALERT002["UI-ALERT-002"]
    CMDALERT001 --> TEST001["TEST-001"]
    CMDALERT002 --> TEST002["TEST-002"]
    CMDALERT003 --> TEST002
    CMDALERT003 --> TEST003["TEST-003"]
    QRYALERT002 --> TEST003
    CMDALERT004 --> PERF004["PERF-004"]
```

### AI Review Path

```mermaid
flowchart LR
    DB001["DB-001"] --> CMDREVIEW001["CMD-REVIEW-001"]
    CMDREVIEW001 --> CMDREVIEW002["CMD-REVIEW-002"]
    DB004["DB-004"] --> CMDREVIEW002
    CMDREVIEW002 --> CMDREVIEW003["CMD-REVIEW-003"]
    DB007["DB-007"] --> CMDREVIEW003
    CMDREVIEW003 --> CMDREVIEW004["CMD-REVIEW-004"]
    CMDCSV005["CMD-CSV-005"] --> CMDREVIEW005["CMD-REVIEW-005"]
    CMDREVIEW003 --> CMDREVIEW005
    CMDREVIEW003 --> CMDREVIEW006["CMD-REVIEW-006"]
    DB007 --> QRYREVIEW001["QRY-REVIEW-001"]
    DB007 --> QRYREVIEW002["QRY-REVIEW-002"]
    MOCK004["MOCK-004"] --> UIREVIEW001["UI-REVIEW-001"]
    MOCK004 --> UIREVIEW002["UI-REVIEW-002"]
    CMDREVIEW003 --> TEST007["TEST-007"]
    CMDREVIEW005 --> TEST008["TEST-008"]
    CMDREVIEW004 --> TEST011["TEST-011"]
    CMDREVIEW003 --> PERF003["PERF-003"]
```

---

## Orphan / Independent Contract Nodes

These tasks have `None` dependencies and can be started immediately.

- `INFRA-001`
- `API-001`
- `API-002`
- `API-003`
- `API-004`
- `API-005`
- `API-006`

`API-004` currently has no mock task in `06_MVP_Task_Breakdown.md`, but it directly feeds `CMD-ALERT-001`.
