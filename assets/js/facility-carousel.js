const carousel = document.querySelector('.facility-carousel');
const track = carousel.querySelector('.facility-carousel__track');
const pagination = carousel.querySelector('.facility-carousel__pagination');
const buttons = Array.from(pagination.querySelectorAll('button'));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const slideDuration = 6000;

let activeIndex = 0;
let mouseOverPhotos = false;
let timer;

function showFacility(index) {
  const adjacent = Math.abs(index - activeIndex) === 1;
  track.scrollTo({
    left: index * track.clientWidth,
    behavior: adjacent && !reducedMotion.matches ? 'smooth' : 'instant',
  });
  schedulePlayback();
}

function schedulePlayback() {
  window.clearTimeout(timer);
  if (reducedMotion.matches || mouseOverPhotos || track.matches(':focus-visible') || document.hidden) return;

  timer = window.setTimeout(() => {
    showFacility((activeIndex + 1) % buttons.length);
  }, slideDuration);
}

track.addEventListener('scroll', () => {
  const index = Math.round(track.scrollLeft / track.clientWidth);
  if (index === activeIndex || !buttons[index]) return;

  buttons[activeIndex].removeAttribute('aria-current');
  buttons[index].setAttribute('aria-current', 'true');
  activeIndex = index;
  schedulePlayback();
}, { passive: true });

for (const [index, button] of buttons.entries()) {
  button.addEventListener('click', () => showFacility(index));
}

for (const type of ['pointerenter', 'pointerleave']) {
  track.addEventListener(type, (event) => {
    if (event.pointerType !== 'mouse') return;
    mouseOverPhotos = type === 'pointerenter';
    schedulePlayback();
  });
}

track.addEventListener('pointerdown', schedulePlayback);
track.addEventListener('focus', schedulePlayback);
track.addEventListener('blur', schedulePlayback);
carousel.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  const step = event.key === 'ArrowLeft' ? -1 : 1;
  showFacility((activeIndex + step + buttons.length) % buttons.length);
});

document.addEventListener('visibilitychange', schedulePlayback);
reducedMotion.addEventListener('change', schedulePlayback);

pagination.hidden = false;
schedulePlayback();
