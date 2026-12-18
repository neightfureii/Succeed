export type Role = "member" | "manager" | "admin";

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: Role;
}

export interface ProfileUser {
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

export interface RegisterInput {
  employeeId: string;
  email: string;
  password: string;
}

export interface Designation {
  id: string;
  name: string;
}

export interface Employee {
  id: string;
  isActive: boolean;
  fullName: string;
  phone: string;
  nic: string | null;
  notes?: string;
  imgPublicId?: string;
  imgUrl?: string;
  designationId?: string;
  designation?: string | { name: string } | null;
  createdAt: string;
  updatedAt: string;
}

export type ProjectStatus = "On track" | "At risk" | "Completed";
export type ProjectFilter = "Active" | "At risk" | "Completed";

export interface Project {
  name: string;
  city: string;
  phase: string;
  completion: number;
  status: ProjectStatus;
  nextMilestone: string;
  dueDate: string;
}

export async function api<T = unknown>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`/api${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new Error((data as { error?: string }).error || "Request failed");
  return data as T;
}

export const errMsg = (err: unknown): string =>
  err instanceof Error ? err.message : "Something went wrong";
