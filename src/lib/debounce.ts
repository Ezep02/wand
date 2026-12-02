export function debounce<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
) {
  let timeout: ReturnType<typeof setTimeout> | undefined;

  return function(this: ThisParameterType<T>, ...args: Parameters<T>) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}
