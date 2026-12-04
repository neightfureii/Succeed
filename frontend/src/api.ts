export type Role = 'member' | 'manager' | 'admin';

export interface User {
  id: number;
  email: string;
  username: string;
  displayName: string;
  bio: string | null;
  role: Role;
}

export async function api<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || 'Request failed');
  return data as T;
}

export const errMsg = (err: unknown): string =>
  err instanceof Error ? err.message : 'Something went wrong';