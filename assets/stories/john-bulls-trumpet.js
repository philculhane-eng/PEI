(() => {
'use strict';
const body = document.getElementById('dna-trumpet');
if (!body) return;
const graphics = {
  "dna-trumpet-picture-1": "<button class=\"zoom\" type=\"button\" aria-label=\"Enlarge the picture and message on postcard 3935\"><img src=\"../../images/cards/3935-front-1.avif\" width=\"1666\" height=\"1049\" alt=\"A two-funnelled warship seen from astern, with a handwritten message to the right of the picture.\"></button>",
  "dna-trumpet-picture-2": "<button class=\"zoom\" type=\"button\" aria-label=\"Enlarge the address, postmark and printer’s imprint\"><img src=\"../../images/cards/3935-back-1.avif\" width=\"1669\" height=\"1049\" alt=\"Card addressed to Master Orvill Muir in care of Sylvanus Muir, Esq., New Glasgow, Nova Scotia. Stanley Bridge postmark, 13 August 1903.\"></button>",
  "dna-trumpet-picture-3": "<button type=\"button\" class=\"zoom\" aria-label=\"Enlarge Orville Muir’s next-of-kin card\">\n    <img src=\"../../assets/stories/trumpet-kin.jpg\" width=\"1630\" height=\"1090\" alt=\"Private Orville Muir, number 3180794. Father, Sylvanus Muir, Box 252, New Glasgow, Pictou County, N.S. Born at New Glasgow on 11 August 1893.\">\n  </button>",
  "dna-trumpet-picture-4": "<button type=\"button\" class=\"zoom\" aria-label=\"Enlarge the printer’s line on card 3935\"><svg role=\"img\" aria-label=\"Printed at The Prince Edward Island Magazine Office, Richmond St. Phone 189A.\" width=\"1180\" height=\"60\" viewBox=\"82 986 1180 60\"><image href=\"../../images/cards/3935-back-1.avif\" width=\"1669\" height=\"1049\"/></svg></button>",
  "dna-trumpet-picture-5": "<button type=\"button\" class=\"zoom\" aria-label=\"Enlarge the Charlottetown frontispiece and its caption\">\n    <svg id=\"plate\" role=\"img\" aria-label=\"The magazine’s wider photograph of HMS Crescent. A rowing boat occupies the left foreground. The postcard can be laid over the photograph.\" width=\"980\" height=\"635\" viewBox=\"130 92 980 635\">\n      <defs><clipPath id=\"print-boundary\"><polygon points=\"42,57 940,48 950,951 50,958\"/></clipPath></defs>\n      <image href=\"../../assets/stories/trumpet-plate.jpg\" width=\"768\" height=\"1254\" transform=\"translate(1254 0) rotate(90)\"/>\n      <g id=\"card-overlay\" opacity=\"0\" transform=\"matrix(.58225 .02920 -.02804 .58060 425.49 66.63)\" clip-path=\"url(#print-boundary)\"><image width=\"1666\" height=\"1049\" href=\"../../images/cards/3935-front-1.avif\"/></g>\n    </svg>\n  </button>",
  "dna-trumpet-picture-6": "<button class=\"zoom\" type=\"button\" aria-label=\"Enlarge the magazine contents page\" data-full=\"contents\">\n      <svg width=\"750\" height=\"345\" viewBox=\"10 41 750 345\" role=\"img\" aria-label=\"The first item in the contents is H. M. S. Crescent, Frontispiece.\"><image href=\"../../assets/stories/trumpet-contents.jpg\" width=\"768\" height=\"1254\"/></svg>\n    </button>",
  "dna-trumpet-picture-7": "<button class=\"zoom\" type=\"button\" aria-label=\"Enlarge the first page of the August issue\" data-full=\"facing\">\n      <svg width=\"750\" height=\"345\" viewBox=\"0 115 750 345\" role=\"img\" aria-label=\"Masthead for August 1900, volume II, number 6, and the title of The Star Hill Survey.\"><image href=\"../../assets/stories/trumpet-facing.jpg\" width=\"768\" height=\"1254\"/></svg>\n    </button>",
  "dna-trumpet-picture-8": "<button class=\"zoom\" type=\"button\" aria-label=\"Enlarge the newspaper report of the squadron’s arrival\"><img src=\"../../assets/stories/trumpet-news.png\" width=\"1540\" height=\"1145\" alt=\"The Daily Examiner, 12 July 1900. Warships in Port. The Crescent, Tribune and Quail Arrive To-Day.\"></button>",
  "dna-trumpet-picture-9": "<button class=\"zoom\" type=\"button\" aria-label=\"Enlarge the Notman photograph at Halifax\"><img src=\"../../assets/stories/trumpet-halifax.jpg\" width=\"760\" height=\"481\" alt=\"HMS Crescent broadside at Halifax, with a long awning aft, two pale funnels and a flag at the forward masthead.\"></button>",
  "dna-trumpet-picture-10": "<button type=\"button\" class=\"zoom\" data-full=\"voyage\" aria-label=\"Read the full page recording Orville’s arrival in England\">\n    <svg width=\"1075\" height=\"88\" viewBox=\"709 749 1075 88\" role=\"img\" aria-label=\"Arrived in England, 19-4-18, S/S Metagama.\"><image href=\"../../assets/stories/trumpet-voyage.jpg\" width=\"1900\" height=\"1445\"/></svg>\n  </button>",
  "dna-trumpet-picture-11": "<button type=\"button\" class=\"zoom\" data-full=\"france\" aria-label=\"Read the full service sheet with its two date columns\">\n    <svg width=\"1710\" height=\"324\" viewBox=\"35 1002 1710 324\" role=\"img\" aria-label=\"In France, 27 October 1918. The last line reads Joined Unit. The report is dated 9 November at left and the event 2 November at right.\"><image href=\"../../assets/stories/trumpet-france.jpg\" width=\"2100\" height=\"1762\"/></svg>\n  </button>",
  "dna-trumpet-picture-12": "<button type=\"button\" class=\"zoom\" aria-label=\"Enlarge the particulars of recruit\"><img src=\"../../assets/stories/trumpet-recruit.jpg\" width=\"1271\" height=\"2050\" alt=\"Orville Muir’s signed recruit form. Born 11 August 1893 in New Glasgow, Nova Scotia. Trade, steel worker.\"></button>",
  "dna-trumpet-picture-13": "<button type=\"button\" class=\"zoom\" aria-label=\"Enlarge Orville’s discharge certificate\"><img src=\"../../assets/stories/trumpet-discharge.jpg\" width=\"1294\" height=\"1460\" alt=\"Discharge certificate recording Orville’s service in France with the 85th Battalion. His signature appears above the discharge stamp of 15 June 1919.\"></button>",
  "dna-trumpet-picture-14": "<button type=\"button\" class=\"zoom\" data-full=\"sylvanus\" aria-label=\"Enlarge Sylvanus Muir’s complete death registration\">\n      <svg width=\"1160\" height=\"218\" viewBox=\"484 1823 1160 218\" role=\"img\" aria-label=\"Orville Muir, New Glasgow. Relationship to deceased, Son.\"><image href=\"../../assets/stories/trumpet-sylvanus.jpg\" width=\"3000\" height=\"2525\"/></svg>\n    </button>",
  "dna-trumpet-picture-15": "<button type=\"button\" class=\"zoom\" data-full=\"hannah\" aria-label=\"Enlarge Hannah Catherine Muir’s complete death registration\">\n      <svg width=\"1080\" height=\"203\" viewBox=\"457 1761 1080 203\" role=\"img\" aria-label=\"Orville Muir, Trenton, Nova Scotia. Relationship to deceased, Son.\"><image href=\"../../assets/stories/trumpet-hannah.jpg\" width=\"3000\" height=\"2324\"/></svg>\n    </button>",
  "dna-trumpet-picture-16": "<button type=\"button\" class=\"zoom\" aria-label=\"Enlarge the handwritten name on the postcard\">\n      <svg width=\"625\" height=\"217\" viewBox=\"534 405 625 217\" role=\"img\" aria-label=\"Master Orvill Muir, written across the crease in postcard 3935.\"><image href=\"../../images/cards/3935-back-1.avif\" width=\"1669\" height=\"1049\"/></svg>\n    </button>",
  "dna-trumpet-picture-17": "<button type=\"button\" class=\"zoom\" aria-label=\"Enlarge Orville Muir’s signature\">\n      <svg width=\"558\" height=\"194\" viewBox=\"86 856 558 194\" role=\"img\" aria-label=\"Orville Muir’s own signature on his discharge certificate.\"><image href=\"../../assets/stories/trumpet-discharge.jpg\" width=\"1294\" height=\"1460\"/></svg>\n    </button>"
};
for (const [id,markup] of Object.entries(graphics)) {
  const fallback=document.getElementById(id);
  if (!fallback) continue;
  const template=document.createElement('template');
  template.innerHTML=markup;
  const button=template.content.firstElementChild;
  const source=button.querySelector('img');
  if(source && !id.endsWith('picture-1')) source.loading='lazy';
  fallback.replaceWith(button);
}
document.getElementById('dna-trumpet-comparison').outerHTML="<div class=\"controls\"><button type=\"button\" data-value=\"0\">Magazine</button><input type=\"range\" min=\"0\" max=\"100\" value=\"0\" aria-label=\"Opacity of the postcard over the frontispiece\"><button type=\"button\" data-value=\"100\">Postcard 3935</button></div>";
document.body.insertAdjacentHTML('beforeend',"<dialog id=\"trumpet-zoom\" aria-label=\"Enlarged illustration\">\n  <form method=\"dialog\"><button type=\"button\" id=\"size\">Zoom in</button><button autofocus>Close \u00d7</button></form>\n  <div id=\"viewer\"></div>\n</dialog>");

const range=body.querySelector('input[type=range]');
const overlay=document.querySelector('#card-overlay');
function compare(n){
  range.value=n;
  overlay.setAttribute('opacity',n/100);
  range.setAttribute('aria-valuetext',n+'% postcard');
}
range.addEventListener('input',()=>compare(range.value));
for(const button of body.querySelectorAll('[data-value]')){
  button.addEventListener('click',()=>compare(button.dataset.value));
}
compare(0);

const dialog=document.querySelector('#trumpet-zoom');
const viewer=document.querySelector('#viewer');
const size=document.querySelector('#size');
function setSize(large){
  const picture=viewer.firstElementChild;
  const ratio=Number(picture.getAttribute('width'))/Number(picture.getAttribute('height'));
  const width=Math.min(innerWidth*.96,innerHeight*.81*ratio);
  picture.style.width=Math.round(large?Math.max(width*1.6,Number(picture.getAttribute('width'))):width)+'px';
  viewer.classList.toggle('large',large);
  size.textContent=large?'Fit to window':'Zoom in';
}
for(const button of body.querySelectorAll('.zoom')){
  button.addEventListener('click',()=>{
    let picture=button.firstElementChild.cloneNode(true);
    if(button.hasAttribute('data-full')){
      const full=document.createElement('img');
      const source=picture.querySelector('image');
      full.src=source.getAttribute('href');
      full.alt=picture.getAttribute('aria-label');
      full.width=Number(source.getAttribute('width'));
      full.height=Number(source.getAttribute('height'));
      picture=full;
    }
    if(picture.id==='plate'){
      picture.removeAttribute('id');
      picture.querySelector('clipPath').id='large-boundary';
      const layer=picture.querySelector('g');
      layer.removeAttribute('id');
      layer.setAttribute('clip-path','url(#large-boundary)');
    }
    viewer.replaceChildren(picture);
    setSize(false);
    dialog.showModal();
    viewer.scrollTo(0,0);
  });
}
function toggleZoom(e){
  const old=viewer.firstElementChild.getBoundingClientRect();
  const center=e.currentTarget===size;
  const x=center ? 0.5 : (e.clientX-old.left)/old.width;
  const y=center ? 0.5 : (e.clientY-old.top)/old.height;
  setSize(!viewer.classList.contains('large'));
  viewer.scrollTo(x*viewer.scrollWidth-viewer.clientWidth/2,y*viewer.scrollHeight-viewer.clientHeight/2);
}
size.addEventListener('click',toggleZoom);
viewer.addEventListener('click',toggleZoom);
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>viewer.replaceChildren());
window.addEventListener('resize',()=>{if(dialog.open)setSize(false)});

})();
