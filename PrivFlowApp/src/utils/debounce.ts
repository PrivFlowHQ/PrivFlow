/**
 * Simple debounce utility without external dependency.
 * Schedules fn to run after wait ms since the last call.
 * Returns a debounced function with a flush() method.
 */
export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  wait = 800,
) {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastArgs: any[] | null = null;

  const debounced = (...args: any[]) => {
    lastArgs = args;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (fn as any)(...(lastArgs ?? []));
      lastArgs = null;
    }, wait);
  };

  debounced.flush = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (fn as any)(...(lastArgs ?? []));
      lastArgs = null;
    }
  };

  return debounced as T & { flush: () => void };
}

export default debounce;
