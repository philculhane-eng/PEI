(()=>{
'use strict';
const root=document.getElementById('dna-boat');
if(!root || typeof HTMLDialogElement==='undefined')return;
root.querySelector('#dna-boat-sources').insertAdjacentHTML('beforebegin',"<section class=\"album\" id=\"six\">\n<h2>Six copies on the table</h2>\n<p class=\"help\">Choose a card to see both sides. Open any enlargement to turn the card over or read it sideways.</p>\n<div class=\"lineup\"><figure data-key=\"4826\"><button class=\"picture\" data-pick=\"4826\" aria-label=\"Choose 4826\" aria-pressed=\"false\"><img data-photo=\"4826\" alt=\"The red ensign\"></button><figcaption>4826</figcaption></figure><figure data-key=\"0503\"><button class=\"picture\" data-pick=\"0503\" aria-label=\"Choose 0503\" aria-pressed=\"false\"><img data-photo=\"0503\" alt=\"Another flag\"></button><figcaption>0503</figcaption></figure><figure data-key=\"3016\"><button class=\"picture\" data-pick=\"3016\" aria-label=\"Choose 3016\" aria-pressed=\"false\"><img data-photo=\"3016\" alt=\"Love and best wishes\"></button><figcaption>3016</figcaption></figure><figure data-key=\"4822\"><button class=\"picture\" data-pick=\"4822\" aria-label=\"Choose 4822\" aria-pressed=\"false\"><img data-photo=\"4822\" alt=\"Fred to Bertha\"></button><figcaption>4822</figcaption></figure><figure data-key=\"4028\"><button class=\"picture\" data-pick=\"4028\" aria-label=\"Choose 4028\" aria-pressed=\"false\"><img data-photo=\"4028\" alt=\"The Island arms\"></button><figcaption>4028</figcaption></figure><figure data-key=\"4172\"><button class=\"picture\" data-pick=\"4172\" aria-label=\"Choose 4172\" aria-pressed=\"false\"><img data-photo=\"4172\" alt=\"Looking from Queen Square\"></button><figcaption>4172</figcaption></figure></div>\n<div class=\"album-nav\"><button id=\"prev\">← Previous</button><a id=\"album-no\" href=\"../../cards/4826/\">No. 4826</a><button id=\"next\">Next →</button></div>\n<div class=\"album-card\">\n<figure><button class=\"picture\" data-side=\"front\"><img alt=\"Front of 4826\"></button></figure>\n<div class=\"choice\"><div aria-live=\"polite\"><h3 id=\"album-title\"></h3><p id=\"album-note\"></p></div>\n<figure><button class=\"picture\" data-side=\"back\"><img alt=\"Back of 4826\"></button></figure></div>\n</div></section>");
root.insertAdjacentHTML('beforeend',"<dialog aria-label=\"Postcard viewer\">\n<div class=\"bar\"><strong id=\"tag\"></strong><button id=\"side\">Back</button><button id=\"turn\" aria-pressed=\"false\">Rotate</button><button id=\"zoom\">Enlarge</button><button id=\"close\" autofocus>Close</button></div>\n<div id=\"stage\"><img id=\"large\" alt=\"Enlargement\"></div></dialog>");
for(const a of root.querySelectorAll('a[id^="dna-boat-picture"]')){
 const src=a.querySelector('img').getAttribute('src'),match=src.match(/([0-9]{4})-(front|back)-1[.]avif/);
 if(match){a.dataset.full=match[1]+(match[2]==='back'?'b':'');a.setAttribute('aria-haspopup','dialog');}
}
const one=q=>root.querySelector(q), many=q=>[...root.querySelectorAll(q)];
const photos={"4826": "../../images/cards/4826-front-1.avif", "4826b": "../../images/cards/4826-back-1.avif", "0503": "../../images/cards/0503-front-1.avif", "0503b": "../../images/cards/0503-back-1.avif", "3016": "../../images/cards/3016-front-1.avif", "3016b": "../../images/cards/3016-back-1.avif", "4822": "../../images/cards/4822-front-1.avif", "4822b": "../../images/cards/4822-back-1.avif", "4028": "../../images/cards/4028-front-1.avif", "4028b": "../../images/cards/4028-back-1.avif", "4172": "../../images/cards/4172-front-1.avif", "4172b": "../../images/cards/4172-back-1.avif", "0190": "../../images/cards/0190-front-1.avif", "0190b": "../../images/cards/0190-back-1.avif", "4029": "../../images/cards/4029-front-1.avif", "4029b": "../../images/cards/4029-back-1.avif"}, rows={"4826": ["The red ensign", "P. D. Ayer & Co., Moncton. Blue lettering on the back. No message or postmark."], "0503": ["Another flag", "The same design. Look for the pencilled notation in the stamp box. No message or postmark."], "3016": ["Love and best wishes", "Mrs. D. M. McLeod’s note to Miss Ora H. Bennett is on the back. No postal address, stamp or postmark."], "4822": ["Fred to Bertha", "Troy, New York, October 10, 1905. Follow the edge of the flag, then turn the card clockwise to read Fred’s question."], "4028": ["The Island arms", "Charlottetown, September 20, 1904. Maritime Souvenir Cards, P. D. Ayer & Co., Moncton. Look for the X just above the waterline."], "4172": ["Looking from Queen Square", "A closer crop of the same photograph, with a different caption. The undivided back has no printer’s name."]};
const pop=one('dialog'), pane=one('#stage'), shown=one('#large');
const set=(el,k)=>{el.src=photos[k];el.dataset.photo=k};
for(const im of many('img[data-photo]'))set(im,im.dataset.photo);
let picked='4826', full='4826', turned=false;
function pick(k){
 picked=k;let data=rows[k];
 for(let f of many('.lineup figure')){
  let active=f.dataset.key===k;f.classList.toggle('chosen',active);
  f.querySelector('button').setAttribute('aria-pressed',String(active));
 }
 for(let b of many('.album-card .picture')){
  let id=k+(b.dataset.side==='back'?'b':'');
  b.dataset.full=id;set(b.querySelector('img'),id);
  b.querySelector('img').alt=b.dataset.side+' of postcard '+k;
  b.setAttribute('aria-label','Enlarge '+b.dataset.side+' of '+k)
 }
 one('#album-title').textContent=data[0];one('#album-note').textContent=data[1];one('#album-no').textContent='No. '+k;
 one('#album-no').href='../../cards/'+k+'/';
}
function step(n){const ids=many('.lineup figure').map(x=>x.dataset.key);pick(ids[(ids.indexOf(picked)+n+ids.length)%ids.length]);}
for(let b of many('[data-pick]'))b.onclick=()=>pick(b.dataset.pick);
one('#prev').onclick=()=>step(-1);one('#next').onclick=()=>step(1);
pick(picked);
function orient(){
 const w=pane.clientWidth,h=pane.clientHeight;
 pane.style.setProperty('--sw',w+'px');pane.style.setProperty('--sh',h+'px');
 pane.style.setProperty('--full',shown.naturalWidth+'px')
}
function normal(){pane.className='';one('#zoom').textContent='Enlarge';one('#turn').setAttribute('aria-pressed','false');pane.scrollTo(0,0);}
function show(k){
 full=k;normal();
 const rev=k.endsWith('b'),num=k.slice(0,4);
 const label='No. '+num+' · '+(rev?'Back':'Front');
 shown.alt=label;one('#tag').textContent=label;one('#side').textContent=rev?'Front':'Back';
 shown.onload=orient;set(shown,k);
 if(!pop.open)pop.showModal();orient();pane.scrollTo(0,0);
}
root.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-full]');
 if(!trigger || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)return;
 e.preventDefault();show(trigger.dataset.full);
});
one('#close').onclick=()=>pop.close();
one('#side').onclick=()=>show(full.endsWith('b')?full.slice(0,4):full+'b');
one('#turn').onclick=()=>{let a=!pane.classList.contains('side');normal();if(a){orient();pane.classList.add('side');one('#turn').setAttribute('aria-pressed','true')}};
function zoom(e){
 let big=pane.classList.contains('large');
 const r=shown.getBoundingClientRect();let sw=shown.naturalWidth,sh=shown.naturalHeight;
 let f=Math.min(r.width/sw,r.height/sh);
 let x=.5,y=.5;
 if(e.target===shown&&!pane.className){x=.5+(e.clientX-r.left-r.width/2)/(sw*f);y=.5+(e.clientY-r.top-r.height/2)/(sh*f)}
 normal();
 if(!big){
  orient();pane.classList.add('large');one('#zoom').textContent='Fit';
  pane.scrollLeft=shown.clientWidth*x-pane.clientWidth/2;pane.scrollTop=shown.clientHeight*y-pane.clientHeight/2;
 }
}
one('#zoom').onclick=shown.onclick=zoom;
window.addEventListener('resize',()=>{if(pop.open)orient()});
pop.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)&&!pane.className){e.preventDefault();one('#side').click()}});

})();
