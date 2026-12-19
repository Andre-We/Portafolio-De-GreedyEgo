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

const evidenceInput = document.querySelector('#evidence-files');
const evidenceGallery = document.querySelector('.evidence-gallery');
evidenceInput?.addEventListener('change', () => {
  [...(evidenceInput.files || [])].filter((file) => file.type.startsWith('image/')).forEach((file) => {
    const figure = document.createElement('figure');
    figure.className = 'evidence-item';
    const image = document.createElement('img');
    image.src = URL.createObjectURL(file);
    image.alt = 'Captura de evidencia';
    const caption = document.createElement('figcaption');
    caption.textContent = file.name;
    figure.append(image, caption);
    evidenceGallery.append(figure);
  });
  evidenceInput.value = '';
});
