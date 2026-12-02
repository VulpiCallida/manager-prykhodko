(() => {
  const notice = document.querySelector('.copy-notice');
  let timeout;

  async function copyAddress(button) {
    const address = button.textContent.trim();
    try {
      await navigator.clipboard.writeText(address);
      return true;
    } catch {
      // Older browsers can copy a selection during the click instead.
      const field = document.createElement('textarea');
      field.value = address;
      field.readOnly = true;
      field.style.cssText = 'position:fixed;top:0;left:-9999px';
      document.body.append(field);
      field.select();
      try {
        return document.execCommand('copy');
      } catch {
        return false;
      } finally {
        field.remove();
        button.focus({preventScroll: true});
      }
    }
  }

  document.querySelectorAll('.copy-email').forEach(button => {
    button.addEventListener('click', async () => {
      const copied = await copyAddress(button);
      clearTimeout(timeout);
      notice.textContent = copied ? 'Адрес скопирован' : 'Не удалось скопировать адрес';
      timeout = setTimeout(() => { notice.textContent = ''; }, 2400);
    });
  });
})();
