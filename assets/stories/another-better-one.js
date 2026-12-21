(() => {
'use strict';
const get=id=>document.getElementById(id);
const root=get('dna-br-top');
if(!root || !window.HTMLDialogElement)return;
const switcher=get('dna-br-node-35');
switcher.setAttribute('role','group');
switcher.setAttribute('aria-label','Choose a pond view');
switcher.innerHTML="<button type=\"button\" data-choose=\"0455\" aria-pressed=\"true\">0455 \u00b7 Pugh</button><button type=\"button\" data-choose=\"3096\" aria-pressed=\"false\">3096 \u00b7 Pugh</button><button type=\"button\" data-choose=\"1189\" aria-pressed=\"false\">1189 \u00b7 Tuck</button><button type=\"button\" data-choose=\"1721\" aria-pressed=\"false\">1721 \u00b7 Tuck</button>";
const choices=[...switcher.querySelectorAll('button')];
function select(active){
 for (const option of choices) {
   const id='dna-br-ed'+option.dataset.choose;
   option.setAttribute('aria-controls',id);
   option.setAttribute('aria-pressed',String(option===active));
   get(id).hidden=active!==option;
 }
}
for(const b of choices)b.addEventListener('click',()=>select(b));
select(choices[0]);
document.body.insertAdjacentHTML('beforeend',"<dialog id=\"brighton-reader\" aria-labelledby=\"brighton-caption\"><div class=\"tools\"><div id=\"brighton-caption\"></div><div><button id=\"brighton-whole\">Full scan</button><button id=\"brighton-zoom\">Zoom in</button><button id=\"brighton-close\" aria-label=\"Close enlarged picture\">Close</button></div></div><div id=\"brighton-stage\" tabindex=\"0\"></div></dialog>");
const d=get('brighton-reader'), stage=get('brighton-stage'), caption=get('brighton-caption'),
 whole=get('brighton-whole'), zoom=get('brighton-zoom'), close=get('brighton-close');
let large=false, full=false, active, scan;
function fit(){
 if(!scan||!scan.naturalWidth||!d.open)return;
 const w=scan.naturalWidth,h=scan.naturalHeight;
 const ratio=Math.min((stage.clientWidth-12)/w,(stage.clientHeight-12)/h);
 const factor=large?Math.max(1,ratio*1.75):ratio;
 scan.style.width=Math.floor(w*factor)+'px';scan.style.height=Math.floor(h*factor)+'px';
 stage.scrollTo(0,0);
 stage.style.cursor=large?'zoom-out':'zoom-in';
 zoom.textContent=large?'Fit':'Zoom in';
}
function show(){
 large=false;
 const img=scan=new Image();
 img.alt=active.alt;
 whole.textContent=full?'Detail':'Full scan';
 whole.hidden=active.whole;
 zoom.textContent='Zoom in';
 img.onload=fit;
 img.onerror=()=>{if(scan===img)stage.textContent='The image could not be loaded.'};
 stage.replaceChildren(img);
 img.src=full?active.src:active.preview;
 if(img.complete)fit();
}
for(const [id,info] of Object.entries({
 "dna-br-picture-1": {
  "key": "3092",
  "src": "../../images/cards/3092-front-1.avif",
  "w": 1672,
  "h": 1056,
  "whole": true
 },
 "dna-br-picture-2": {
  "key": "3092b",
  "src": "../../images/cards/3092-back-1.avif",
  "w": 1679,
  "h": 1056,
  "whole": true
 },
 "dna-br-picture-3": {
  "key": "3092b",
  "src": "../../images/cards/3092-back-1.avif",
  "w": 269,
  "h": 271,
  "whole": false
 },
 "dna-br-picture-4": {
  "key": "3092b",
  "src": "../../images/cards/3092-back-1.avif",
  "w": 313,
  "h": 324,
  "whole": false
 },
 "dna-br-picture-5": {
  "key": "0455",
  "src": "../../images/cards/0455-front-1.avif",
  "w": 1645,
  "h": 1055,
  "whole": true
 },
 "dna-br-picture-6": {
  "key": "0455b",
  "src": "../../images/cards/0455-back-1.avif",
  "w": 739,
  "h": 336,
  "whole": false
 },
 "dna-br-picture-7": {
  "key": "3092",
  "src": "../../images/cards/3092-front-1.avif",
  "w": 1140,
  "h": 925,
  "whole": false
 },
 "dna-br-picture-8": {
  "key": "3096",
  "src": "../../images/cards/3096-front-1.avif",
  "w": 791,
  "h": 642,
  "whole": false
 },
 "dna-br-picture-9": {
  "key": "1139",
  "src": "../../images/cards/1139-front-1.avif",
  "w": 1364,
  "h": 480,
  "whole": false
 },
 "dna-br-picture-10": {
  "key": "0454",
  "src": "../../images/cards/0454-front-1.avif",
  "w": 1086,
  "h": 612,
  "whole": false
 },
 "dna-br-picture-11": {
  "key": "0455",
  "src": "../../images/cards/0455-front-1.avif",
  "w": 1086,
  "h": 612,
  "whole": false
 },
 "dna-br-picture-12": {
  "key": "0455",
  "src": "../../images/cards/0455-front-1.avif",
  "w": 1645,
  "h": 1055,
  "whole": true
 },
 "dna-br-picture-13": {
  "key": "3096",
  "src": "../../images/cards/3096-front-1.avif",
  "w": 1645,
  "h": 1054,
  "whole": true
 },
 "dna-br-picture-14": {
  "key": "1189",
  "src": "../../images/cards/1189-front-1.avif",
  "w": 1648,
  "h": 1054,
  "whole": true
 },
 "dna-br-picture-15": {
  "key": "1721",
  "src": "../../images/cards/1721-front-1.avif",
  "w": 1635,
  "h": 1040,
  "whole": true
 },
 "dna-br-picture-16": {
  "key": "c",
  "src": "../../assets/stories/brighton-1911-cox.jpg",
  "w": 1252,
  "h": 279,
  "whole": false
 },
 "dna-br-picture-17": {
  "key": "d",
  "src": "../../assets/stories/brighton-1911-mckinnon.jpg",
  "w": 1274,
  "h": 205,
  "whole": false
 },
 "dna-br-picture-18": {
  "key": "a",
  "src": "../../assets/stories/brighton-1901-household.jpg",
  "w": 1382,
  "h": 380,
  "whole": false
 },
 "dna-br-picture-19": {
  "key": "b",
  "src": "../../assets/stories/brighton-1901-buildings.jpg",
  "w": 631,
  "h": 488,
  "whole": false
 },
 "dna-br-picture-20": {
  "key": "acgrad",
  "src": "../../assets/stories/brighton-graduation.jpg",
  "w": 1273,
  "h": 141,
  "whole": false
 },
 "dna-br-picture-21": {
  "key": "ac14",
  "src": "../../assets/stories/brighton-class-1914.jpg",
  "w": 3404,
  "h": 2453,
  "whole": false
 },
 "dna-br-picture-22": {
  "key": "ac14",
  "src": "../../assets/stories/brighton-class-1914.jpg",
  "w": 333,
  "h": 514,
  "whole": false
 },
 "dna-br-picture-23": {
  "key": "ac14",
  "src": "../../assets/stories/brighton-class-1914.jpg",
  "w": 343,
  "h": 517,
  "whole": false
 },
 "dna-br-picture-24": {
  "key": "p598",
  "src": "../../assets/stories/brighton-prophecy-598.jpg",
  "w": 1780,
  "h": 2861,
  "whole": true
 },
 "dna-br-picture-25": {
  "key": "p599",
  "src": "../../assets/stories/brighton-prophecy-599.jpg",
  "w": 1780,
  "h": 2968,
  "whole": true
 },
 "dna-br-picture-26": {
  "key": "p600",
  "src": "../../assets/stories/brighton-prophecy-600.jpg",
  "w": 1780,
  "h": 2873,
  "whole": true
 },
 "dna-br-picture-27": {
  "key": "p600",
  "src": "../../assets/stories/brighton-prophecy-600.jpg",
  "w": 1175,
  "h": 95,
  "whole": false
 },
 "dna-br-picture-28": {
  "key": "apr16",
  "src": "../../assets/stories/brighton-nursing.jpg",
  "w": 494,
  "h": 110,
  "whole": false
 },
 "dna-br-picture-29": {
  "key": "e",
  "src": "../../assets/stories/brighton-1921-mckinnon.jpg",
  "w": 1162,
  "h": 187,
  "whole": false
 },
 "dna-br-picture-30": {
  "key": "f",
  "src": "../../assets/stories/brighton-1921-cox.jpg",
  "w": 1162,
  "h": 172,
  "whole": false
 },
 "dna-br-picture-31": {
  "key": "is26",
  "src": "../../assets/stories/brighton-port-hope.jpg",
  "w": 381,
  "h": 223,
  "whole": false
 },
 "dna-br-picture-32": {
  "key": "ar53",
  "src": "../../assets/stories/brighton-acadia-record.jpg",
  "w": 749,
  "h": 388,
  "whole": false
 },
 "dna-br-picture-33": {
  "key": "is50",
  "src": "../../assets/stories/brighton-brighton-fire.jpg",
  "w": 407,
  "h": 301,
  "whole": false
 },
 "dna-br-picture-34": {
  "key": "bl56",
  "src": "../../assets/stories/brighton-acadia-bulletin.jpg",
  "w": 667,
  "h": 165,
  "whole": false
 },
 "dna-br-picture-35": {
  "key": "3092b",
  "src": "../../images/cards/3092-back-1.avif",
  "w": 833,
  "h": 492,
  "whole": false
 },
 "dna-br-picture-36": {
  "key": "g",
  "src": "../../assets/stories/brighton-manchester.jpg",
  "w": 1264,
  "h": 165,
  "whole": false
 },
 "dna-br-picture-37": {
  "key": "h",
  "src": "../../assets/stories/brighton-eledone.jpg",
  "w": 1380,
  "h": 2312,
  "whole": true
 },
 "dna-br-picture-38": {
  "key": "i",
  "src": "../../assets/stories/brighton-oysters.jpg",
  "w": 1193,
  "h": 185,
  "whole": false
 },
 "dna-br-picture-39": {
  "key": "3092b",
  "src": "../../images/cards/3092-back-1.avif",
  "w": 874,
  "h": 573,
  "whole": false
 },
 "dna-br-picture-40": {
  "key": "0454b",
  "src": "../../images/cards/0454-back-1.avif",
  "w": 895,
  "h": 602,
  "whole": false
 },
 "dna-br-picture-41": {
  "key": "0826b",
  "src": "../../images/cards/0826-back-1.avif",
  "w": 881,
  "h": 589,
  "whole": false
 },
 "dna-br-picture-42": {
  "key": "3096",
  "src": "../../images/cards/3096-front-1.avif",
  "w": 1645,
  "h": 1054,
  "whole": true
 },
 "dna-br-picture-43": {
  "key": "3096b",
  "src": "../../images/cards/3096-back-1.avif",
  "w": 606,
  "h": 440,
  "whole": false
 },
 "dna-br-picture-44": {
  "key": "aug11",
  "src": "../../assets/stories/brighton-prince-st.jpg",
  "w": 430,
  "h": 78,
  "whole": false
 },
 "dna-br-picture-45": {
  "key": "jan12",
  "src": "../../assets/stories/brighton-wolfville.jpg",
  "w": 478,
  "h": 190,
  "whole": false
 },
 "dna-br-picture-46": {
  "key": "is49",
  "src": "../../assets/stories/brighton-wedding.jpg",
  "w": 422,
  "h": 620,
  "whole": false
 }
})){
 const wrap=get(id), preview=wrap.querySelector('img');
 const button=document.createElement('button');
 button.type='button';button.className='mag';button.dataset.key=info.key;
 button.setAttribute('aria-label','Enlarge · '+preview.alt);
 button.setAttribute('aria-haspopup','dialog');
 button.addEventListener('click',()=>{
  active={...info,preview:preview.src,alt:preview.alt};full=false;
  caption.textContent=active.alt;
  d.showModal();show();close.focus({preventScroll:true});
 });
 button.append(preview);wrap.replaceChildren(button);
}
whole.onclick=()=>{full=!full;show()};
zoom.onclick=stage.onclick=()=>{large=!large;fit()};
close.onclick=()=>d.close();
d.onclick=e=>{if(e.target===d)d.close()};
d.onclose=()=>{if(!d.open){stage.replaceChildren();scan=null}};
window.addEventListener('resize',fit);
})();
