import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  Calculator,
  Compass,
  LayoutDashboard,
  Menu,
  Moon,
  Package,
  ShieldCheck,
  Sun,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { APP_MARK, APP_NAME } from "../brand";

const navLink = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[0.92rem] font-medium no-underline transition-colors ${
    isActive
      ? "bg-primary-soft font-semibold text-primary"
      : "text-muted hover:bg-surface-2 hover:text-ink"
  }`;

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/inventory", label: "Inventory", icon: Package },
  { to: "/employees", label: "Employees", icon: Users },
  { to: "/accounts", label: "Accounts", icon: Calculator },
  { to: "/vasthu", label: "Vasthu Calculator", icon: Compass },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );
  const initial = (user?.displayName ?? "?").trim().charAt(0).toUpperCase();

  const closeSidebar = () => setSidebarOpen(false);
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("succeed-homes-theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={closeSidebar}
          aria-hidden="true"
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-canvas transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <Link
            to="/"
            onClick={closeSidebar}
            className="flex items-center gap-2.5 font-display text-xl font-bold text-ink no-underline"
          >
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-[10px] bg-linear-to-br from-indigo-600 to-violet-600 text-base text-white"
            >
              {APP_MARK}
            </span>
            <span className="truncate">{APP_NAME}</span>
          </Link>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-muted hover:bg-surface-2 hover:text-ink lg:hidden"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <div className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted/70">
            Operations
          </div>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={closeSidebar}
              className={navLink}
            >
              <Icon className="size-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}

          {user?.role === "admin" && (
            <>
              <div className="px-3 pb-2 pt-5 text-xs font-semibold uppercase tracking-wider text-muted/70">
                Administration
              </div>
              <NavLink to="/admin/users" onClick={closeSidebar} className={navLink}>
                <ShieldCheck className="size-4 shrink-0" />
                <span>Users & Roles</span>
              </NavLink>
            </>
          )}
        </nav>

        {/* User Footer */}
        <div className="border-t border-line p-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="mb-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
          </button>
          <div className="flex items-center gap-3 rounded-xl bg-surface-2/60 p-2.5">
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-amber-500 to-red-500 text-sm font-bold text-white"
            >
              {initial}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">
                {user?.displayName}
              </p>
              <p className="truncate text-xs capitalize text-muted">
                {user?.role ?? "Staff"}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            className="btn btn-sm mt-2 w-full justify-center"
          >
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-line bg-canvas/80 px-4 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            className="rounded-lg p-2 text-ink hover:bg-surface-2"
          >
            <Menu className="size-5" />
          </button>
          <span className="font-display text-lg font-bold">{APP_NAME}</span>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-5 sm:px-6 lg:px-8 lg:pt-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
