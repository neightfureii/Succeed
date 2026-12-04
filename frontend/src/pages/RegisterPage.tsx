import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { errMsg } from "../api";
import { useAuth } from "../auth/AuthContext";
import Alert from "../components/Alert";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";

export default function RegisterPage() {
  const { user, loading, register } = useAuth();
  const [form, setForm] = useState({ username: "", displayName: "", email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (loading) return null;
  if (user) return <Navigate to="/" replace />;

  const set = (field: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [field]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await register(form);
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="It only takes a minute."
      footer={
        <>
          Already a member? <Link to="/login">Sign in</Link>
        </>
      }
    >
      <form onSubmit={submit}>
        {error && <Alert>{error}</Alert>}

        <Field label="Username" htmlFor="username" hint="3-20 letters, numbers or underscores.">
          <input id="username" autoComplete="username" className="w-full" value={form.username} onChange={set("username")} required />
        </Field>
        <Field label="Display name (optional)" htmlFor="displayName">
          <input id="displayName" autoComplete="name" className="w-full" value={form.displayName} onChange={set("displayName")} />
        </Field>
        <Field label="Email" htmlFor="email">
          <input id="email" type="email" autoComplete="email" className="w-full" value={form.email} onChange={set("email")} required />
        </Field>
        <Field label="Password" htmlFor="new-password" hint="At least 8 characters.">
          <input id="new-password" type="password" autoComplete="new-password" minLength={8} className="w-full" value={form.password} onChange={set("password")} required />
        </Field>

        <button className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
}