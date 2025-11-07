// Smooth scroll to section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Contact form submit message
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  alert('Thank you for contacting me! I will get back to you soon.');
  this.reset();
});
function openProject(url) {
  window.open(url, '_blank');
}
// Navbar toggle for mobile
const menuIcon = document.getElementById('menu-icon');
const navbar = document.getElementById('navbar');
let menuOpen = false;

menuIcon.addEventListener('click', () => {
  menuOpen = !menuOpen;
  navbar.classList.toggle('active');

  // Toggle icon between ☰ and ✖
  if (menuOpen) {
    menuIcon.innerHTML = '&#10005;'; // ✖ icon
  } else {
    menuIcon.innerHTML = '&#9776;'; // ☰ icon
  }
});
// Close menu when any nav link is clicked
document.querySelectorAll('#navbar a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
    menuIcon.innerHTML = '&#9776;';
    menuOpen = false;
  });
});
