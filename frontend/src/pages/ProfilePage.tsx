import { useEffect, useState } from "react";
import { Bell, ChevronRight, Lock, LogOut, Pen, UserRound } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { api, errMsg } from "../api";
import { useAuth } from "../auth/AuthContext";
import ConfirmDialog from "../components/ConfirmDialog";

interface ProfileUser {
  id: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  employee: {
    id: string;
    fullName: string;
    phone: string;
    nic: string | null;
    notes: string | null;
    imgUrl: string | null;
    designation: { id: string; name: string } | null;
  } | null;
}

const ProfilePage = () => {
  const { logout } = useAuth();
  const [user, setUser] = useState<ProfileUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    api<{ user: ProfileUser }>("/auth/profile")
      .then(({ user: profile }) => setUser(profile))
      .catch((cause) => setError(errMsg(cause)))
      .finally(() => setIsLoading(false));
  }, []);

  const employee = user?.employee;
  const displayName = employee?.fullName || "Unknown";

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
    <section className="space-y-5">
      <PageHeader
        tag="Account Settings"
        title="Profile"
        subtitle="View your account and contact details."
        isAddButtonVisible={false}
      />

      {isLoading ? (
        <div
          className="rounded-2xl border border-line bg-white p-6 text-sm text-muted"
          role="status"
        >
          Loading your profile…
        </div>
      ) : error ? (
        <div
          className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800"
          role="alert"
        >
          {error}
        </div>
      ) : user ? (
        <div className="flex gap-5">
          <div className="flex flex-col gap-5 w-[70%]">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-main-bg p-6 text-white rounded-2xl">
              <div className="flex min-w-0 items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl p-3 bg-main-hover text-main-bg">
                  {employee?.imgUrl ? (
                    <img
                      src={employee.imgUrl}
                      alt=""
                      className="size-full object-cover"
                    />
                  ) : (
                    <UserRound />
                  )}
                </span>
                <div className="min-w-0">
                  <h2 className="truncate text-xl font-semibold">
                    {displayName}
                  </h2>
                  <p className="mt-1 text-sm text-white/70">
                    {user.employee?.designation?.name}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-main-hover px-3 py-1.5 text-xs font-semibold capitalize text-main-bg">
                {user.role}
              </span>
            </div>

            <div className="p-4 flex flex-col gap-4 bg-white rounded-2xl">
              <div className="flex items-center justify-between">
                <h3>Personal Details</h3>
                <button
                  type="button"
                  className="flex gap-2 items-center border-1 border-main-bg rounded-md p-2 text-xs cursor-pointer"
                >
                  <Pen className="size-3" />
                  Edit
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t-1 border-line p-5">
                <div className="flex flex-col justify-start">
                  <span className="text-muted text-sm">Full Name</span>
                  <span>{user.employee?.fullName || "-"}</span>
                </div>
                <div className="flex flex-col justify-start">
                  <span className="text-muted text-sm">Email Address</span>
                  <span>{user.email || "-"}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t-1 border-line p-5">
                <div className="flex flex-col justify-start">
                  <span className="text-muted text-sm">Phone</span>
                  <span>{user.employee?.phone || "-"}</span>
                </div>
                <div className="flex flex-col justify-start">
                  <span className="text-muted text-sm">NIC</span>
                  <span>{user.employee?.nic || "-"}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5 w-[30%]">
            <div className="p-4 flex flex-col gap-4 bg-white rounded-2xl">
              <h2 className="truncate text-xl font-semibold">
                Preferences & Security
              </h2>
              <div className="flex justify-between gap-4 items-center">
                <div className="flex gap-3">
                  <span className="p-3 bg-primary-soft rounded-2xl">
                    <Bell size="18" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <span>Notifications</span>
                    <span className="text-muted text-xs">
                      Chose stock and project alerts
                    </span>
                  </div>
                </div>
                <ChevronRight />
              </div>
              <div className="flex justify-between gap-4 items-center">
                <div className="flex gap-3">
                  <span className="p-3 bg-primary-soft rounded-2xl">
                    <Lock size="18" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <span>Password & security</span>
                    <span className="text-muted text-xs">
                      Manage your account sign-in
                    </span>
                  </div>
                </div>
                <ChevronRight />
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setLogoutError("");
                setLogoutDialogOpen(true);
              }}
              aria-label="Log out"
              className="btn btn-primary btn-block flex justify-between px-5 items-center"
            >
              <span>Log out</span>
              <LogOut />
            </button>
          </div>
        </div>
      ) : null}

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
    </section>
  );
};

export default ProfilePage;
