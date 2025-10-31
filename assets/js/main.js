// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll for same-page links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Simple project filter
(function () {
  function initFilter() {
    const buttons = document.querySelectorAll('[data-filter]');
    const cards = document.querySelectorAll('.project-card');
    
    if (buttons.length === 0 || cards.length === 0) return;
    
    buttons.forEach((btn) => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Update active button
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Get filter category
        const category = btn.getAttribute('data-filter');
        
        // Filter cards
        cards.forEach((card) => {
          const cardCategory = card.getAttribute('data-category');
          if (category === 'all' || cardCategory === category) {
            card.classList.remove('hide');
          } else {
            card.classList.add('hide');
          }
        });
      });
    });
  }
  
  // Run immediately if DOM is ready, otherwise wait
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFilter);
  } else {
    initFilter();
  }
})();

// Contact form submission with EmailJS
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const sendBtn = document.getElementById('sendBtn');

// EmailJS Configuration
const EMAILJS_PUBLIC_KEY = 'xvEcGWirohXSO7TGs';
const EMAILJS_SERVICE_ID = 'service_xtpdki5';
const EMAILJS_TEMPLATE_ID = 'template_rfg1pl4';

// Initialize EmailJS
if (typeof emailjs !== 'undefined') {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

if (contactForm && formStatus && sendBtn) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Disable button and show loading
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Sending...';
    formStatus.textContent = '';
    
    try {
      // Get form values
      const templateParams = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
      };
      
      // Send email using EmailJS
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );
      
      // Success
      formStatus.textContent = 'Message sent successfully! I\'ll get back to you soon.';
      formStatus.className = 'small text-success';
      contactForm.reset();
      
    } catch (error) {
      console.error('EmailJS Error:', error);
      formStatus.textContent = 'Error sending message. Please email directly at omarkhraim@hotmail.com';
      formStatus.className = 'small text-danger';
    } finally {
      // Re-enable button
      sendBtn.disabled = false;
      sendBtn.innerHTML = '<i class="bi bi-send me-2"></i>Send';
    }
  });
}


