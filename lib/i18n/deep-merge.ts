/** Recursively optional. Arrays and functions are leaves: a partial replaces them wholesale. */
export type DeepPartial<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends readonly unknown[]
    ? T
    : T extends object
      ? { [K in keyof T]?: DeepPartial<T[K]> }
      : T;

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  v !== null && typeof v === "object" && !Array.isArray(v) && Object.getPrototypeOf(v) === Object.prototype;

/**
 * `base` with every value present in `partial` overriding it. Plain objects merge recursively; arrays,
 * functions and primitives in `partial` replace the base value wholesale; `undefined` keeps the base value.
 * Neither argument is mutated.
 */
export function deepMerge<T>(base: T, partial: DeepPartial<T> | undefined): T {
  if (partial === undefined) return base;
  if (!isPlainObject(base) || !isPlainObject(partial)) return partial as T;
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(partial)) {
    if (v === undefined) continue;
    out[k] = k in base ? deepMerge((base as Record<string, unknown>)[k], v as DeepPartial<unknown>) : v;
  }
  return out as T;
}
