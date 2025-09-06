// Smooth scroll for internal links
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  e.preventDefault();
  const target = document.querySelector(a.getAttribute('href'));
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Animate skill bars when they enter viewport
document.addEventListener('DOMContentLoaded', () => {
  const bars = document.querySelectorAll('.skill-bar-inner');

  if ('IntersectionObserver' in window && bars.length) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const pct = el.dataset.percent || '0';
          el.style.width = pct + '%';
          el.setAttribute('aria-valuenow', pct);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.25 });

    bars.forEach(b => {
      obs.observe(b);
    });
  } else {
    // fallback: set widths immediately
    bars.forEach(b => {
      b.style.width = (b.dataset.percent || '0') + '%';
      b.setAttribute('aria-valuenow', b.dataset.percent || '0');
    });
  }

  // Insert current year into footer
  const y = new Date().getFullYear();
  const el = document.getElementById('year');
  if (el) el.textContent = y;
});
