(() => {
  const carousel = document.querySelector('.carousel');
  const stage = carousel.querySelector('.carousel-stage');
  const track = stage.querySelector('.projects');
  const cards = Array.from(track.children);
  const controls = stage.querySelector('.carousel-controls');
  const [back, forward] = controls.querySelectorAll('button');
  const count = controls.querySelector('output');
  const header = document.querySelector('.header');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let step = 1;
  let pin = 0;
  let reading = false;

  function render() {
    if (reading) return;
    const position = (pin - carousel.getBoundingClientRect().top) / step;
    const progress = Math.max(0, Math.min(cards.length - 1, position));
    active = Math.round(progress);
    track.scrollLeft = (reducedMotion.matches ? active : progress) * track.clientWidth;
    cards.forEach((card, i) => { card.inert = i !== active; });
    back.disabled = active === 0;
    forward.disabled = active === cards.length - 1;
    count.value = (active + 1) + ' / ' + cards.length;
  }

  function layout() {
    if (reading) return;
    pin = Math.min(header.offsetHeight + 8, innerHeight - stage.offsetHeight - 12);
    step = Math.max(320, innerHeight * .8);
    carousel.style.setProperty('--pin', pin + 'px');
    carousel.style.setProperty('--travel', step * (cards.length - 1) + 'px');
    render();
  }

  function go(index, behavior) {
    const top = scrollY + carousel.getBoundingClientRect().top - pin + index * step;
    window.scrollTo({top, behavior});
  }

  function syncDetails() {
    const open = Boolean(track.querySelector('details[open]'));
    if (open === reading) return;
    const index = active;
    reading = open;
    carousel.classList.toggle('linked', !open);
    if (open) {
      stage.scrollIntoView({behavior: 'instant', block: 'start'});
    } else {
      layout();
      go(index, 'instant');
      render();
    }
  }

  function move(direction) {
    const index = active + direction;
    if (index < 0 || index >= cards.length) return;
    if (reading) {
      track.querySelectorAll('details[open]').forEach(detail => { detail.open = false; });
      syncDetails();
    }
    go(index, reducedMotion.matches ? 'instant' : 'smooth');
  }

  back.addEventListener('click', () => move(-1));
  forward.addEventListener('click', () => move(1));
  track.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    track.focus({preventScroll: true});
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  let start;
  track.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  track.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(end.clientY - start.clientY)) {
      move(dx < 0 ? 1 : -1);
    }
    start = null;
  }, {passive: true});
  track.addEventListener('touchcancel', () => { start = null; });
  track.addEventListener('toggle', syncDetails, true);
  controls.hidden = false;
  carousel.classList.add('ready', 'linked');
  window.addEventListener('scroll', render, {passive: true});
  window.addEventListener('resize', layout);
  new ResizeObserver(layout).observe(stage);
  layout();
})();
