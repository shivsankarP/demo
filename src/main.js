import './style.css'

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu on link click
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Sticky Navbar Logic
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.classList.add('shadow-md');
  } else {
    // We keep shadow-sm in HTML by default, but can remove it here if we want completely flat at top
    // For now, let's just ensure it transitions nicely if we want to change background opacity
  }
});

// Smooth Scroll for Anchor Links (Browsers handle scroll-behavior: smooth in CSS, but this is a fallback/enhancement)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // Offset for fixed header
        behavior: 'smooth'
      });
    }
  });
});

// Intersection Observer for Fade-in Animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('opacity-100', 'translate-y-0');
      entry.target.classList.remove('opacity-0', 'translate-y-10');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Select elements to animate
// We can add a utility class 'animate-on-scroll' to elements we want to animate
// Or selecting specific sections.
// For the hero, I already added specific animation classes. 
// Let's add a general animation class for other sections.

const animatedElements = document.querySelectorAll('.animate-fade-in-up');
animatedElements.forEach((el) => {
  // Initial state
  el.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-700', 'ease-out');
  observer.observe(el);
});
