/** Mount one player. Only a terminal media error may select the backup.
 * @param {HTMLVideoElement} video
 */
export function mountVideo(video) {
  const fallback = video.dataset.fallback;
  if (!fallback) return;
  const status = video.parentElement?.querySelector('[data-video-status]');
  let usingFallback = false;
  let switching = false;
  let wantsPlayback = false;
  let position = 0;

  video.addEventListener('play', () => { wantsPlayback = true; });
  video.addEventListener('pause', () => {
    if (!switching && !video.error) wantsPlayback = false;
  });
  video.addEventListener('timeupdate', () => {
    if (!switching && Number.isFinite(video.currentTime)) position = video.currentTime;
  });
  video.addEventListener('ended', () => { wantsPlayback = false; });
  video.addEventListener('loadedmetadata', () => {
    if (!switching) return;
    switching = false;
    if (position > 0 && Number.isFinite(video.duration) && position < video.duration) {
      video.currentTime = position;
    }
    if (wantsPlayback) {
      // A browser may require another click after changing sources. Keep controls available.
      void video.play().catch(() => {});
    }
  });

  const onError = () => {
    // MEDIA_ERR_ABORTED (1) is a cancellation, not proof the source is unavailable.
    if (!video.error || ![2, 3, 4].includes(video.error.code)) return;
    if (usingFallback) {
      switching = false;
      if (status instanceof HTMLElement) status.hidden = false;
      return;
    }
    usingFallback = true;
    switching = true;
    video.src = fallback;
    video.load();
  };
  video.addEventListener('error', onError);
  // Metadata may fail before the module finishes loading.
  if (video.error) onError();
}

export function mountVideos() {
  for (const video of document.querySelectorAll('video[data-fallback]')) {
    if (video instanceof HTMLVideoElement) mountVideo(video);
  }
}
