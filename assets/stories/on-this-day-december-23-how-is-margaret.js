(() => {
  const prose = document.querySelector('.story .prose');
  if (!prose || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const viewer = document.createElement('dialog');
  viewer.className = 'margaret-viewer';
  viewer.setAttribute('aria-label', 'Enlarged image');
  const bar = document.createElement('div');
  const title = document.createElement('span');
  const zoom = document.createElement('button');
  const close = document.createElement('button');
  const full = new Image();
  full.alt = '';
  close.textContent = 'Close';
  bar.append(title, zoom, close);
  viewer.append(bar, full);
  document.body.append(viewer);

  function scale(enlarged) {
    viewer.classList.toggle('large', enlarged);
    zoom.textContent = enlarged ? 'Fit to screen' : 'Enlarge';
    viewer.scrollTo(0,0);
  }
  const toggle = () => scale(!viewer.classList.contains('large'));
  zoom.addEventListener('click', toggle);
  full.addEventListener('click', toggle);
  close.addEventListener('click', () => viewer.close());
  for (const img of prose.querySelectorAll('figure img')) {
    const link = img.closest('a');
    if (!link) continue;
    const card = img.src.match(/\/(\d{4})-(front|back)-1\.avif$/);
    const label = card ? 'No. '+card[1]+' · '+card[2] :
      img.src.includes('e002042081') ? '1911 census · Charlottetown · Line 8' :
      img.src.includes('19070828') ? 'The Guardian · August 28, 1907' : 'The Guardian · October 24, 1931';
    link.setAttribute('aria-haspopup','dialog');
    link.setAttribute('aria-label','Enlarge '+img.alt);
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return;
      event.preventDefault();
      full.src = img.src;
      full.alt = img.alt;
      title.textContent = label;
      viewer.showModal();
      scale(false);
      close.focus({preventScroll:true});
    });
  }
})();
