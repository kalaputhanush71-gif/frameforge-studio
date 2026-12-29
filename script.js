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

document.getElementById('year').textContent = new Date().getFullYear();

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();
  const project = formData.get('project');
  const details = formData.get('details').trim();

  // Front-end demo only: no message is sent or stored.
  formMessage.textContent =
    `Thanks, ${name}! Your ${project.toLowerCase()} enquiry is ready. Connect a form backend or business email to receive submissions.`;

  console.info('Demo enquiry:', { name, email, project, details });
  contactForm.reset();
});emailjs.init({
  publicKey: "T2_1iITm8GpSTEumM"
});
