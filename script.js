// Switch theme button
const themeBtn = document.getElementById('themeBtn');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.textContent =
      document.body.classList.contains('dark-mode')
        ? 'Light Theme'
        : 'Dark Theme';
  });
}

// Contact form validation
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const msg = document.getElementById('formMessage');

    if (!name || !email || !message) {
      msg.textContent = "Please fill in all fields!";
      msg.style.color = "red";
    } else if (!email.includes('@')) {
      msg.textContent = "Invalid email format!";
      msg.style.color = "orange";
    } else {
      msg.textContent = "Message sent successfully!";
      msg.style.color = "green";
      form.reset();
    }
  });
}

// Product "Buy Now" button
const buyBtn = document.getElementById('buyBtn');
if (buyBtn) {
  buyBtn.addEventListener('click', () => {
    alert("Thank you for your interest! This feature will be available soon.");
  });
}
