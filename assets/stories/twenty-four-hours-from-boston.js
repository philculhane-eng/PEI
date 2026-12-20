(() => {
'use strict';
const story=document.getElementById('dna-boston');
if(!story)return;
for(const [id,classes] of Object.entries({
  "dna-boston-layout-1": "deck",
  "dna-boston-layout-2": "column",
  "dna-boston-layout-3": "column",
  "dna-boston-layout-4": "pair mixed",
  "dna-boston-layout-5": "column",
  "dna-boston-layout-6": "column",
  "dna-boston-layout-7": "wide",
  "dna-boston-layout-8": "pair",
  "dna-boston-layout-9": "pair mixed",
  "dna-boston-layout-10": "pair dunk",
  "dna-boston-layout-11": "column",
  "dna-boston-layout-12": "column",
  "dna-boston-layout-13": "record",
  "dna-boston-layout-14": "detail"
})){
 const block=document.getElementById(id);
 if(block)block.className=classes;
}
const pictures={
  "dna-boston-picture-1": "<button class=\"zoom\" type=\"button\" data-key=\"4024-front\" aria-label=\"Open postcard 4024. Two trout laid side by side on a bag, a fishing rod across them. The little photograph occupies the upper left corner of the postcard.\" title=\"Open postcard 4024\"><img width=\"1667\" height=\"1045\" src=\"../../images/cards/4024-front-1.avif\" alt=\"Two trout laid side by side on a bag, a fishing rod across them. The little photograph occupies the upper left corner of the postcard.\"></button>",
  "dna-boston-picture-2": "<button class=\"zoom\" type=\"button\" data-key=\"4024-back\" aria-label=\"Open postcard 4024. A promise of twenty-four hours from Boston or Montreal. An ideal place for Summer holidays.\" title=\"Open postcard 4024\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"369 58 905 344\" width=\"905\" height=\"344\" role=\"img\" aria-label=\"A promise of twenty-four hours from Boston or Montreal. An ideal place for Summer holidays.\"><image width=\"1668\" height=\"1048\" href=\"../../images/cards/4024-back-1.avif\"/></svg></button>",
  "dna-boston-picture-3": "<button class=\"zoom\" type=\"button\" data-key=\"2013-front\" aria-label=\"Open postcard 2013. A party fishing along the bank of the Dunk, with most of the front left clear for a message.\" title=\"Open postcard 2013\"><img loading=\"lazy\" width=\"1058\" height=\"1674\" src=\"../../images/cards/2013-front-1.avif\" alt=\"A party fishing along the bank of the Dunk, with most of the front left clear for a message.\"></button>",
  "dna-boston-picture-4": "<button class=\"zoom\" type=\"button\" data-key=\"2013-back\" aria-label=\"Open postcard 2013. The Summerside Improvement and Tourist Association invites Islanders home for the reunion and carnival, 11 to 23 July 1904.\" title=\"Open postcard 2013\"><img loading=\"lazy\" width=\"1672\" height=\"1057\" src=\"../../images/cards/2013-back-1.avif\" alt=\"The Summerside Improvement and Tourist Association invites Islanders home for the reunion and carnival, 11 to 23 July 1904.\"></button>",
  "dna-boston-picture-5": "<button class=\"zoom\" type=\"button\" data-key=\"3585-front\" aria-label=\"Open postcard 3585. The black-hulled steamer Northumberland under way, with a long plume of smoke trailing astern.\" title=\"Open postcard 3585\"><img loading=\"lazy\" width=\"1653\" height=\"1057\" src=\"../../images/cards/3585-front-1.avif\" alt=\"The black-hulled steamer Northumberland under way, with a long plume of smoke trailing astern.\"></button>",
  "dna-boston-picture-6": "<button class=\"zoom\" type=\"button\" data-key=\"rustico\" aria-label=\"Open full page. Fishing schooners crossing the bar at Rustico. A small bathing-house stands just above the surf on the right.\" title=\"Open full page\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"170 385 1610 1297\" width=\"1610\" height=\"1297\" role=\"img\" aria-label=\"Fishing schooners crossing the bar at Rustico. A small bathing-house stands just above the surf on the right.\"><image width=\"1884\" height=\"2700\" href=\"../../assets/stories/boston-Rustico-1878-page-200.jpg\"/></svg></button>",
  "dna-boston-picture-7": "<button class=\"zoom\" type=\"button\" data-key=\"1407-front\" aria-label=\"Open postcard 1407. An angler standing in a bend of a stream, with the evening colours reflected in the water.\" title=\"Open postcard 1407\"><img loading=\"lazy\" width=\"1648\" height=\"1053\" src=\"../../images/cards/1407-front-1.avif\" alt=\"An angler standing in a bend of a stream, with the evening colours reflected in the water.\"></button>",
  "dna-boston-picture-8": "<button class=\"zoom\" type=\"button\" data-key=\"4139-front\" aria-label=\"Open postcard 4139. A broad stretch of still water with farm buildings on the far bank at Huntley.\" title=\"Open postcard 4139\"><img loading=\"lazy\" width=\"1656\" height=\"1071\" src=\"../../images/cards/4139-front-1.avif\" alt=\"A broad stretch of still water with farm buildings on the far bank at Huntley.\"></button>",
  "dna-boston-picture-9": "<button class=\"zoom\" type=\"button\" data-key=\"3975-front\" aria-label=\"Open postcard 3975. A solitary angler silhouetted against the light on the Fortune River.\" title=\"Open postcard 3975\"><img loading=\"lazy\" width=\"1651\" height=\"1051\" src=\"../../images/cards/3975-front-1.avif\" alt=\"A solitary angler silhouetted against the light on the Fortune River.\"></button>",
  "dna-boston-picture-10": "<button class=\"zoom\" type=\"button\" data-key=\"3564-front\" aria-label=\"Open postcard 3564. A man fishing from a boat beside a wooded bank. The caption reads Where Sea Trout Await the Angler, P.E.I.\" title=\"Open postcard 3564\"><img loading=\"lazy\" width=\"1063\" height=\"1655\" src=\"../../images/cards/3564-front-1.avif\" alt=\"A man fishing from a boat beside a wooded bank. The caption reads Where Sea Trout Await the Angler, P.E.I.\"></button>",
  "dna-boston-picture-11": "<button class=\"zoom\" type=\"button\" data-key=\"3564-back\" aria-label=\"Open postcard 3564. Art and Jean’s message to Carl in Cobalt, Ontario. Only sea fishing here.\" title=\"Open postcard 3564\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 826 1071 826\" width=\"1071\" height=\"826\" role=\"img\" aria-label=\"Art and Jean’s message to Carl in Cobalt, Ontario. Only sea fishing here.\"><image width=\"1652\" height=\"1071\" transform=\"translate(0 1652) rotate(-90)\" href=\"../../images/cards/3564-back-1.avif\"/></svg></button>",
  "dna-boston-picture-12": "<button class=\"zoom\" type=\"button\" data-key=\"1152-front\" aria-label=\"Open postcard 1152. A solitary angler on the wooded bank of the Dunk River near Summerside.\" title=\"Open postcard 1152\"><img loading=\"lazy\" width=\"1638\" height=\"1058\" src=\"../../images/cards/1152-front-1.avif\" alt=\"A solitary angler on the wooded bank of the Dunk River near Summerside.\"></button>",
  "dna-boston-picture-13": "<button class=\"zoom\" type=\"button\" data-key=\"1152-back\" aria-label=\"Open postcard 1152. The pencilled message from Kensington about fishing on the Dunk and the hour of arrival in Boston.\" title=\"Open postcard 1152\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1060 730\" width=\"1060\" height=\"730\" role=\"img\" aria-label=\"The pencilled message from Kensington about fishing on the Dunk and the hour of arrival in Boston.\"><image width=\"1634\" height=\"1060\" transform=\"translate(1060 0) rotate(90)\" href=\"../../images/cards/1152-back-1.avif\"/></svg></button>",
  "dna-boston-picture-14": "<button class=\"zoom\" type=\"button\" data-key=\"0632-front\" aria-label=\"Open postcard 0632. The passenger steamer Empress on the Point-du-Chêne and Summerside route, with passengers along the rail.\" title=\"Open postcard 0632\"><img loading=\"lazy\" width=\"1643\" height=\"1042\" src=\"../../images/cards/0632-front-1.avif\" alt=\"The passenger steamer Empress on the Point-du-Chêne and Summerside route, with passengers along the rail.\"></button>",
  "dna-boston-picture-15": "<button class=\"zoom\" type=\"button\" data-key=\"dixon\" aria-label=\"Enlarge Dixon’s Mill. Dixon’s Mill and the water below it, as pictured in Crandall’s book.\" title=\"Enlarge Dixon’s Mill\"><img loading=\"lazy\" width=\"1532\" height=\"1145\" src=\"../../assets/stories/boston-dixon.jpg\" alt=\"Dixon’s Mill and the water below it, as pictured in Crandall’s book.\"></button>",
  "dna-boston-picture-16": "<button class=\"zoom\" type=\"button\" data-key=\"cutter\" aria-label=\"Open full page. Children by second wife. Susan, born January 1, 1894. Lathan A., born October 10, 1903.\" title=\"Open full page\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"235 937 1009 159\" width=\"1009\" height=\"159\" role=\"img\" aria-label=\"Children by second wife. Susan, born January 1, 1894. Lathan A., born October 10, 1903.\"><image width=\"2284\" height=\"3300\" href=\"../../assets/stories/boston-Cutter-1912-p282.png\"/></svg></button>",
  "dna-boston-picture-17": "<button class=\"zoom\" type=\"button\" data-key=\"4024-front\" aria-label=\"Open postcard 4024. The two trout on postcard 4024, with the bag beneath them and rod across the top.\" title=\"Open postcard 4024\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"59 54 927 691\" width=\"927\" height=\"691\" role=\"img\" aria-label=\"The two trout on postcard 4024, with the bag beneath them and rod across the top.\"><image width=\"1667\" height=\"1045\" href=\"../../images/cards/4024-front-1.avif\"/></svg></button>"
};
for(const [id,markup] of Object.entries(pictures)){
 const fallback=document.getElementById(id);
 if(fallback)fallback.outerHTML=markup;
}
document.body.insertAdjacentHTML('beforeend',"\n<template id=\"other-sides\"><img data-key=\"0632-back\" width=\"1650\" height=\"1041\" alt=\"0632, back\" src=\"../../images/cards/0632-back-1.avif\">\n<img data-key=\"1407-back\" width=\"1647\" height=\"1052\" alt=\"1407, back\" src=\"../../images/cards/1407-back-1.avif\">\n<img data-key=\"3585-back\" width=\"1655\" height=\"1058\" alt=\"3585, back\" src=\"../../images/cards/3585-back-1.avif\">\n<img data-key=\"3975-back\" width=\"1653\" height=\"1049\" alt=\"3975, back\" src=\"../../images/cards/3975-back-1.avif\">\n<img data-key=\"4139-back\" width=\"1660\" height=\"1070\" alt=\"4139, back\" src=\"../../images/cards/4139-back-1.avif\"></template>\n<dialog id=\"boston-zoom\" aria-label=\"Enlargement\">\n  <form method=\"dialog\">\n    <span id=\"label\" aria-live=\"polite\"></span>\n    <button type=\"button\" id=\"flip\">Turn over</button>\n    <button type=\"button\" id=\"size\">Zoom in</button>\n    <button value=\"close\" autofocus>Close</button>\n  </form>\n  <div id=\"viewer\" tabindex=\"0\"></div>\n</dialog>\n");

'use strict';
const dialog=document.querySelector('#boston-zoom'), viewer=document.getElementById('viewer');
const size=document.getElementById('size'), flip=document.getElementById('flip'), label=document.getElementById('label');
const pages=new Map();
let current;
function remember(key,src){
  const url=src.getAttribute('src')||src.getAttribute('href');
  const alt=src.getAttribute('alt')||src.parentElement.getAttribute('aria-label');
  if(!pages.has(key))pages.set(key,{url,alt,w:+src.getAttribute('width'),h:+src.getAttribute('height')});
}
function fit(large){
  const page=pages.get(current);
  const height=innerHeight*(innerHeight<=480 ? .73 : .81);
  const width=Math.min(innerWidth*.96,height*page.w/page.h);
  viewer.firstElementChild.style.width=Math.round(large?Math.max(width*1.6,page.w):width)+'px';
  viewer.classList.toggle('large',large);
  size.textContent=large?'Fit':'Zoom in';
}
function display(key){
  current=key;
  const page=pages.get(key), image=new Image(page.w,page.h);
  image.alt=page.alt;
  image.src=page.url;
  viewer.replaceChildren(image);
  const card=key.match(/^(\d{4})-(front|back)$/);
  label.textContent=card?card[1]+' · '+card[2]:({rustico:'Rustico · 1878',dixon:'Dixon’s Mill',cutter:'Cutter · p. 282'})[key];
  flip.hidden=!card;
  fit(false);
  if(!dialog.open) dialog.showModal();
  viewer.scrollTo(0,0);
}
for(const btn of story.querySelectorAll('.zoom')){
  remember(btn.dataset.key,btn.querySelector('img,image'));
  btn.addEventListener('click',()=>display(btn.dataset.key));
}
for(const image of document.getElementById('other-sides').content.querySelectorAll('img')) remember(image.dataset.key,image);
function turn(){
  if(flip.hidden)return;
  display(current.slice(0,5)+(current.endsWith('back')?'front':'back'));
}
flip.addEventListener('click',turn);
dialog.addEventListener('keydown',e=>{
  if(!viewer.classList.contains('large')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn()}
});
function zoom(e){
  const old=viewer.firstElementChild.getBoundingClientRect();
  const center=e.currentTarget===size;
  const x=center ? .5 : (e.clientX-old.left)/old.width;
  const y=center ? .5 : (e.clientY-old.top)/old.height;
  fit(!viewer.classList.contains('large'));
  viewer.scrollTo(x*viewer.scrollWidth-viewer.clientWidth/2,y*viewer.scrollHeight-viewer.clientHeight/2);
}
size.addEventListener('click',zoom);
viewer.addEventListener('click',zoom);
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>viewer.replaceChildren());
window.addEventListener('resize',()=>{if(dialog.open)fit(false)});

})();
