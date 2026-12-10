import {
  ArrowRight,
  Building2,
  Package,
  TriangleAlert,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const today = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "short",
  year: "numeric",
}).format(new Date());

const metrics = [
  { label: "Active sites", value: "04", icon: Building2, tone: "sage" },
  { label: "Low stock", value: "03", icon: Package, tone: "amber" },
  { label: "On site", value: "28", icon: UsersRound, tone: "sage" },
] as const;

function VasthuIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 170 150"
      className="h-36 w-40 shrink-0 sm:h-40 sm:w-44"
      fill="none"
    >
      <path
        d="M10 25h150M10 50h150M10 75h150M10 100h150M10 125h150M35 10v130M60 10v130M85 10v130M110 10v130M135 10v130M160 10v130"
        stroke="#38564C"
        strokeWidth="1"
      />
      <path
        d="M85 22V7m0 0-5 6m5-6 5 6"
        stroke="#DDF282"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d="M35 36h103v89H35zM78 36v89M35 79h103M108 79v46"
        stroke="#91AA9B"
        strokeWidth="1.5"
      />
      <path
        d="M78 45h60v34H78z"
        fill="#DDF282"
        fillOpacity=".14"
        stroke="#DDF282"
        strokeWidth="1.5"
      />
      <circle cx="108" cy="62" r="4.5" fill="#DDF282" />
      <path d="M147 39v87m-3-84h6m-6 81h6" stroke="#DDF282" strokeWidth="1.2" />
    </svg>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const firstName = user?.displayName.trim().split(/\s+/)[0] || "there";

  return (
    <section className="space-y-6">
      <header className="space-y-1">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
          {today}
        </p>
        <h1 className="text-3xl font-semibold sm:text-4xl">Site overview</h1>
        <p className="text-sm text-muted">
          Good morning, {firstName}. Here&apos;s what needs your attention.
        </p>
      </header>

      <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
        <article className="flex min-h-48 items-center justify-between gap-4 overflow-hidden rounded-2xl bg-main-bg px-5 py-5 text-white sm:min-h-52 sm:px-6 lg:col-span-8">
          <div className="min-w-0">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-main-hover">
              Planning tool
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              Vasthu Calculator
            </h2>
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/75 sm:text-sm">
              Check plot orientation and room placement before you build.
            </p>
            <Link
              to="/admin/vasthu"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-main-hover px-3 py-2 text-xs font-semibold text-ink no-underline transition hover:brightness-95"
            >
              Open calculator{" "}
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
          <div className="hidden sm:block">
            <VasthuIllustration />
          </div>
        </article>

        <div className="grid gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
          {metrics.map(({ label, value, icon: Icon, tone }) => (
            <article
              key={label}
              className="flex min-h-[4.25rem] items-center justify-between rounded-xl border border-line bg-surface px-3 py-2.5 sm:min-h-20 sm:px-4"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`grid size-8 place-items-center rounded-lg ${
                    tone === "amber"
                      ? "bg-[#F9E8C6] text-[#A36B22]"
                      : "bg-[#E7ECD9] text-main-bg"
                  }`}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <span className="text-xs font-medium text-ink">{label}</span>
              </div>
              <span className="text-2xl font-semibold tabular-nums">
                {value}
              </span>
            </article>
          ))}
        </div>

        <article className="rounded-xl border border-line bg-surface p-4 sm:p-5 lg:col-span-8">
          <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
            <h2 className="text-base font-semibold">Priority project</h2>
            <Link
              to="/projects"
              className="text-[0.7rem] font-medium text-ink no-underline hover:underline"
            >
              View projects
            </Link>
          </div>
          <div className="flex items-start justify-between gap-3 pt-3">
            <div>
              <h3 className="text-sm font-semibold">Palm Grove Residence</h3>
              <p className="mt-1 text-xs text-muted">
                Chennai · Structural work
              </p>
            </div>
            <span className="rounded-full bg-[#E7ECD9] px-2 py-1 text-[0.62rem] font-medium text-main-bg">
              On track
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div
              role="progressbar"
              aria-label="Project completion"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={68}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E7ECD9]"
            >
              <div className="h-full w-[68%] rounded-full bg-[#66886F]" />
            </div>
            <span className="text-[0.65rem] font-semibold tabular-nums">
              68%
            </span>
          </div>
        </article>

        <article className="rounded-xl border border-line bg-surface p-4 sm:p-5 lg:col-span-4">
          <h2 className="text-base font-semibold">Inventory alerts</h2>
          <div className="mt-3 flex gap-2 rounded-lg bg-[#F9E8C6] p-2.5 text-[#744923]">
            <TriangleAlert
              aria-hidden="true"
              className="mt-0.5 size-3.5 shrink-0"
            />
            <div>
              <p className="text-[0.68rem] font-semibold">
                Cement is below reorder level
              </p>
              <p className="mt-0.5 text-[0.62rem]">
                24 bags left · Central yard
              </p>
            </div>
          </div>
          <Link
            to="/inventory"
            className="mt-2 inline-flex items-center gap-2 rounded-lg border border-line px-2.5 py-1.5 text-[0.68rem] font-semibold text-ink no-underline hover:bg-surface-2"
          >
            View inventory <ArrowRight aria-hidden="true" className="size-3" />
          </Link>
        </article>
      </div>
    </section>
  );
}
