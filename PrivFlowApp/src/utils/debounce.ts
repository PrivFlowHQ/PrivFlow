/**
 * Simple debounce utility without external dependency.
 * Schedules fn to run after wait ms since the last call.
 * Returns a debounced function with a flush() method.
 */
export type DebouncedFunction<T extends (...args: any[]) => any> = T & {
  flush: () => void;
};

export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  wait = 800,
): DebouncedFunction<T> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastArgs: Parameters<T> | null = null;

  const debounced = (...args: Parameters<T>) => {
    lastArgs = args;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      if (lastArgs) {
        fn(...lastArgs);
      }
      lastArgs = null;
    }, wait);
  };

  debounced.flush = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
      if (lastArgs) {
        fn(...lastArgs);
      }
      lastArgs = null;
    }
  };

  return debounced as DebouncedFunction<T>;
}

export default debounce;
