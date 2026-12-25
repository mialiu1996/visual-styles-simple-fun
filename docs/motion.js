const header = document.querySelector('.header');
const exhibition = document.querySelector('.exhibition');
const frame = exhibition.querySelector('.liquid');
const image = frame.querySelector('img');
const cover = frame.querySelector('.cover');
const about = exhibition.querySelector('.about');
const copy = about.querySelector('.about-copy');

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const floatMotion = matchMedia('(min-width: 760px) and (min-height: 520px) and (prefers-reduced-motion: no-preference)');
const supportsPath = CSS.supports('clip-path', 'path("M0 0 L1 1 Z")');
const unit = value => Math.max(0, Math.min(1, value));
const ease = t => t * t * (3 - 2 * t);

let frameRequest = 0;
let lastTime = 0;
let travel = 0;
let layout;

function rippleClip(left, top, width, height, progress) {
  const turn = progress * 2 * Math.PI;
  const swell = Math.min(width, height) * Math.sin(Math.PI * progress) ** 2;
  const radius = phase => swell * (.21 + .085 * Math.sin(turn + phase));
  const tl = radius(0), tr = radius(Math.PI / 2), br = radius(Math.PI), bl = radius(-Math.PI / 2);
  let path = `M ${left + tl} ${top}`;

  // Connect each rolling edge to the next corner with a shared tangent.
  function edge(x, y, dx, dy, length, start, end, phase, depth) {
    const point = (along, inward = 0) => `${x + dx * along - dy * inward} ${y + dy * along + dx * inward}`;
    const crest = start + (length - start - end) * (.5 + .18 * Math.sin(turn + phase));
    const lift = swell * depth * (.55 + .45 * Math.cos(turn + phase));
    const reach = Math.min(crest - start, length - end - crest) * .55;
    path += ` C ${point(start + reach)} ${point(crest - reach, lift)} ${point(crest, lift)}`;
    path += ` S ${point(length - end - reach)} ${point(length - end)} Q ${point(length)} ${point(length, end)}`;
  }

  edge(left, top, 1, 0, width, tl, tr, 0, .1);
  edge(left + width, top, 0, 1, height, tr, br, Math.PI / 2, .14);
  edge(left + width, top + height, -1, 0, width, br, bl, Math.PI, .19);
  edge(left, top + height, 0, -1, height, bl, tl, -Math.PI / 2, .2);
  return `path("${path} Z")`;
}

function draw(time) {
  frameRequest = 0;
  if (!layout) return;
  const { width, height, imageHeight, start, gutter, endWidth, endHeight, aboutHeight, paddingTop } = layout;
  const scroll = Math.max(0, scrollY - start);
  const target = unit(scroll / height);
  const slideEnd = .53;
  const maxLag = .13;

  // Smooth wheel steps while bounding the lag so the frame clears the approaching text.
  const elapsed = Math.min(32, Math.max(0, time - lastTime));
  lastTime = time;
  travel = Math.max(target - maxLag, travel + (target - travel) * (1 - Math.exp(-elapsed / 60)));
  if (Math.abs(target - travel) < .001) travel = target;
  else scheduleDraw();

  const slide = ease(unit(travel / slideEnd));
  const settle = ease(unit((travel - slideEnd) / (1 - slideEnd)));
  const left = (width - gutter - endWidth) * slide;
  const right = gutter * slide;
  // Hold the visible crop below the navigation until its lower edge reaches the section boundary.
  const pin = Math.min(Math.max(0, scroll - aboutHeight), Math.max(0, height - endHeight - paddingTop - gutter));
  const top = paddingTop * settle + pin;
  const bottom = height * Math.min(target, slideEnd + maxLag) * (1 - settle)
    + (height - endHeight - paddingTop) * settle - pin;
  const visibleWidth = width - left - right;
  const visibleHeight = height - top - bottom;

  const endScale = Math.max(endWidth / width, endHeight / imageHeight);
  const scale = Math.max(1 + (endScale - 1) * slide, visibleHeight / imageHeight);
  const x = left + (visibleWidth - width * scale) * .57;
  const y = top + (visibleHeight - imageHeight * scale) * .47;
  image.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  frame.style.clipPath = supportsPath && travel > .002 && travel < .998
    ? rippleClip(left, top, visibleWidth, visibleHeight, travel)
    : `inset(${top}px ${right}px ${bottom}px ${left}px)`;
  const titleOpacity = 1 - ease(unit(target / .19));
  cover.style.setProperty('--cover-opacity', titleOpacity);
  cover.toggleAttribute('data-hidden', titleOpacity < .01);
  frame.toggleAttribute('data-travelling', target > .015);
}

function scheduleDraw() {
  if (layout && !frameRequest) frameRequest = requestAnimationFrame(draw);
}

function measure() {
  cancelAnimationFrame(frameRequest);
  frameRequest = 0;

  if (!floatMotion.matches) {
    layout = undefined;
    delete frame.dataset.float;
    delete frame.dataset.travelling;
    delete cover.dataset.hidden;
    cover.style.removeProperty('--cover-opacity');
    frame.style.removeProperty('clip-path');
    image.style.removeProperty('transform');
    return;
  }

  frame.dataset.float = '';
  const width = frame.clientWidth;
  const height = frame.clientHeight;
  const style = getComputedStyle(about);
  const gutter = parseFloat(style.paddingLeft);
  const paddingTop = Math.min(parseFloat(style.paddingTop), height * .16);
  const endWidth = Math.min(width * .43, width - copy.getBoundingClientRect().right - 2 * gutter);
  const endHeight = Math.min(endWidth * .92, height - paddingTop - gutter);
  const start = exhibition.getBoundingClientRect().top + scrollY - header.offsetHeight;
  layout = { width, height, imageHeight: image.offsetHeight, start, gutter, endWidth, endHeight, aboutHeight: about.offsetHeight, paddingTop };
  travel = unit((scrollY - start) / height);
  draw(performance.now());
}

const resize = new ResizeObserver(measure);
for (const element of [header, frame, about]) resize.observe(element);
floatMotion.addEventListener('change', measure);
addEventListener('scroll', scheduleDraw, { passive: true });
measure();

const links = [...header.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash)).reverse();
let navFrame = 0;

function updateNavigation() {
  navFrame = 0;
  const active = sections.find(section => section.getBoundingClientRect().top <= header.offsetHeight + 4) || exhibition;
  header.dataset.section = active.id;
  for (const link of links) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

addEventListener('scroll', () => {
  if (!navFrame) navFrame = requestAnimationFrame(updateNavigation);
}, { passive: true });
updateNavigation();

const rail = document.querySelector('.rail');
const controls = document.querySelector('.controls');
const previous = controls.querySelector('.prev');
const next = controls.querySelector('.next');

function updateControls() {
  const maxScroll = rail.scrollWidth - rail.clientWidth;
  controls.hidden = maxScroll < 2;
  previous.disabled = rail.scrollLeft < 2;
  next.disabled = rail.scrollLeft > maxScroll - 2;
}

function browse(direction) {
  const step = rail.firstElementChild.offsetWidth + parseFloat(getComputedStyle(rail).columnGap);
  rail.scrollBy({ left: direction * step, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
}

previous.addEventListener('click', () => browse(-1));
next.addEventListener('click', () => browse(1));
rail.addEventListener('scroll', updateControls, { passive: true });
new ResizeObserver(updateControls).observe(rail);
updateControls();

const detail = document.querySelector('.detail');
rail.addEventListener('click', event => {
  const work = event.target.closest('.work');
  if (!work) return;
  detail.querySelector('h2').textContent = work.dataset.title;
  detail.querySelector('.detail-body p').textContent = work.dataset.detail;
  detail.querySelector('.detail-art').replaceChildren(work.querySelector('.art').cloneNode(true));
  detail.showModal();
});
