import { Prisma } from '../generated/prisma/client.js';

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function idParam(value: unknown): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const n = typeof raw === 'string' ? Number(raw) : NaN;
  if (!Number.isInteger(n) || n <= 0) throw new HttpError(400, 'Invalid id');
  return n;
}

export function prismaCode(err: unknown): string | undefined {
  if (!(err instanceof Prisma.PrismaClientKnownRequestError)) {
    return undefined;
  }

  return (err as Prisma.PrismaClientKnownRequestError).code;
}

// undefined = not provided, null = empty/cleared, string = trimmed text
export function optText(value: unknown, field: string, max: number): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== 'string') throw new HttpError(400, `${field} must be text`);
  const t = value.trim();
  if (t.length > max) throw new HttpError(400, `${field} must be at most ${max} characters`);
  return t === '' ? null : t;
}