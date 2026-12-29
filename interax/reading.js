/** @param {number[]} positions @param {number} [threshold] */
export function activeSectionIndex(positions, threshold = 148) {
  let active = 0;
  for (let index = 0; index < positions.length; index += 1) {
    if (positions[index] <= threshold) active = index;
  }
  return active;
}

/** @param {number} scrollTop @param {number} start @param {number} end */
export function readingProgress(scrollTop, start, end) {
  if (end <= start) return scrollTop >= start ? 1 : 0;
  return Math.max(0, Math.min(1, (scrollTop - start) / (end - start)));
}
