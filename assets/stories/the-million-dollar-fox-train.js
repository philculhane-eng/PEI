(() => {
  const pane = document.getElementById('dna-window-3716-1');
  if (!pane) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Turn the photograph ↻';
  button.setAttribute('aria-controls',pane.id);
  button.setAttribute('aria-pressed','false');
  button.addEventListener('click', () => {
    const turned = pane.classList.toggle('turned');
    button.setAttribute('aria-pressed',String(turned));
    button.textContent = turned ? 'Stand them up again ↺' : 'Turn the photograph ↻';
  });
  pane.closest('figure').querySelector('figcaption').append(button);
})();
