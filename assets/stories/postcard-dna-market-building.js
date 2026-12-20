// The same four scans shown above, registered on the Market Building doorway.
(() => {
  const host = document.getElementById('dna-market-slide');
  if (!host) return;
  const layers = {
  "3012": {
    "url": "../../images/cards/3012-front-1.avif",
    "w": 1653,
    "h": 1052,
    "transform": "translate(500.0 235.0) scale(1.000000000) rotate(-0.0000000) translate(-1090.0000 -790.0000)",
    "alt": "Haszard & Moore’s coloured view of the carriages at the Market House."
  },
  "0135": {
    "url": "../../images/cards/0135-front-1.avif",
    "w": 1641,
    "h": 1060,
    "transform": "translate(500.0 235.0) scale(1.024350869) rotate(0.3116167) translate(-1038.3987 -769.9746)",
    "alt": "Taylor’s printing of the market, showing the same wheels, doorway and man."
  },
  "4169": {
    "url": "../../images/cards/4169-front-1.avif",
    "w": 1659,
    "h": 1100,
    "transform": "translate(500.0 235.0) scale(1.466517571) rotate(0.1790573) translate(-819.8812 -602.9806)",
    "alt": "The same carriages in the view bearing the credit Photo Bayer."
  },
  "album": {
    "url": "../../assets/stories/dna-market-carter-album.webp",
    "w": 1400,
    "h": 1062,
    "transform": "translate(500.0 235.0) scale(1.392824586) rotate(-0.5779135) translate(-838.2909 -667.4179)",
    "alt": "The same row of vehicles in the Carter & Co. souvenir album."
  }
};
  const left = [
    ['0135','Taylor’s Book Store · 0135'],
    ['4169','Photo Bayer · 4169'],
    ['album','Carter’s album']
  ];
  const options = left.map(([key,name],i) =>
    `<button type="button" data-version="${key}" aria-pressed="${i===0}">${name}</button>`
  ).join('');
  host.innerHTML = `<div class="choices" role="group" aria-label="Choose the printing on the left">${options}</div>
    <div class="compare">
      <div class="colour"></div>
      <div class="overlay"></div>
      <span class="seam" aria-hidden="true"><b>↔</b></span>
      <input id="market-cut" aria-label="Slide across the market carriages" type="range" min="0" max="100" value="49">
    </div>
    <div class="sides"><span id="market-left"></span><span>Haszard &amp; Moore · 3012</span></div>
    <p>Drag the line or use the arrow keys. Watch the wheels and the figure beside the last carriage. Then try the page from Carter &amp; Co.’s <em>Charlottetown: The Beautiful City of Prince Edward Island</em>, <a href="https://archive.org/details/charlottetownbea00lous/page/n34/mode/1up">Internet Archive, scan 34</a>. The album credits W. S. Louson with furnishing the photographs.</p>`;
  const mount = (container,key) => {
    const item = layers[key];
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 1000 470');
    svg.setAttribute('role','img');
    svg.setAttribute('aria-label',item.alt);
    const image = document.createElementNS(ns,'image');
    image.setAttribute('width',item.w);
    image.setAttribute('height',item.h);
    image.setAttribute('transform',item.transform);
    image.setAttribute('href',item.url);
    svg.appendChild(image);
    container.appendChild(svg);
    return svg;
  };
  mount(host.querySelector('.colour'),'3012');
  const overlay = host.querySelector('.overlay');
  const editions = new Map(left.map(([key])=>[key,mount(overlay,key)]));
  const slider = host.querySelector('input'), stage = host.querySelector('.compare');
  const label = host.querySelector('#market-left'), buttons = host.querySelectorAll('button');
  function update(){
    stage.style.setProperty('--cut',slider.value+'%');
    slider.setAttribute('aria-valuetext',slider.value+'% '+label.textContent+', '+(100-slider.value)+'% Haszard & Moore');
  }
  function choose(button){
    for (const b of buttons) b.setAttribute('aria-pressed',String(b===button));
    for (const [key,view] of editions) view.style.display = button.dataset.version===key?'block':'none';
    label.textContent=button.textContent;
    if (+slider.value<6) slider.value=50;
    update();
  }
  for(const b of buttons) b.addEventListener('click',()=>choose(b));
  slider.addEventListener('input',update);
  function drag(e){
    const rect = stage.getBoundingClientRect();
    slider.value=Math.round(100*(e.clientX-rect.left)/rect.width);
    update();
  }
  slider.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return;
    e.preventDefault();
    slider.focus({preventScroll:true});
    slider.setPointerCapture(e.pointerId);
    drag(e);
  });
  slider.addEventListener('pointermove',e=>{if(slider.hasPointerCapture(e.pointerId))drag(e)});
  choose(buttons[0]);
})();
