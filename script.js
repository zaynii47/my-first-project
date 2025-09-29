// Toggle mobile menu
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Scroll to top button
const scrollTopBtn = document.getElementById('scroll-top');
scrollTopBtn.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top:0, behavior:'smooth' });
});

// Simple form validation
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Message sent! (demo only)');
  form.reset();
});
