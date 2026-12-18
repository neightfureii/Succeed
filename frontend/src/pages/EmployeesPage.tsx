import { useEffect, useState } from "react";
import type { ComponentProps } from "react";
import { api, errMsg, type Designation, type Employee } from "../api";
import PageHeader from "../components/PageHeader";
import PageSummary from "../components/PageSummary";
import PageFilters from "../components/PageFilters";
import AddNewEmployeeDrawer from "../components/AddNewEmployeeDrawer";
import EmployeeDetailsDrawer from "../components/EmployeeDetailsDrawer";
import { UserRound } from "lucide-react";
import { uploadEmployeeImage } from "../lib/cloudinary";

type FormSubmitEvent = Parameters<
  NonNullable<ComponentProps<"form">["onSubmit"]>
>[0];

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDrawerMounted, setIsDrawerMounted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [isDetailsMounted, setIsDetailsMounted] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isUpdatingPhoto, setIsUpdatingPhoto] = useState(false);
  const [isUpdatingDetails, setIsUpdatingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  const openEmployeeDetails = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsDetailsMounted(true);
    requestAnimationFrame(() => setIsDetailsOpen(true));
  };

  const closeEmployeeDetails = () => {
    setIsDetailsOpen(false);
    window.setTimeout(() => {
      setIsDetailsMounted(false);
      setSelectedEmployee(null);
    }, 300);
  };

  const updateEmployeePhoto = async (file: File) => {
    if (!selectedEmployee) return;
    setIsUpdatingPhoto(true);
    setDetailsError("");
    try {
      const image = await uploadEmployeeImage(file);
      const { employee } = await api<{ employee: Employee }>(
        `/employees/${selectedEmployee.id}/photo`,
        {
          method: "PATCH",
          body: JSON.stringify({
            imgPublicId: image.publicId,
            imgUrl: image.url,
          }),
        },
      );
      setSelectedEmployee(employee);
      setEmployees((current) =>
        current.map((item) => (item.id === employee.id ? employee : item)),
      );
    } catch (cause) {
      setDetailsError(errMsg(cause));
    } finally {
      setIsUpdatingPhoto(false);
    }
  };

  const updateEmployee = async (event: FormSubmitEvent): Promise<boolean> => {
      event.preventDefault();
      if (!selectedEmployee) return false;

      const formData = new FormData(event.currentTarget);
      setIsUpdatingDetails(true);
      setDetailsError("");
      try {
        const { employee } = await api<{ employee: Employee }>(
          `/employees/${selectedEmployee.id}`,
          {
            method: "PATCH",
            body: JSON.stringify({
              fullName: formData.get("fullName"),
              phone: formData.get("phone"),
              nic: formData.get("nic") || null,
              notes: formData.get("notes") || null,
              designationId:
                formData.get("designationId") === "other"
                  ? null
                  : formData.get("designationId") || null,
              designationName: formData.get("designationName") || null,
            }),
          },
        );
        setSelectedEmployee(employee);
        setEmployees((current) =>
          current.map((item) => (item.id === employee.id ? employee : item)),
        );
        const { designations: updatedDesignations } = await api<{
          designations: Designation[];
        }>("/employees/designations");
        setDesignations(updatedDesignations);
        return true;
      } catch (cause) {
        setDetailsError(errMsg(cause));
        return false;
      } finally {
        setIsUpdatingDetails(false);
      }
    };

  const deactivateEmployee = async (): Promise<boolean> => {
    if (!selectedEmployee) return false;
    setDetailsError("");
    try {
      await api(`/employees/${selectedEmployee.id}`, { method: "DELETE" });
      setEmployees((current) =>
        current.filter((item) => item.id !== selectedEmployee.id),
      );
      closeEmployeeDetails();
      return true;
    } catch (cause) {
      setDetailsError(errMsg(cause));
      return false;
    }
  };

  const openDrawer = () => {
    setError("");
    setIsDrawerMounted(true);
    requestAnimationFrame(() => setIsDrawerOpen(true));
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    window.setTimeout(() => setIsDrawerMounted(false), 300);
  };

  const loadEmployees = () =>
    api<{ employees: Employee[] }>("/employees").then((d) =>
      setEmployees(d.employees),
    );

  useEffect(() => {
    Promise.all([
      loadEmployees(),
      api<{ designations: Designation[] }>("/employees/designations").then(
        (data) => setDesignations(data.designations),
      ),
    ]).catch((e) => setError(errMsg(e)));
  }, []);

  const addEmployee: NonNullable<ComponentProps<"form">["onSubmit"]> = async (
    event,
  ) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setIsSaving(true);
    setError("");

    try {
      const photo = formData.get("employeePhoto");
      const uploadedImage =
        photo instanceof File && photo.size > 0
          ? await uploadEmployeeImage(photo)
          : null;
      await api("/employees", {
        method: "POST",
        body: JSON.stringify({
          fullName: formData.get("fullName"),
          phone: formData.get("phone"),
          nic: formData.get("nic") || null,
          notes: formData.get("notes") || null,
          designationId: formData.get("designationId") || null,
          designationName: formData.get("designationName") || null,
          imgPublicId: uploadedImage?.publicId ?? null,
          imgUrl: uploadedImage?.url ?? null,
        }),
      });
      await loadEmployees();
      const { designations: updatedDesignations } = await api<{
        designations: Designation[];
      }>("/employees/designations");
      setDesignations(updatedDesignations);
      closeDrawer();
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="space-y-5">
      <PageHeader
        tag="People & Assignments"
        title="Employees"
        subtitle="See who’s on site and manage crew assignments."
        isAddButtonVisible={true}
        addButtonText="Add Employee"
        onAddButtonClick={openDrawer}
      />

      <PageSummary
        title="Today's staffing"
        tag={new Date().toLocaleDateString()}
        items={[
          { label: "On site", count: 28 },
          { label: "Off shift", count: 4 },
          { label: "On leave", count: 2 },
        ]}
      />

      <PageFilters />

      <div className="flex gap-5 justify-between">
        <div className="p-4 flex flex-col gap-4 bg-white rounded-2xl w-[80%]">
          <div className="flex items-center justify-between">
            <h3>Staff Directory</h3>
            <span>{employees.length} Employees</span>
          </div>
          <div className="-mx-4 overflow-x-auto sm:mx-0">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">Employee directory</caption>
              <thead className="bg-canvas shadow-sm text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Employee
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Designation
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    NIC
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Phone
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {employees.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-10 text-center text-muted"
                    >
                      No employees found
                    </td>
                  </tr>
                ) : (
                  employees.map((employee) => (
                    <tr
                      key={employee.id}
                      tabIndex={0}
                      aria-label={`View details for ${employee.fullName || "employee"}`}
                      onClick={() => openEmployeeDetails(employee)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          openEmployeeDetails(employee);
                        }
                      }}
                      className="cursor-pointer transition-colors hover:bg-[#FAFBF8] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-main-bg"
                    >
                      <th scope="row" className="px-5 py-3.5 font-normal">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#E7ECD9] text-main-bg">
                            {employee.imgUrl ? (
                              <img
                                src={employee.imgUrl}
                                alt=""
                                className="size-full rounded-lg object-cover"
                              />
                            ) : (
                              <UserRound
                                aria-hidden="true"
                                className="size-4"
                              />
                            )}
                          </span>
                          <span className="min-w-0 truncate text-sm font-semibold text-ink">
                            {employee.fullName || "Unknown"}
                          </span>
                        </div>
                      </th>
                      <td className="px-4 py-3.5">
                        {typeof employee.designation === "string"
                          ? employee.designation || "—"
                          : employee.designation?.name || "—"}
                      </td>
                      <td className="px-4 py-3.5 text-muted">
                        {employee.nic || "—"}
                      </td>
                      <td className="px-5 py-3.5">{employee.phone || "—"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="p-4 flex flex-col gap-4 bg-white rounded-2xl w-[20%]">
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
            Crew schedule
          </span>
          <h3>Upcoming shift change</h3>
          <div className="flex gap-3">
            <span>Riverbend Villas</span>
            <span>.</span>
            <span>Today, 14:00</span>
          </div>
        </div>
      </div>

      {isDrawerMounted && (
        <AddNewEmployeeDrawer
          isDrawerOpen={isDrawerOpen}
          isSaving={isSaving}
          error={error}
          designations={designations}
          closeDrawer={closeDrawer}
          handleSubmit={addEmployee}
        />
      )}

      {isDetailsMounted && selectedEmployee && (
        <EmployeeDetailsDrawer
          employee={selectedEmployee}
          isOpen={isDetailsOpen}
          isSavingPhoto={isUpdatingPhoto}
          isSavingDetails={isUpdatingDetails}
          error={detailsError}
          designations={designations}
          onReplacePhoto={updateEmployeePhoto}
          onUpdate={updateEmployee}
          onDelete={deactivateEmployee}
          onClose={closeEmployeeDetails}
        />
      )}
    </section>
  );
}
