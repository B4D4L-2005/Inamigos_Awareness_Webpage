// No JavaScript functionality was present in the original file
// You can add interactive features here such as:
// - Smooth scrolling for navigation links
// - Mobile menu toggle
// - Image lazy loading
// - Scroll animations

// Example: Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Mobile menu toggle (if needed in future)
window.addEventListener('resize', function() {
  if (window.innerWidth > 900) {
    document.querySelector('.nav-links').style.display = 'flex';
  }
});