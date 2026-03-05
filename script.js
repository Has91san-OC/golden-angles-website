// Mobile menu
function toggleMenu() {
  const nav = document.querySelector('.main-nav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.flexDirection = 'column';
  nav.style.position = 'absolute';
  nav.style.top = '70px';
  nav.style.right = '24px';
  nav.style.background = '#111118';
  nav.style.padding = '16px';
  nav.style.borderRadius = '12px';
  nav.style.border = '1px solid rgba(255,215,0,0.2)';
}

// Portfolio filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .blog-card, .testimonial-card, .portfolio-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease';
  observer.observe(el);
});

// Header scroll
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  header.style.padding = window.scrollY > 50 ? '10px 0' : '16px 0';
});

// Form submit
document.querySelector('.contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = '✅ تم الإرسال بنجاح!';
  btn.style.background = 'linear-gradient(135deg,#00b09b,#96c93d)';
  setTimeout(() => {
    btn.textContent = 'أرسل طلبك ✦';
    btn.style.background = '';
  }, 3000);
});
