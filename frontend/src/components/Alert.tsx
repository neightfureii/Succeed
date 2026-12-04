export default function Alert({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="alert"
      className="mb-4 rounded-xl border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-sm text-danger"
    >
      {children}
    </div>
  );
}