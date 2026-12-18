import { useEffect, useState } from "react";
import type { ComponentProps } from "react";
import {
  BadgeInfo,
  BriefcaseBusiness,
  CalendarDays,
  Phone,
  UserRound,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import type { Designation, Employee } from "../api";
import EditButton from "./EditButton";
import DeleteButton from "./DeleteButton";
import ConfirmDialog from "./ConfirmDialog";

type FormSubmitHandler = NonNullable<ComponentProps<"form">["onSubmit"]>;

interface EmployeeDetailsDrawerProps {
  employee: Employee;
  isOpen: boolean;
  isSavingPhoto: boolean;
  isSavingDetails: boolean;
  error: string;
  designations: Designation[];
  onReplacePhoto: (file: File) => void;
  onUpdate: (event: Parameters<FormSubmitHandler>[0]) => Promise<boolean>;
  onDelete: () => Promise<boolean>;
  onClose: () => void;
}

export default function EmployeeDetailsDrawer({
  employee,
  isOpen,
  isSavingPhoto,
  isSavingDetails,
  error,
  designations,
  onReplacePhoto,
  onUpdate,
  onDelete,
  onClose,
}: EmployeeDetailsDrawerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeactivating, setIsDeactivating] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [selectedDesignation, setSelectedDesignation] = useState(
    employee.designationId ?? "",
  );

  useEffect(() => {
    setSelectedDesignation(employee.designationId ?? "");
    setIsEditing(false);
  }, [employee.id, employee.designationId]);

  const designation =
    typeof employee.designation === "string"
      ? employee.designation
      : employee.designation?.name;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label={`Close ${employee.fullName} details`}
        onClick={onClose}
        className={`absolute inset-0 bg-black/35 transition-opacity duration-300 ease-out ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="employee-details-title"
        className={`relative flex h-full w-full max-w-lg flex-col bg-white shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-start justify-between border-b border-line px-6 py-5">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
              Employee details
            </p>
            <h2
              id="employee-details-title"
              className="mt-1 text-xl font-semibold text-ink"
            >
              {employee.fullName || "Unknown employee"}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-lg p-2 text-muted transition hover:bg-canvas hover:text-ink"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <div className="flex items-center gap-4 rounded-xl bg-canvas p-4">
            <span className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#E7ECD9] text-main-bg">
              {employee.imgUrl ? (
                <img
                  src={employee.imgUrl}
                  alt=""
                  className="size-full object-cover"
                />
              ) : (
                <UserRound aria-hidden="true" className="size-6" />
              )}
            </span>
            <div className="min-w-0">
              <h3 className="truncate font-semibold text-ink">
                {employee.fullName || "Unknown"}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {designation || "No designation assigned"}
              </p>
              <label
                className={`mt-2 inline-block cursor-pointer text-xs font-semibold text-main-bg hover:underline ${isSavingPhoto ? "pointer-events-none opacity-60" : ""}`}
              >
                {isSavingPhoto
                  ? "Uploading photo…"
                  : employee.imgUrl
                    ? "Change photo"
                    : "Upload photo"}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  disabled={isSavingPhoto}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) onReplacePhoto(file);
                    event.target.value = "";
                  }}
                />
              </label>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}

          {isEditing ? (
            <form
              key={employee.id}
              onSubmit={async (event) => {
                const saved = await onUpdate(event);
                if (saved) setIsEditing(false);
              }}
              className="space-y-5"
            >
              <label className="block text-sm font-medium text-ink">
                Full name <span className="text-red-600">*</span>
                <input
                  name="fullName"
                  required
                  defaultValue={employee.fullName}
                  className="mt-2 w-full rounded-lg border border-line px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
                />
              </label>
              <label className="block text-sm font-medium text-ink">
                Phone number <span className="text-red-600">*</span>
                <input
                  name="phone"
                  type="tel"
                  required
                  defaultValue={employee.phone}
                  className="mt-2 w-full rounded-lg border border-line px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
                />
              </label>
              <label className="block text-sm font-medium text-ink">
                NIC <span className="font-normal text-muted">(optional)</span>
                <input
                  name="nic"
                  defaultValue={employee.nic ?? ""}
                  className="mt-2 w-full rounded-lg border border-line px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
                />
              </label>
              <label className="block text-sm font-medium text-ink">
                Designation
                <select
                  name="designationId"
                  value={selectedDesignation}
                  onChange={(event) => setSelectedDesignation(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-line bg-white px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
                >
                  <option value="">No designation</option>
                  {designations.map((item) => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                  ))}
                  <option value="other">Other</option>
                </select>
              </label>
              {selectedDesignation === "other" && (
                <label className="block text-sm font-medium text-ink">
                  New designation <span className="text-red-600">*</span>
                  <input
                    name="designationName"
                    required
                    placeholder="Enter a designation"
                    className="mt-2 w-full rounded-lg border border-line px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
                  />
                </label>
              )}
              <label className="block text-sm font-medium text-ink">
                Notes
                <textarea
                  name="notes"
                  rows={4}
                  defaultValue={employee.notes ?? ""}
                  className="mt-2 w-full resize-y rounded-lg border border-line px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
                />
              </label>
              <div className="flex justify-end gap-3 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  disabled={isSavingDetails}
                  className="rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-canvas disabled:opacity-60 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingDetails}
                  className="rounded-lg bg-main-hover px-4 py-2.5 text-sm font-semibold text-ink hover:brightness-95 disabled:opacity-60 cursor-pointer"
                >
                  {isSavingDetails ? "Saving…" : "Save changes"}
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="space-y-5">
                <Detail icon={<Phone aria-hidden="true" />} label="Phone" value={employee.phone} />
                <Detail icon={<BadgeInfo aria-hidden="true" />} label="NIC" value={employee.nic} />
                <Detail icon={<BriefcaseBusiness aria-hidden="true" />} label="Designation" value={designation} />
                <Detail
                  icon={<CalendarDays aria-hidden="true" />}
                  label="Added on"
                  value={employee.createdAt ? new Date(employee.createdAt).toLocaleDateString() : null}
                />
              </div>

              <div className="border-t border-line pt-5">
                <h3 className="text-sm font-semibold text-ink">Notes</h3>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-muted">
                  {employee.notes || "No notes added for this employee."}
                </p>
              </div>

              <div className="flex justify-end border-t border-line pt-4 gap-3">
                <DeleteButton
                  onDeleteButtonClick={() => {
                    setDeleteError("");
                    setIsDeleteDialogOpen(true);
                  }}
                />
                <EditButton onEditButtonClick={() => setIsEditing(true)} />
              </div>
            </>
          )}
        </div>
      </aside>
      <ConfirmDialog
        open={isDeleteDialogOpen}
        title="Deactivate employee?"
        description={`${employee.fullName} will be hidden from active employee lists. Their record will remain in the database.`}
        confirmLabel="Deactivate employee"
        loading={isDeactivating}
        error={deleteError || error}
        onCancel={() => setIsDeleteDialogOpen(false)}
        onConfirm={async () => {
          setIsDeactivating(true);
          setDeleteError("");
          try {
            const deactivated = await onDelete();
            if (deactivated) setIsDeleteDialogOpen(false);
          } finally {
            setIsDeactivating(false);
          }
        }}
      />
    </div>
  );
}

function Detail({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value?: string | null;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-muted">{icon}</span>
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-muted">
          {label}
        </p>
        <p className="mt-1 text-sm font-medium text-ink">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}
