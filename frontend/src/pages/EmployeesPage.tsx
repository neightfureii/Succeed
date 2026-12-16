import { useEffect, useState } from "react";
import type { ComponentProps } from "react";
import { api, errMsg } from "../api";
import PageHeader from "../components/PageHeader";
import PageSummary from "../components/PageSummary";
import PageFilters from "../components/PageFilters";
import AddNewEmployeeDrawer from "../components/AddNewEmployeeDrawer";
import { UserRound } from "lucide-react";

interface Employee {
  id: string;
  fullName: string;
  phone: string;
  nic: string;
  notes?: string;
  imgPublicId?: string;
  imgUrl?: string;
  designationId?: string;
  designation?: string | { name: string } | null;
  createdAt: string;
  updatedAt: string;
}

interface Designation {
  id: string;
  name: string;
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDrawerMounted, setIsDrawerMounted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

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
      await api("/employees", {
        method: "POST",
        body: JSON.stringify({
          fullName: formData.get("fullName"),
          phone: formData.get("phone"),
          nic: formData.get("nic") || null,
          notes: formData.get("notes") || null,
          designationId: formData.get("designationId") || null,
          designationName: formData.get("designationName") || null,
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
                      className="transition-colors hover:bg-[#FAFBF8]"
                    >
                      <th scope="row" className="px-5 py-3.5 font-normal">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#E7ECD9] text-main-bg">
                            {employee.imgPublicId && employee.imgUrl ? (
                              <>{/* show image using cloudinary */}</>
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
    </section>
  );
}
