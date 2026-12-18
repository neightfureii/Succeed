import type { ComponentProps } from "react";
import { useEffect, useState } from "react";
import { ImagePlus, Users, X } from "lucide-react";
import type { Designation } from "../api";

interface AddNewEmployeeDrawerProps {
  isDrawerOpen: boolean;
  isSaving: boolean;
  error: string;
  designations: Designation[];
  closeDrawer: () => void;
  handleSubmit: NonNullable<ComponentProps<"form">["onSubmit"]>;
}

const AddNewEmployeeDrawer = ({
  isDrawerOpen,
  isSaving,
  error,
  designations,
  closeDrawer,
  handleSubmit,
}: AddNewEmployeeDrawerProps) => {
  const [selectedDesignation, setSelectedDesignation] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");

  useEffect(() => {
    if (!photoFile) {
      setPhotoPreview("");
      return;
    }
    const previewUrl = URL.createObjectURL(photoFile);
    setPhotoPreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [photoFile]);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close add employee form"
        className={`absolute inset-0 bg-black/35 transition-opacity duration-300 ease-out ${
          isDrawerOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={closeDrawer}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-employee-title"
        className={`relative flex h-full w-full max-w-lg flex-col bg-white shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between border-b border-line px-6 py-5">
          <div>
            <div className="flex gap-3 mb-5">
              <Users className="size-4 text-muted" />
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
                Employees
              </p>
            </div>
            <h2 id="add-employee-title" className="mt-1 font-semibold">
              Add new employee
            </h2>
            <p className="mt-1 text-sm text-muted">
              Create a crew record and assign a role and site.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={closeDrawer}
            className="rounded-lg p-2 text-muted transition hover:bg-canvas hover:text-ink cursor-pointer"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
            <label className="block text-sm font-medium text-ink">
              Full name <span className="text-red-600">*</span>
              <input
                autoFocus
                required
                name="fullName"
                autoComplete="name"
                placeholder="e.g. Nimal Perera"
                className="mt-2 w-full rounded-lg border border-line px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Phone number <span className="text-red-600">*</span>
              <input
                required
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="e.g. 077 123 4567"
                className="mt-2 w-full rounded-lg border border-line px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              NIC <span className="font-normal text-muted">(optional)</span>
              <input
                name="nic"
                placeholder="Enter NIC number"
                className="mt-2 w-full rounded-lg border border-line px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
              />
            </label>
            <div>
              <span className="block text-sm font-medium text-ink">Profile photo</span>
              <div className="mt-2 flex items-center gap-4">
                <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-canvas text-muted">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Selected employee photo preview" className="size-full object-cover" />
                  ) : (
                    <ImagePlus aria-hidden="true" className="size-5" />
                  )}
                </span>
                <label className="cursor-pointer rounded-lg border border-line px-3.5 py-2.5 text-sm font-semibold text-ink transition hover:bg-canvas">
                  Choose image
                  <input
                    type="file"
                    name="employeePhoto"
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => setPhotoFile(event.target.files?.[0] ?? null)}
                  />
                </label>
              </div>
              <p className="mt-2 text-xs text-muted">Image files up to 5 MB.</p>
            </div>
            <div>
              <label
                htmlFor="employee-designation"
                className="block text-sm font-medium text-ink"
              >
                Designation
              </label>
              <select
                id="employee-designation"
                name="designationId"
                value={selectedDesignation}
                onChange={(event) => setSelectedDesignation(event.target.value)}
                className="mt-2 w-full rounded-lg border border-line bg-white px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
              >
                <option value="">Select a designation (optional)</option>
                {designations.map((designation) => (
                  <option key={designation.id} value={designation.id}>
                    {designation.name}
                  </option>
                ))}
                <option value="other">Other</option>
              </select>
              {selectedDesignation === "other" && (
                <label className="mt-4 block text-sm font-medium text-ink">
                  New designation <span className="text-red-600">*</span>
                  <input
                    required
                    name="designationName"
                    placeholder="Enter a designation"
                    className="mt-2 w-full rounded-lg border border-line px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
                  />
                </label>
              )}
            </div>
            <label className="block text-sm font-medium text-ink">
              Notes <span className="font-normal text-muted">(optional)</span>
              <textarea
                name="notes"
                rows={4}
                placeholder="Add any helpful details"
                className="mt-2 w-full resize-y rounded-lg border border-line px-3.5 py-3 text-sm outline-none focus:border-main-hover focus:ring-2 focus:ring-main-hover/20"
              />
            </label>
            {error && (
              <p role="alert" className="text-sm text-red-700">
                {error}
              </p>
            )}
          </div>
          <div className="flex justify-end gap-3 border-t border-line px-6 py-4">
            <button
              type="button"
              onClick={closeDrawer}
              className="rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-canvas cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-lg bg-main-hover px-4 py-2.5 text-sm font-semibold text-ink transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {isSaving ? "Saving…" : "Add employee"}
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
};

export default AddNewEmployeeDrawer;
