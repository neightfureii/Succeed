import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { api, errMsg } from "../api";
import { useAuth } from "../auth/AuthContext";
import Alert from "../components/Alert";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import { ArrowRight } from "lucide-react";

interface RegistrationEmployee {
  id: string;
  fullName: string;
}

export default function RegisterPage() {
  const { user, loading, register } = useAuth();
  const [employees, setEmployees] = useState<RegistrationEmployee[]>([]);
  const [form, setForm] = useState({
    employeeId: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ employees: RegistrationEmployee[] }>("/auth/employees")
      .then((data) => setEmployees(data.employees))
      .catch((err: unknown) => setError(errMsg(err)));
  }, []);

  if (loading) return null;
  if (user) return <Navigate to="/" replace />;

  const set =
    (field: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm({ ...form, [field]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setSubmitting(true);
    try {
      await register({
        employeeId: form.employeeId,
        email: form.email,
        password: form.password,
      });
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      title_tag="GET STARTED"
      title="Create your account"
      subtitle="Select your employee record and set up your sign-in details."
      footer={
        <>
          Already a member? <Link to="/login">Sign in</Link>
        </>
      }
    >
      <form onSubmit={submit}>
        {error && <Alert>{error}</Alert>}

        <Field label="Employee ID" htmlFor="employeeId">
          <select
            id="employeeId"
            autoComplete="off"
            className="w-full"
            value={form.employeeId}
            onChange={set("employeeId")}
            required
            disabled={employees.length === 0}
          >
            <option value="">
              {employees.length === 0
                ? "No unregistered employee records available"
                : "Select your employee record"}
            </option>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.id} — {employee.fullName}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Email (username)" htmlFor="email">
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="w-full"
            value={form.email}
            onChange={set("email")}
            required
          />
        </Field>
        <Field
          label="Password"
          htmlFor="new-password"
          hint="At least 8 characters."
        >
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={72}
            className="w-full"
            value={form.password}
            onChange={set("password")}
            required
          />
        </Field>
        <Field label="Confirm Password" htmlFor="confirm-password">
          <input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            maxLength={72}
            className="w-full"
            value={form.confirmPassword}
            onChange={set("confirmPassword")}
            required
          />
        </Field>

        <button
          className="btn btn-primary btn-block flex justify-between px-5 items-center"
          disabled={submitting || employees.length === 0}
        >
          <span>{submitting ? "Creating account…" : "Create account"}</span>
          <ArrowRight />
        </button>
      </form>
    </AuthShell>
  );
}
