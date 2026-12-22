const hero = document.querySelector<HTMLElement>('.hero')!;
const slides = hero.querySelectorAll<HTMLElement>('.slide');
const playback = hero.querySelector<HTMLButtonElement>('.playback')!;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const interval = 5500;
let paused = motion.matches;
let visible = false;
let current = 0;
let timer: number | undefined;

function schedule() {
  window.clearTimeout(timer);
  if (!paused && visible && !document.hidden) {
    timer = window.setTimeout(() => change(1), interval);
  }
}

function setPaused(value: boolean) {
  paused = value;
  playback.setAttribute('aria-label', paused ? 'Putar galeri' : 'Jeda galeri');
  playback.classList.toggle('paused', paused);
  schedule();
}

function change(direction: number) {
  const previous = slides[current];
  current = (current + direction + slides.length) % slides.length;
  const next = slides[current];
  slides.forEach((el) => el.getAnimations().forEach((animation) => animation.cancel()));
  previous.classList.remove('active');
  next.classList.add('active');
  if (!motion.matches) {
    const options = { duration: 850, easing: 'cubic-bezier(.65,0,.25,1)' };
    const origin = 'translateX(0)';
    previous.animate(
      {
        transform: [origin, `translateX(${-direction * 100}%)`],
        visibility: ['visible', 'visible'],
      },
      options,
    );
    next.animate({ transform: [`translateX(${direction * 100}%)`, origin] }, options);
  }
  hero
    .querySelectorAll('.indicators i')
    .forEach((dot, i) => dot.classList.toggle('active', i === current));
  schedule();
}

hero.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((button) => {
  button.onclick = () => change(Number(button.dataset.step));
});
playback.onclick = () => setPaused(!paused);
motion.addEventListener('change', () => setPaused(motion.matches));
document.addEventListener('visibilitychange', schedule);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
}).observe(hero);
setPaused(paused);

let start: Touch | undefined;
hero.addEventListener(
  'touchstart',
  (event) => {
    start = event.touches[0];
  },
  { passive: true },
);
hero.addEventListener('touchend', (event) => {
  if (!start) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  if (Math.abs(dx) > 65 && Math.abs(dx) > 2 * Math.abs(end.clientY - start.clientY)) {
    change(dx < 0 ? 1 : -1);
  }
  start = undefined;
});
