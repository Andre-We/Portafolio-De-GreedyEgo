const toast = document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('.copy-discord').forEach((button) => {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      toast.textContent = 'Discord copiado: ' + value;
    } catch {
      toast.textContent = value;
    }
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2200);
  });
});
