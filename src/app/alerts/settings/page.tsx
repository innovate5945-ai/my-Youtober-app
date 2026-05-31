import { AlertSettingForm } from "@/components/alert-setting-form";

export default function AlertSettingsPage(): JSX.Element {
  // NOTE: For UI-ALERT-001 we mount the form with default values. A future
  // Server Action will hydrate `initialValues` and pass `onSubmit`.
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-16">
      <header className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          UI-ALERT-001
        </p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          알람 설정
        </h1>
        <p className="text-sm text-muted-foreground">
          손실폭과 매매 횟수 임계치를 조정하세요. 변경 사항은 저장 후 즉시 적용됩니다.
        </p>
      </header>

      <AlertSettingForm />
    </main>
  );
}
