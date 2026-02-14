document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.querySelector('.hamburger');
  const navUl = document.querySelector('nav ul');
  if (!hamburger || !navUl) return;

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navUl.classList.toggle('open');
  });

  // Close mobile menu when a nav link is clicked
  navUl.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navUl.classList.remove('open');
    });
  });
});
