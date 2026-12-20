(() => {
  const pane = document.getElementById('dna-window-4623b-2');
  if (!pane) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Tilt the writing';
  button.setAttribute('aria-controls',pane.id);
  button.setAttribute('aria-pressed','false');
  button.addEventListener('click', () => {
    const turned = pane.classList.toggle('turned');
    button.setAttribute('aria-pressed',String(turned));
    button.textContent = turned ? 'Put it back' : 'Tilt the writing';
  });
  pane.closest('figure').querySelector('figcaption').append(button);
})();
