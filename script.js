document.getElementById('year').textContent = new Date().getFullYear();

const heroMotion = document.getElementById('hero-motion');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const poster = heroMotion.getAttribute('src');
let heroVisible = false;

function syncHeroMotion() {
  const source = heroVisible && !document.hidden && !reducedMotion.matches
    ? heroMotion.dataset.motionSrc
    : poster;
  if (heroMotion.getAttribute('src') !== source) heroMotion.src = source;
}

new IntersectionObserver(([entry]) => {
  heroVisible = entry.isIntersecting;
  syncHeroMotion();
}).observe(heroMotion);
document.addEventListener('visibilitychange', syncHeroMotion);
reducedMotion.addEventListener('change', syncHeroMotion);
