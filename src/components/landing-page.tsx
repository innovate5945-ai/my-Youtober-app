import Image from "next/image";
import Link from "next/link";
import {
  AlarmClock,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  Gauge,
  LineChart,
  ShieldCheck,
  Sparkles,
  Upload,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import heroDashboard from "../../public/hero-dashboard.png";

const CONSOLE_HREF = "/console";

/**
 * Landing page (customer Hook layer).
 *
 * Service type: C (결과 지향형 / Outcome-driven, Macaly 전략).
 * 매매내역 CSV를 넣으면 강제 알림·복기·통계가 나오는 "Input → Engine → Output"
 * 구조를 전면에 세우고, 기존 콘솔(/console)은 CTA로만 접근하도록 배치한다.
 */
export function LandingPage(): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <SocialProofStrip />
        <HowItWorks />
        <ValueProps />
        <OutcomeGallery />
        <RoiComparison />
        <MidCtaBand />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Header — CTA placement #1 (sticky top)                                      */
/* -------------------------------------------------------------------------- */

function SiteHeader(): JSX.Element {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShieldCheck className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-base font-semibold tracking-tight">
            my-Youtober
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <a href="#how" className="transition-colors hover:text-foreground">
            작동 방식
          </a>
          <a href="#value" className="transition-colors hover:text-foreground">
            핵심 가치
          </a>
          <a href="#outcome" className="transition-colors hover:text-foreground">
            결과물
          </a>
          <a href="#roi" className="transition-colors hover:text-foreground">
            효율
          </a>
        </nav>
        <Button asChild size="sm">
          <Link href={CONSOLE_HREF}>지금 무료로 시작하기</Link>
        </Button>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero — CTA placement #2                                                     */
/* -------------------------------------------------------------------------- */

function Hero(): JSX.Element {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(138,178,255,0.25),transparent)]"
      />
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-28">
        <div className="space-y-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            감정 매매를 멈추는 가장 빠른 방법
          </span>

          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            충동 매매를 강제로 멈춰,
            <br />
            <span className="text-[hsl(213,100%,84%)]">계좌를 지킵니다.</span>
          </h1>

          <p className="max-w-xl text-base leading-7 text-primary-foreground/80 sm:text-lg">
            매매내역 CSV만 올리면 끝. 손실 한도에 닿는 순간 <strong>강제 알림과
            쿨타임</strong>이 작동하고, 퇴근 후엔 <strong>3분 복기 일지</strong>와
            승률·MDD 통계가 자동으로 완성됩니다.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              <Link href={CONSOLE_HREF}>
                지금 무료로 시작하기
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
            >
              <a href="#how">작동 방식 먼저 보기</a>
            </Button>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
            <HeroStat value="30분 → 3분" label="복기 시간" />
            <HeroStat value="50% ↓" label="충동 매매" />
            <HeroStat value="99.9%" label="기록 정확도" />
          </dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroStat({ value, label }: { value: string; label: string }): JSX.Element {
  return (
    <div>
      <dt className="text-2xl font-bold tracking-tight sm:text-3xl">{value}</dt>
      <dd className="mt-1 text-xs text-primary-foreground/70 sm:text-sm">
        {label}
      </dd>
    </div>
  );
}

/** 실제 제품 화면 미리보기 이미지로 서비스 정체성을 직관화. */
function HeroVisual(): JSX.Element {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-2 shadow-2xl ring-1 ring-white/10 backdrop-blur sm:p-3">
        <Image
          src={heroDashboard}
          alt="my-Youtober 대시보드 미리보기 — 강제 알림·쿨타임, 승률·MDD 통계, 복기 일지"
          priority
          placeholder="blur"
          sizes="(min-width: 1024px) 48vw, 100vw"
          className="h-auto w-full rounded-xl"
        />
      </div>

      <div className="absolute -bottom-4 -left-4 hidden rounded-xl border bg-background p-3 text-foreground shadow-lg sm:block">
        <p className="flex items-center gap-2 text-xs font-medium">
          <FileText className="h-4 w-4 text-primary" aria-hidden />
          복기 일지 자동 생성 완료
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Social proof — 신뢰의 증거                                                   */
/* -------------------------------------------------------------------------- */

function SocialProofStrip(): JSX.Element {
  const brokers = ["키움증권", "토스증권", "NH투자증권", "삼성증권", "미래에셋"];

  return (
    <section className="border-b bg-muted/40">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground">
          주요 증권사 매매내역(CSV) 연동 지원 · Closed Beta 선착순 300명 모집 중
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {brokers.map((broker) => (
            <span
              key={broker}
              className="text-base font-semibold tracking-tight text-muted-foreground/70 grayscale"
            >
              {broker}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* How it works — Input → Engine → Output (C 유형 핵심)                         */
/* -------------------------------------------------------------------------- */

function HowItWorks(): JSX.Element {
  return (
    <section id="how" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="작동 방식"
        title="넣으면, 나옵니다"
        description="복잡한 증권 API 연동도, 수기 엑셀 정리도 필요 없습니다. 매매내역만 올리면 규율 엔진이 알아서 처리합니다."
      />

      <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <FlowCard
          icon={<Upload className="h-6 w-6" aria-hidden />}
          step="INPUT"
          title="매매내역 CSV 업로드"
          description="키움·토스·NH 등에서 내려받은 거래내역 파일을 그대로 드래그&드롭."
        />
        <FlowArrow />
        <FlowCard
          highlight
          icon={<Zap className="h-6 w-6" aria-hidden />}
          step="ENGINE"
          title="my-Youtober 규율 엔진"
          description="손실 한도·매매횟수 임계치 검증, 누적 손익 계산, 복기 인사이트 생성을 자동 처리."
        />
        <FlowArrow />
        <FlowCard
          icon={<Sparkles className="h-6 w-6" aria-hidden />}
          step="OUTPUT"
          title="알림 · 복기 · 통계"
          description="강제 알림과 쿨타임, 3분 복기 일지, 승률·MDD 대시보드가 한 번에 완성."
        />
      </div>
    </section>
  );
}

function FlowCard({
  icon,
  step,
  title,
  description,
  highlight = false,
}: {
  icon: JSX.Element;
  step: string;
  title: string;
  description: string;
  highlight?: boolean;
}): JSX.Element {
  return (
    <div
      className={
        highlight
          ? "rounded-2xl border-2 border-primary bg-primary/5 p-6 shadow-sm"
          : "rounded-2xl border bg-card p-6 shadow-sm"
      }
    >
      <div
        className={
          highlight
            ? "flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground"
            : "flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-foreground"
        }
      >
        {icon}
      </div>
      <p className="mt-4 text-xs font-semibold tracking-widest text-muted-foreground">
        {step}
      </p>
      <h3 className="mt-1 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
    </div>
  );
}

function FlowArrow(): JSX.Element {
  return (
    <div className="flex items-center justify-center" aria-hidden>
      <ArrowRight className="h-6 w-6 rotate-90 text-muted-foreground lg:rotate-0" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Value proposition — benefit-centric                                         */
/* -------------------------------------------------------------------------- */

function ValueProps(): JSX.Element {
  const items = [
    {
      icon: <AlarmClock className="h-6 w-6" aria-hidden />,
      title: "손실은 의지가 아니라 시스템으로 막습니다",
      description:
        "당일 손실폭·매매횟수 한도에 닿으면 강제 알림과 30분 쿨타임이 추가 매매를 차단합니다. 복수 매매의 악순환을 끊습니다.",
    },
    {
      icon: <FileText className="h-6 w-6" aria-hidden />,
      title: "작심삼일 매매일지에서 해방됩니다",
      description:
        "퇴근 후 30분 정리하던 복기를 3분으로. 손익·패턴·위험도를 정리한 복기 일지가 자동으로 쌓입니다.",
    },
    {
      icon: <BarChart3 className="h-6 w-6" aria-hidden />,
      title: "내 매매 습관이 숫자로 보입니다",
      description:
        "승률, MDD(최대 낙폭), 매매횟수, 뇌동매매 의심 건수까지. 감이 아니라 데이터로 다음 매매를 결정합니다.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6" aria-hidden />,
      title: "내 데이터는 나만 봅니다",
      description:
        "사용자별 논리 격리(RLS)와 암호화 저장을 전제로 설계했습니다. 매매 기록은 안전하게 내 계정에만 귀속됩니다.",
    },
  ];

  return (
    <section id="value" className="border-y bg-muted/40">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="핵심 가치"
          title="기능이 아니라, 당신이 얻을 결과"
          description="my-Youtober는 차트를 하나 더 보여주는 도구가 아닙니다. 매매 규율을 대신 지켜주는 안전장치입니다."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-2xl border bg-card p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Outcome gallery — 결과물 갤러리 (C 유형)                                      */
/* -------------------------------------------------------------------------- */

function OutcomeGallery(): JSX.Element {
  return (
    <section id="outcome" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="결과물 미리보기"
        title="이런 산출물이 자동으로 나옵니다"
        description="업로드 한 번으로 만들어지는 실제 화면 예시입니다."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {/* 강제 알림 */}
        <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="border-b bg-muted/50 px-5 py-3 text-sm font-semibold">
            강제 알림 · 쿨타임
          </div>
          <div className="space-y-3 p-5">
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
              <p className="font-semibold">당일 손실폭 임계치 도달</p>
              <p className="mt-1 text-xs">추가 매수 잠금 · 남은 쿨타임 30분</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <OutcomeMetric label="손실폭 기준" value="5%" />
              <OutcomeMetric label="매매횟수 상한" value="5회" />
            </div>
          </div>
        </article>

        {/* 복기 일지 */}
        <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="border-b bg-muted/50 px-5 py-3 text-sm font-semibold">
            3분 복기 일지
          </div>
          <div className="space-y-3 p-5 text-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">손실 회복 조급함 점검</h3>
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs">
                위험도 72
              </span>
            </div>
            <p className="leading-6 text-muted-foreground">
              오전 수익 이후 오후 진입에서 손절 기준이 늦어졌습니다. 다음 거래 전
              진입 근거를 한 줄로 기록하세요.
            </p>
            <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
              <li>수익 직후 포지션 크기가 커지는 경향</li>
              <li>손실 종목 재진입 간격 20분 미만</li>
            </ul>
          </div>
        </article>

        {/* 통계 대시보드 */}
        <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="border-b bg-muted/50 px-5 py-3 text-sm font-semibold">
            통계 대시보드
          </div>
          <div className="space-y-3 p-5">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <OutcomeMetric label="승률" value="60%" />
              <OutcomeMetric label="MDD" value="11%" />
              <OutcomeMetric label="매매횟수" value="5회" />
              <OutcomeMetric label="누적 손익" value="-112,000" />
            </div>
            <div className="rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
              <LineChart className="mb-1 h-4 w-4 text-primary" aria-hidden />
              주간 뇌동매매 의심 1건 · 손실 직후 30분 쿨타임 권장
            </div>
          </div>
        </article>
      </div>

      <div className="mt-10 flex justify-center">
        <Button asChild size="lg">
          <Link href={CONSOLE_HREF}>
            내 매매내역으로 직접 만들어보기
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function OutcomeMetric({ label, value }: { label: string; value: string }): JSX.Element {
  return (
    <div className="rounded-lg border bg-background p-3">
      <p className="text-[11px] font-medium text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-lg font-bold">{value}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ROI / Before-After — 효율 수치 (C 유형 "한 방")                              */
/* -------------------------------------------------------------------------- */

function RoiComparison(): JSX.Element {
  const rows = [
    { label: "매매 기록 소요 시간", before: "30분+ (수기)", after: "0분 (자동)", delta: "30배 ↑" },
    { label: "복기 시작까지 대기", before: "수 시간", after: "30분 이내", delta: "즉시" },
    { label: "기록 정확도", before: "약 70% (오류·누락)", after: "99.9%", delta: "+30%p" },
    { label: "충동 매매 제어", before: "거의 없음 (<10%)", after: "목표 50% 감소", delta: "+40%p" },
    { label: "월 비용", before: "30만 원 (리딩방)", after: "5~10만 원", delta: "67~83% ↓" },
  ];

  return (
    <section id="roi" className="border-y bg-muted/40">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="도입 효과"
          title="수기 엑셀·리딩방과 비교하면"
          description="내부 벤치마크와 PRD 목표 지표 기준입니다. 시간·정확도·비용 모두 한 방에 정리됩니다."
        />

        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="grid grid-cols-4 gap-2 border-b bg-muted/50 px-4 py-3 text-xs font-semibold text-muted-foreground sm:px-6 sm:text-sm">
            <span>비교 항목</span>
            <span>기존 방식</span>
            <span>my-Youtober</span>
            <span className="text-right">개선</span>
          </div>
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-4 items-center gap-2 border-b px-4 py-4 text-xs last:border-b-0 sm:px-6 sm:text-sm"
            >
              <span className="font-medium">{row.label}</span>
              <span className="text-muted-foreground line-through decoration-destructive/40">
                {row.before}
              </span>
              <span className="font-semibold">{row.after}</span>
              <span className="flex justify-end">
                <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-semibold text-success sm:text-xs">
                  <Gauge className="h-3 w-3" aria-hidden />
                  {row.delta}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Mid CTA band — CTA placement #3                                             */
/* -------------------------------------------------------------------------- */

function MidCtaBand(): JSX.Element {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          오늘의 매매, 감정이 아니라 규율로 끝내세요
        </h2>
        <p className="max-w-2xl text-sm text-primary-foreground/80 sm:text-base">
          설치도, 카드 등록도 필요 없습니다. 샘플 데이터로 1분 만에 전체 흐름을
          체험해보세요.
        </p>
        <Button
          asChild
          size="lg"
          className="bg-white text-primary hover:bg-white/90"
        >
          <Link href={CONSOLE_HREF}>
            무료로 콘솔 열어보기
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
          </Link>
        </Button>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Final CTA — CTA placement #4                                                */
/* -------------------------------------------------------------------------- */

function FinalCta(): JSX.Element {
  const points = [
    "매매내역 CSV 업로드 한 번이면 끝",
    "손실 한도 도달 시 강제 알림 + 쿨타임",
    "3분 복기 일지 · 승률/MDD 통계 자동 생성",
  ];

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-3xl border bg-card p-8 text-center shadow-sm sm:p-12">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          주간 뇌동매매 0회, 오늘부터
        </h2>
        <ul className="mx-auto mt-6 flex max-w-xl flex-col gap-2 text-left text-sm sm:text-base">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-success" aria-hidden />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center">
          <Button asChild size="lg">
            <Link href={CONSOLE_HREF}>
              지금 무료로 시작하기
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          신용카드 불필요 · 샘플 데이터 제공 · 1분 체험
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Footer                                                                      */
/* -------------------------------------------------------------------------- */

function SiteFooter(): JSX.Element {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4" aria-hidden />
          <span className="font-semibold text-foreground">my-Youtober</span>
          <span>· 매매 규율 알림 &amp; 복기 도우미</span>
        </div>
        <p className="text-xs">
          본 화면은 mock 데이터 기반 프로토타입입니다. 투자 자문이 아닙니다.
        </p>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/* Shared                                                                      */
/* -------------------------------------------------------------------------- */

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}): JSX.Element {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
