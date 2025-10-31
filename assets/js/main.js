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
  const buttons = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.project-card');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter');
      cards.forEach((card) => {
        const isMatch = category === 'all' || card.getAttribute('data-category') === category;
        card.classList.toggle('hide', !isMatch);
      });
    });
  });
})();

// Contact form submission
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const sendBtn = document.getElementById('sendBtn');

if (contactForm && formStatus && sendBtn) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Disable button and show loading
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Sending...';
    formStatus.textContent = '';
    
    // Get form data
    const formData = new FormData(contactForm);
    
    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        formStatus.textContent = 'Message sent successfully! I\'ll get back to you soon.';
        formStatus.className = 'small text-success';
        contactForm.reset();
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      formStatus.textContent = 'Error sending message. Please email directly at omarkhraim@hotmail.com';
      formStatus.className = 'small text-danger';
    } finally {
      // Re-enable button
      sendBtn.disabled = false;
      sendBtn.innerHTML = '<i class="bi bi-send me-2"></i>Send';
    }
  });
}


