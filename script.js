// Navbar scroll effect
window.addEventListener('scroll', function() {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(6,182,212,0.85)'; // Slightly bright accent
    nav.style.transition = '0.3s ease';
  } else {
    nav.style.background = 'rgba(255,255,255,0.05)';
  }
});

// Mobile menu toggle
const navLinks = document.querySelector('.nav-links');
const nav = document.querySelector('nav');

const toggleMenu = () => {
  navLinks.classList.toggle('active');
};

// Create hamburger icon dynamically
const hamburger = document.createElement('div');
hamburger.classList.add('hamburger');
hamburger.innerHTML = '&#9776;'; // Hamburger ☰
nav.appendChild(hamburger);

hamburger.addEventListener('click', toggleMenu);
