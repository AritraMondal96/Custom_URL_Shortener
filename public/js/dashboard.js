// Expiry Date Validation
const expiryInput = document.getElementById('expiresAt');

if (expiryInput) {
  const createForm = expiryInput.closest('form');

  // Apply minimum date only on the Create Link form.
  // This allows users to edit expired links without date restrictions.
  if (createForm && createForm.action.endsWith('/u')) {
    const now = new Date();

    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());

    expiryInput.min = now.toISOString().slice(0, 16);
  }
}

// Copy Short Link Functionality
const copyButtons = document.querySelectorAll('.copy-link');

copyButtons.forEach((button) => {
  button.addEventListener('click', async () => {
    const shortUrl = button.dataset.copyUrl;

    if (!shortUrl) return;

    try {
      await navigator.clipboard.writeText(shortUrl);

      const originalText = button.textContent;

      button.textContent = 'Copied!';

      setTimeout(() => {
        button.textContent = originalText;
      }, 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);

      alert('Unable to copy link. Please copy it manually.');
    }
  });
});
