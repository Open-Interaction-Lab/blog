import { activeSectionIndex, readingProgress } from './reading.js';
import { mountVideos } from './video.js';
import { mountCitation } from './citation.js';
import { mountDemo } from './demo.js';

const headings = [...document.querySelectorAll('.article-body > h2[id], .citation > h2[id]')];
const links = [...document.querySelectorAll('[data-toc-link]')];
const article = document.querySelector('.article-body');
const progress = document.querySelector('.reading-progress');
let queued = false;

function updateReading() {
  queued = false;
  const positions = headings.map((heading) => heading.getBoundingClientRect().top);
  const index = activeSectionIndex(positions);
  const activeId = headings[index]?.id;
  for (const link of links) {
    if (link.getAttribute('href') === `#${activeId}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  if (!article) return;
  const bounds = article.getBoundingClientRect();
  const start = window.scrollY + bounds.top - 160;
  const end = window.scrollY + bounds.bottom - window.innerHeight + 100;
  const value = readingProgress(window.scrollY, start, end);
  if (progress instanceof HTMLElement) progress.style.transform = `scaleX(${value})`;
}

function scheduleReading() {
  if (!queued) { queued = true; requestAnimationFrame(updateReading); }
}

window.addEventListener('scroll', scheduleReading, { passive: true });
window.addEventListener('resize', scheduleReading, { passive: true });
document.fonts.ready.then(scheduleReading);
for (const link of links) {
  link.addEventListener('click', () => {
    const menu = link.closest('details');
    if (menu) menu.open = false;
  });
}
updateReading();
mountVideos();
mountCitation();
const demoVideo = document.querySelector('#introduction-video');
const demoButton = document.querySelector('[data-demo-play]');
if (demoVideo instanceof HTMLVideoElement && demoButton instanceof HTMLButtonElement) {
  mountDemo(demoVideo, demoButton);
}

// Keep the current section when changing languages.
const sections = document.querySelectorAll('#article-body, .article-body > h2, .architecture-flow, .work-architecture, #livelecture-demo, #citation-title');
for (const link of document.querySelectorAll('.language a')) {
  if (!(link instanceof HTMLAnchorElement)) continue;
  link.addEventListener('click', () => {
    const current = [...sections].filter(node => node.getBoundingClientRect().top <= 150).pop();
    link.hash = current?.id || '';
  });
}
