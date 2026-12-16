import type { ReactNode } from "react";
import {
  APP_DESCRIPTION,
  APP_MARK,
  APP_NAME,
  APP_POINTS,
  APP_TAGLINE,
  APP_TAGLINE_DESC,
} from "../brand";
import VasthuIllustration from "./VasthuIllustration";
import { Compass } from "lucide-react";

interface Props {
  title_tag: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

function Brand({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-2.5 font-display text-xl font-bold ${className}`}
    >
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-[10px] text-base"
      >
        <img src={APP_MARK} alt={APP_NAME} className="size-full" />
      </span>
      <div className="flex flex-col leading-tight">
        <span className="font-bold text-4xl">{APP_NAME}</span>
        <span className="text-sm text-muted">{APP_DESCRIPTION}</span>
      </div>
    </div>
  );
}

export default function AuthShell({
  title_tag,
  title,
  subtitle,
  children,
  footer,
}: Props) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.4fr]">
      <aside className="hidden flex-col justify-between gap-8 bg-main-bg py-12 px-18 text-white lg:flex">
        <Brand />
        <div className="flex flex-col justify-between gap-6">
          <div className="flex flex-col justify-between gap-3">
            <span className="flex gap-3 font-semibold text-xs items-center text-main-hover">
              BUILT FOR YOUR WORK
            </span>
            <h1 className="max-w-[16ch] text-6xl font-bold">{APP_TAGLINE}</h1>
            <h2 className="text-lg font-light text-muted">
              {APP_TAGLINE_DESC}
            </h2>
          </div>
          <div className="flex justify-between items-center p-6 bg-main-hover-muted/10 rounded-2xl">
            <div className="flex flex-col gap-3">
              <span className="flex gap-3 font-semibold text-xs items-center text-main-hover">
                <Compass className="size-4" /> PLAN WITH PURPOSE
              </span>
              <span className="font-bold text-2xl max-w-[300px]">
                From first sketch to finished site.
              </span>
              <span className="font-xs text-muted">
                Explore your plot with the Vasthu Calculator.
              </span>
            </div>
            <VasthuIllustration />
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-line/50 py-5">
          <div className="flex gap-5">
            {APP_POINTS.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon className="size-4 shrink-0 text-main-hover" />
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 text-xs font-light">
            <span>ONE WORKSPACE</span>
            <span>·</span>
            <span>EVERY STAGE</span>
          </div>
        </div>
      </aside>

      <main className="grid place-items-center px-6 py-8">
        <div className="w-full max-w-lg">
          <Brand className="mb-6 lg:hidden" />
          <span className="flex gap-3 font-semibold text-xs items-center text-muted">{title_tag}</span>
          <h2 className="mb-1 text-5xl font-bold">{title}</h2>
          <p className="mb-6 text-sm text-muted">{subtitle}</p>
          {children}
          <p className="mt-5 text-center text-sm text-muted">{footer}</p>
        </div>
      </main>
    </div>
  );
}
