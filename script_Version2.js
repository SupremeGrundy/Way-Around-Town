document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  // Simple feedback for demo purposes
  document.getElementById('formMessage').textContent = 'Thank you for contacting us!';
  this.reset();
});