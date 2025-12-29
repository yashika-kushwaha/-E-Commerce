document.addEventListener('DOMContentLoaded', () => {

  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  /* ===== Mobile Menu Toggle ===== */
  hamburger?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  /* ===== Close Menu On Link Click ===== */
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });

});