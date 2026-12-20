// Combine the two catalogue scans in the browser, just as in a hold-to-light card.
(() => {
  const box = document.getElementById('dna-tunnel-light');
  if (!box) return;
  const [front, back] = [...box.closest('.prose').querySelectorAll('img[src*="/1865-"]')];
  if (!front || !back) return;
  box.innerHTML = `
    <div class="paper">
      <img alt="A steamer between Cape Traverse and Cape Tormentine. In the light a train appears beneath the Strait.">
      <img class="reverse" alt="">
    </div>
    <div class="controls">
      <button type="button">Hold to the light</button>
      <input id="tunnel-lamp" type="range" min="0" max="100" value="0" aria-label="Amount of the back showing through">
      <output for="tunnel-lamp" aria-live="off">0%</output>
    </div>
    <p>Simulated with the two scans of <a href="../../cards/1865/">postcard 1865</a>. Move the slider to let the light through a little at a time.</p>`;
  const [face, reverse] = box.querySelectorAll('img');
  face.src = front.src;
  reverse.src = back.src;
  const control = box.querySelector('input');
  const toggle = box.querySelector('button');
  const reading = box.querySelector('output');
  function lamp() {
    const value = Number(control.value);
    reverse.style.opacity = value / 100;
    toggle.textContent = value ? 'Lower the card' : 'Hold to the light';
    reading.value = value + '%';
  }
  control.addEventListener('input', lamp);
  toggle.addEventListener('click', () => {
    control.value = Number(control.value) ? 0 : 84;
    lamp();
  });
  lamp();
})();
