import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { MvpConsole } from "@/components/mvp-console";

export default function ConsolePage(): JSX.Element {
  return (
    <div>
      <div className="border-b bg-background">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            랜딩으로 돌아가기
          </Link>
          <span className="text-sm font-semibold tracking-tight">
            my-Youtober 콘솔
          </span>
        </div>
      </div>
      <MvpConsole />
    </div>
  );
}
