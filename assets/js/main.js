// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const revealPage = () => {
  document.body.classList.add('is-ready');
  document.body.classList.remove('is-loading');
};

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealPage();
} else {
  window.addEventListener('load', () => {
    window.setTimeout(revealPage, 1100);
  });
}

// Voltar ao topo
const toTopBtn = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    toTopBtn?.classList.add('visible');
  } else {
    toTopBtn?.classList.remove('visible');
  }
});
