/** Add a visible entry point and frame the video on its first playback.
 * @param {HTMLVideoElement} video
 * @param {HTMLButtonElement} button
 */
export function mountDemo(video, button) {
  let framed = false;
  button.hidden = false;

  video.addEventListener('play', () => {
    if (framed) return;
    framed = true;
    const header = document.querySelector('.site-header');
    const inset = (header?.getBoundingClientRect().bottom ?? 0) + 16;
    const bounds = video.getBoundingClientRect();
    const spare = Math.max(0, window.innerHeight - inset - 16 - bounds.height);
    window.scrollTo({
      top: Math.max(0, window.scrollY + bounds.top - inset - spare / 2),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  });
  video.addEventListener('playing', () => {
    // Keep keyboard focus on the player when its entry button disappears.
    if (document.activeElement === button) video.focus({ preventScroll: true });
    button.hidden = true;
  });
  button.addEventListener('click', () => {
    // Call play inside the user gesture; waiting for scrolling can lose activation.
    void video.play().catch(() => {
      // Native controls remain available if playback is denied or loading fails.
      button.hidden = false;
    });
  });
}
