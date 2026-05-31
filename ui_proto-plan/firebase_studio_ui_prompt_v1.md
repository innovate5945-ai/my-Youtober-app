# 💻 Cursor AI Prompt: [UI-ALERT-001] 알람 설정 화면 구현 명세

당신은 Next.js App Router, Tailwind CSS, shadcn/ui 환경에서 프론트엔드 UI 컴포넌트를 개발하고 검증하는 시니어 프론트엔드 엔지니어이자 테스트 자동화 전문가입니다. 아래 명세를 바탕으로 컴포넌트 코드와 테스트 코드를 각각 분리하여 작성해주세요.

---

## 🛠️ 1. 기술 스택 및 제약 사항 (Technical Constraints)
- **Framework:** Next.js 14+ App Router (Client Component: `"use client"`)
- **Styling & UI:** Tailwind CSS, shadcn/ui (`Card`, `Slider`, `Input`, `Button`, `Label`)
- **Language:** TypeScript 엄격 모드 (Strict-compatible) 준수, 인터페이스/타입 명시 필수
- **Quality:** 로딩, 에러, 빈 데이터, 성공 상태에 대한 시각적 피드백 로직 포함

---

## 🎯 2. 컴포넌트 기능 사양: `components/alert-setting-form.tsx`

### [시나리오 및 인터랙션]
1. **손실폭 설정 슬라이더 (Slider):**
   - 범위: 최소 `1%` ~ 최대 `20%` (기본값: `5%`)
   - 슬라이더 상단에 현재 설정된 값이 실시간으로 렌더링되어야 합니다. (예: `"현재 설정: 당일 -5% 손실 시 제한"`)
2. **매매횟수 상한 입력 필드 (Input):**
   - 숫자형 입력 필드로, 기본값은 `5`회입니다. 오른쪽 또는 내부에 `"회"` 단위가 표시되어야 합니다.
3. **실시간 인라인 에러 유효성 검사 (Inline Error):**
   - 사용자가 매매횟수에 `0`, 음수, 혹은 빈 값(empty)을 입력하면 인풋 필드 하단에 즉시 빨간색 에러 메시지를 표시합니다: `⚠ 매매 횟수는 최소 1회 이상 입력해야 합니다.`
   - 에러 상태일 경우, 하단의 `"설정 저장"` 버튼은 `disabled` 처리됩니다.
4. **상태별 피드백 (State Management):**
   - `isLoading` 프로프가 `true`일 경우, 스켈레톤 UI 또는 로딩 스피너를 보여줍니다.
   - `isError` 프로프가 `true`일 경우, 상단에 에러 알림 배너를 보여줍니다.
   - 저장 성공 시 `Success` 피드백을 토스트(Toast) 또는 하단 텍스트로 노출합니다.

---

## 🧪 3. 테스트 사양: `__tests__/alert-setting-form.test.tsx`
`Jest`와 `React Testing Library`를 사용하여 다음 3가지 공통 인수 조건과 기능 세부 요구사항을 `describe`/`it` 블록으로 명시하여 작성하세요.

### [필수 테스트 케이스]
1. **Happy Path (정상 렌더링):**
   - 슬라이더와 입력 필드가 기본값(5%, 5회)과 적절한 단위(%, 회)를 가지고 데스크탑/모바일 환경에서 깨짐 없이 렌더링되는지 검증
2. **Edge States (상태별 피드백):**
   - `isLoading`, `isError`, `success` 상태에 따라 UI가 명확한 피드백을 주는지 검증
   - 입력 필드에 `0` 또는 음수를 입력했을 때 인라인 에러 메시지가 즉시 나타나고 저장 버튼이 `disabled` 되는지 검증
3. **Accessibility (접근성):**
   - 슬라이더와 인풋 필드에 논리적인 포커스 이동이 가능한지, 적절한 `aria-label` 또는 `htmlFor`가 연결되어 스크린 리더가 인식할 수 있는지 검증

---

## 📝 출력 요구사항 (Output Requirements)
1. **UI 컴포넌트 코드 (`alert-setting-form.tsx`)**와 **테스트 코드 (`alert-setting-form.test.tsx`)**를 코드 블록으로 완전히 분리하여 작성하세요.
2. 하드코딩된 민감 정보 없이, 확장 가능한 구조의 Clean Code로 작성하세요.