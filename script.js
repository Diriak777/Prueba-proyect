AOS.init({
  duration: 800,
  once: true
});

// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

mobileToggle.addEventListener('click', () => {
  navbarMenu.classList.toggle('active');
  mobileToggle.innerHTML = navbarMenu.classList.contains('active') 
    ? '<i class="fas fa-times"></i>' 
    : '<i class="fas fa-bars"></i>';
});

// Close menu when clicking a link
const navLinks = document.querySelectorAll('.navbar-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbarMenu.classList.remove('active');
    mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Back to top button
const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.classList.add('active');
  } else {
    backToTop.classList.remove('active');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  contactForm.innerHTML = `
    <div style="text-align: center; padding: 2rem 0;">
      <i class="fas fa-check-circle" style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;"></i>
      <h3 style="margin-bottom: 1rem;">¡Mensaje enviado!</h3>
      <p style="margin-bottom: 2rem;">Gracias por tu mensaje, ${name}. Te responderé lo antes posible.</p>
      <button class="btn btn-primary" id="newMessageBtn">
        <i class="fas fa-paper-plane"></i> Enviar otro mensaje
      </button>
    </div>
  `;
  document.getElementById('newMessageBtn').addEventListener('click', () => {
    window.location.reload();
  });
});