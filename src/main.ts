import '@fontsource/marcellus/400.css';
import '@fontsource/archivo/400.css';
import '@fontsource/archivo/500.css';
import '@fontsource/archivo/600.css';
import '@fontsource/architects-daughter/400.css';
import './styles.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mountSketch } from './sketch';

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero: the pencil sketch.
const sketch = document.querySelector<HTMLElement>('.sketch');
if (sketch) mountSketch(sketch);

// Everything below the hero is drawn in as it scrolls into view.
// The "motion" class is what hides things first, so if this script never runs the page is simply all visible.
if (!reduced) {
  gsap.registerPlugin(ScrollTrigger);
  root.classList.add('motion');

  gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
  });

  // Rough.js strokes carry pathLength="1": draw each by running its dash offset from 1 to 0, like a pencil going over the page.
  gsap.utils.toArray<HTMLElement>('.draw').forEach((box) => {
    const lines = box.querySelectorAll('.rk-line');
    const fills = box.querySelectorAll('.rk-fill');
    const text = box.querySelectorAll('.parent > span, .motto span, .numeral, .holding h3, .holding p, .steps h3, .steps p, .hand, .tb-row, dt, dd, .label');
    const tl = gsap.timeline({ scrollTrigger: { trigger: box, start: 'top 82%', once: true } });
    tl.to(lines, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', stagger: { each: 0.045, from: 'start' } }, 0)
      .to(fills, { opacity: 1, duration: 0.6, stagger: 0.05 }, 0.5)
      .fromTo(text, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.04 }, 0.25);
  });
}
