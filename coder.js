const cursorGlow = document.createElement('div');
cursorGlow.className = 'c-cursor-glow';
document.body.appendChild(cursorGlow);

window.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

const phrases = [
  'Designer photo & vidéo...',
  'Vibe codeur — je construis avec le code...',
  'Images, montage et interfaces : un seul fil conducteur.'
];
const typingEl = document.getElementById('typing');
if (typingEl) {
  let p = 0;
  let i = 0;
  let deleting = false;
  const tick = () => {
    const current = phrases[p];
    typingEl.textContent = current.slice(0, i);
    if (!deleting && i < current.length) {
      i++;
      setTimeout(tick, 45);
    } else if (!deleting) {
      deleting = true;
      setTimeout(tick, 1600);
    } else if (i > 0) {
      i--;
      setTimeout(tick, 20);
    } else {
      deleting = false;
      p = (p + 1) % phrases.length;
      setTimeout(tick, 300);
    }
  };
  tick();
}

const reveals = document.querySelectorAll('.c-reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach((el) => revealObserver.observe(el));

