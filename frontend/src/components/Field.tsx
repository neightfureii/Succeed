import type { ReactNode } from "react";

interface Props {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}

export default function Field({ label, htmlFor, hint, children }: Props) {
  return (
    <div className="mb-4 grid gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint && <span className="text-sm text-muted">{hint}</span>}
    </div>
  );
}