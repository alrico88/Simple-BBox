/**
 * Returns a debounced version of fn
 * @param {Function} fn
 * @param {number} wait Milliseconds
 * @return {Function}
 */
export function debounce(fn, wait) {
  let timer;

  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}
