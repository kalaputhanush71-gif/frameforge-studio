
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
// FRAMEFORGE CREATE - AI IMAGE GENERATOR

const aiPrompt = document.getElementById('aiImagePrompt');
const generateBtn = document.getElementById('generateImageBtn');
const imagePreview = document.getElementById('aiImagePreview');

if (aiPrompt && generateBtn && imagePreview) {

generateBtn.addEventListener('click', () => {

const prompt = aiPrompt.value.trim();

if (!prompt) {
  imagePreview.textContent =
    'Please enter an image description first.';
  return;
}


// FRAMEFORGE CREATE - AI IMAGE GENERATOR

const aiPrompt = document.getElementById('aiImagePrompt');
const generateBtn = document.getElementById('generateImageBtn');
const imagePreview = document.getElementById('aiImagePreview');

const AI_API_URL =
  'https://frameforge-ai.kalaputhanush71.workers.dev/api/generate';

if (aiPrompt && generateBtn && imagePreview) {

  generateBtn.addEventListener('click', async () => {

    const prompt = aiPrompt.value.trim();

    if (!prompt) {
      imagePreview.textContent =
        'Please enter an image description first.';
      return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';
    imagePreview.textContent = 'Creating your AI image...';

    try {
      const response = await fetch(AI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt })
      });

      if (!response.ok) {
        throw new Error('Image generation failed: ' + response.status);
      }

      const imageBlob = await response.blob();
      const imageUrl = URL.createObjectURL(imageBlob);

      imagePreview.replaceChildren();

      const img = document.createElement('img');
      img.src = imageUrl;
      img.alt = 'AI Generated Image';

      imagePreview.appendChild(img);

    } catch (error) {
      console.error('AI Image Error:', error);

      imagePreview.textContent =
        'Image generation failed. Please try again.';
    }

    generateBtn.disabled = false;
    generateBtn.textContent = 'Generate Image ✦';

  });

}

});

}
