document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const responseMessage = document.getElementById('responseMessage');

  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const message = this.message.value.trim();

  if (!name || !email || !message) {
    responseMessage.textContent = 'Please fill in all required fields.';
    responseMessage.className = 'response-message error';
    return;
  }
  
  responseMessage.textContent = 'Sending message...';

  setTimeout(() => {
    responseMessage.textContent = 'Thank you for reaching out. Your message has been sent!';
    responseMessage.className = 'response-message success';
    this.reset();
  }, 1500);
});
