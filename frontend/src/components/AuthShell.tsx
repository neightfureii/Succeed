import type { ReactNode } from "react";
import {
  APP_DESCRIPTION,
  APP_MARK,
  APP_NAME,
  APP_POINTS,
  APP_TAGLINE,
} from "../brand";

interface Props {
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
  title,
  subtitle,
  children,
  footer,
}: Props) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="hidden flex-col justify-between gap-8 bg-hero p-12 text-white lg:flex">
        <Brand />
        <h1 className="max-w-[16ch] text-4xl font-bold">{APP_TAGLINE}</h1>
        <ul className="grid list-none gap-3 p-0">
          {APP_POINTS.map((p) => (
            <li key={p} className="flex items-center gap-2.5 opacity-90">
              <span className="size-2 shrink-0 rounded-full bg-accent" />
              {p}
            </li>
          ))}
        </ul>
      </aside>

      <main className="grid place-items-center px-6 py-8">
        <div className="w-full max-w-[400px]">
          <Brand className="mb-6 lg:hidden" />
          <h2 className="mb-1 text-3xl font-bold">{title}</h2>
          <p className="mb-6 text-sm text-muted">{subtitle}</p>
          {children}
          <p className="mt-5 text-center text-sm text-muted">{footer}</p>
        </div>
      </main>
    </div>
  );
}
