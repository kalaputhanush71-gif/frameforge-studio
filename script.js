
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent =
  new Date().getFullYear();

// EmailJS setup
emailjs.init({
  publicKey: "T2_1iITm8GpSTEumM"
});

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);

  const templateParams = {
    from_name: formData.get('name').trim(),
    from_email: formData.get('email').trim(),
    service: formData.get('project'),
    message: formData.get('details').trim()
  };

  formMessage.textContent = 'Sending your enquiry...';

  try {
    await emailjs.send(
      'service_ifwb83c',
      'template_v4v7dvi',
      templateParams
    );

    formMessage.textContent =
      'Thank you! Your enquiry was sent successfully.';

    contactForm.reset();

  } catch (error) {
    console.error('Email error:', error);

    formMessage.textContent =
      'Sorry, message could not be sent. Please try again.';
  }
});
