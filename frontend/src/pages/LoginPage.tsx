import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { errMsg } from "../api";
import { useAuth } from "../auth/AuthContext";
import Alert from "../components/Alert";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import { ArrowRight, Eye, EyeClosed } from "lucide-react";
import { APP_NAME } from "../brand";

export default function LoginPage() {
  const { user, loading, login } = useAuth();
  const location = useLocation();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const from =
    (location.state as { from?: { pathname: string } } | null)?.from
      ?.pathname ?? "/";

  if (loading) return null;
  if (user) return <Navigate to={from} replace />;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(identifier, password);
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      title_tag="WELCOME BACK"
      title={`Sign in to ${APP_NAME}`}
      subtitle="Access your projects, inventory, and site plans in one place."
      footer={
        <>
          New to {APP_NAME}? <Link to="/register" className="text-main-bg">Create an account</Link>
        </>
      }
    >
      <form onSubmit={submit}>
        {error && <Alert>{error}</Alert>}

        <Field label="Email" htmlFor="identifier">
          <input
            id="identifier"
            autoComplete="username"
            className="w-full"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />
        </Field>

        <Field label="Password" htmlFor="password">
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              className="w-full pr-16"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-muted hover:text-ink"
            >
              {showPassword ? <EyeClosed /> : <Eye />}
            </button>
          </div>
        </Field>

        <button className="btn btn-primary btn-block flex justify-between px-5 items-center" disabled={submitting}>
          <span>{submitting ? "Signing in…" : "Sign in"}</span>
          <ArrowRight />
        </button>
      </form>
    </AuthShell>
  );
}
