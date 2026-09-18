import '@fontsource/marcellus/400.css';
import '@fontsource/archivo/400.css';
import '@fontsource/archivo/500.css';
import '@fontsource/archivo/600.css';
import './styles.css';
import { mountSketch } from './sketch.js';

// Reveal sections as they enter the viewport. Without IntersectionObserver, show everything.
const targets = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  targets.forEach((el) => io.observe(el));
} else {
  targets.forEach((el) => el.classList.add('in'));
}

// Hero: the pencil sketch of Charlotte.
const sketch = document.querySelector('.sketch');
if (sketch) mountSketch(sketch);
