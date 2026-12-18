// Small front-end demo: forms show a confirmation message. No data is sent to a server.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const message = form.querySelector('.notice');
      if (message) {
        message.textContent = 'Thank you! Your form has been submitted for this demo.';
        message.style.display = 'block';
        form.reset();
      }
    });
  });
});
