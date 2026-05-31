# my-Youtober

> 충동 매매를 강제로 멈추는 매매 규율 도우미.
> 매매내역 CSV만 올리면 손실 한도 도달 시 강제 알림·쿨타임, 3분 복기 일지, 승률·MDD 통계가 자동으로 완성됩니다.

Next.js(App Router) + TypeScript + Tailwind CSS + shadcn/ui 기반 프로토타입입니다. 외부 서비스(Supabase, Vercel, Gemini, 이메일 발송)가 필요한 영역은 mock / in-memory 경계로 대체되어 로컬에서 전체 사용자 흐름을 체험할 수 있습니다.

---

## 화면 구성 (Routes)

| 경로 | 설명 | 비고 |
|------|------|------|
| `/` | **랜딩페이지** — 고객 Hook 단계 | 전면 배치. CTA로 콘솔 진입 |
| `/console` | **MVP 콘솔** — Auth·CSV·Alert·Dashboard·Review 전체 흐름 | 랜딩 CTA로만 접근 |
| `/alerts/settings` | 알람 설정 단독 화면 (UI-ALERT-001) | — |

랜딩페이지는 "현재 만들어진 서비스 페이지(`/console`)"보다 앞단에 배치된 고객 유입(Hook) 레이어이며,
실제 서비스 콘솔은 랜딩의 **CTA(지금 무료로 시작하기)** 를 통해 진입합니다.

### 랜딩페이지 전략 요약

- **서비스 유형:** C 유형(결과 지향형, Macaly 전략) — "넣으면 나온다" Input → Engine → Output
- **핵심 코어 요소:** 히어로(헤드라인+서브헤드+제품 목업), 반복 CTA(5개 지점), 신뢰 증거(지표·로고·베타), 혜택 중심 가치 제안
- **C 유형 선택 요소:** Input-Output 다이어그램, 결과물 갤러리, Before/After ROI 비교표
- **한 방(Kick):** 효율성 수치 — 복기 30분→3분, 기록 정확도 99.9%, 월 비용 67~83%↓, 충동매매 50%↓

자세한 자가 평가는 [`docs/LANDING_PAGE_EVALUATION.md`](./docs/LANDING_PAGE_EVALUATION.md) 참고.

---

## 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 (기본 3000 포트)
npm run dev

# 포트 지정 실행 예시
npm run dev -- -p 5173
```

브라우저에서 `http://localhost:3000` (또는 지정 포트) 접속.

### 기타 스크립트

```bash
npm run build   # 프로덕션 빌드
npm start       # 빌드 결과 실행
npm run lint    # ESLint
npm test        # Jest 테스트
```

---

## 프로젝트 구조

```
src/
├─ app/
│  ├─ page.tsx                # 홈 = 랜딩페이지
│  ├─ console/page.tsx        # MVP 콘솔 (서비스 페이지)
│  ├─ alerts/settings/page.tsx
│  ├─ layout.tsx              # 메타데이터 / 전역 레이아웃
│  └─ globals.css
├─ components/
│  ├─ landing-page.tsx        # 랜딩페이지 (고객 Hook)
│  ├─ mvp-console.tsx         # 전체 흐름 콘솔
│  ├─ alert-setting-form.tsx  # 알람 설정 폼 (UI-ALERT-001)
│  └─ ui/                     # shadcn/ui 기반 프리미티브
├─ actions/
│  └─ mvp-actions.ts          # Server Action 형태 mock
└─ lib/
   ├─ mvp-workflow.ts         # 타입·mock 데이터·계산 로직
   └─ utils.ts
```

---

## 핵심 기능 (mock 경계)

| 영역 | 상태 | 비고 |
|------|------|------|
| Auth (로그인/세션) | mock | `loginWithMockCredentials` |
| CSV 업로드/파싱 | mock | 확장자·중복 해시 검증 |
| 알람 규칙·쿨타임 | mock | 손실폭/매매횟수 임계치 |
| 통계 대시보드 | in-memory 계산 | 승률·MDD·매매횟수·손익 |
| AI 복기 일지 | mock | Gemini 응답 대체 |
| Supabase RLS / Vercel / 이메일 | 미연동 | 경계만 문서화 |

> 본 화면은 mock 데이터 기반 프로토타입이며 투자 자문이 아닙니다.

---

## 테스트

```bash
npm test
```

- `src/components/__tests__/alert-setting-form.test.tsx` — 알람 설정 폼 UI/접근성
- `src/lib/__tests__/mvp-workflow.test.ts` — Auth/CSV/Alert/Dashboard/Review mock 워크플로우

---

## 참고 문서

- [`docs/LANDING_PAGE_EVALUATION.md`](./docs/LANDING_PAGE_EVALUATION.md) — 랜딩페이지 체크리스트 평가
- [`docs/00_PRD_v1.md`](./docs/00_PRD_v1.md) — 제품 요구사항
- [`docs/IMPLEMENTATION_STATUS.md`](./docs/IMPLEMENTATION_STATUS.md) — 구현 현황
