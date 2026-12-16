import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  Calculator,
  Compass,
  LayoutDashboard,
  Menu,
  Package,
  BuildingComplex,
  X,
  Users,
  LogOut,
  User,
} from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { APP_DESCRIPTION, APP_MARK, APP_NAME } from "../brand";
import { errMsg } from "../api";
import ConfirmDialog from "./ConfirmDialog";

const navLink = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[0.92rem] font-medium no-underline transition-colors ${
    isActive
      ? "bg-main-hover font-semibold text-ink"
      : "text-white hover:bg-main-hover-muted hover:text-ink"
  }`;

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/projects", label: "Projects", icon: BuildingComplex },
  { to: "/inventory", label: "Inventory", icon: Package },
  { to: "/accounts", label: "Accounts", icon: Calculator },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const closeSidebar = () => setSidebarOpen(false);

  const confirmLogout = async () => {
    setLoggingOut(true);
    setLogoutError("");
    try {
      await logout();
      setLogoutDialogOpen(false);
    } catch (error) {
      setLogoutError(`Could not log out: ${errMsg(error)}`);
    } finally {
      setLoggingOut(false);
    }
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
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-main-bg transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between px-5">
          <Link
            to="/"
            onClick={closeSidebar}
            className="flex items-center gap-2.5 font-display text-xl font-bold text-ink no-underline"
          >
            <div aria-hidden="true" className="grid size-8 place-items-center">
              <img src={APP_MARK} alt={APP_NAME} className="size-full" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="truncate font-bold text-2xl text-white">
                {APP_NAME}
              </span>
              <span className="truncate text-xs text-muted">
                {APP_DESCRIPTION}
              </span>
            </div>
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
          <div className="pb-2 text-xs font-semibold uppercase tracking-wider text-muted/70">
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

          <div className="pb-2 pt-5 text-xs font-semibold uppercase tracking-wider text-muted/70">
            Planning
          </div>
          <NavLink to="/vasthu" onClick={closeSidebar} className={navLink}>
            <Compass className="size-4 shrink-0" />
            <span>Vasthu Calculator</span>
          </NavLink>

          {user?.role === "admin" && (
            <>
              <div className="pb-2 pt-5 text-xs font-semibold uppercase tracking-wider text-muted/70">
                Administration
              </div>
              <NavLink
                to="/employees"
                onClick={closeSidebar}
                className={navLink}
              >
                <Users className="size-4 shrink-0" />
                <span>Employees</span>
              </NavLink>
            </>
          )}
        </nav>

        {/* User Footer */}
        <div className="p-3">
          <div className="pb-2 pt-5 text-xs font-semibold uppercase tracking-wider text-muted/70">
            Account
          </div>
          <div className="flex justify-between">
            <NavLink
              to="/profile"
              className="flex items-center gap-3 rounded-xl p-2.5 cursor-pointer"
            >
              <span className="rounded-full bg-white p-3">
                {/* <img src={user?.displayName} alt="Profile Image" /> */}
                <User />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">
                  {user?.displayName}
                </p>
                <p className="truncate text-xs capitalize text-muted">
                  {user?.role ?? "Staff"}
                </p>
              </div>
            </NavLink>
            <button
              type="button"
              onClick={() => {
                setLogoutError("");
                setLogoutDialogOpen(true);
              }}
              aria-label="Log out"
              className="justify-center text-white cursor-pointer"
            >
              <LogOut />
            </button>
          </div>
        </div>
      </aside>

      <ConfirmDialog
        open={logoutDialogOpen}
        title="Log out?"
        description="Are you sure you want to log out of your account?"
        confirmLabel="Log out"
        loading={loggingOut}
        error={logoutError}
        onConfirm={confirmLogout}
        onCancel={() => {
          setLogoutDialogOpen(false);
          setLogoutError("");
        }}
      />

      {/* Main Content Wrapper */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-canvas/80 px-4 backdrop-blur-md lg:hidden">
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
        <main className="w-full flex-1 px-4 pb-12 pt-5 sm:px-6 lg:px-8 lg:pt-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
