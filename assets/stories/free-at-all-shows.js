(()=>{
'use strict';
const root=document.getElementById('dna-imperial');
if(!root || typeof HTMLDialogElement==='undefined')return;
root.insertAdjacentHTML('beforeend',"<dialog aria-label=\"Both sides of postcard 4834\"><nav><b id=\"num\"></b><button id=\"flip\">Turn over</button><button id=\"zoom\">Enlarge</button><button id=\"close\" autofocus>Close</button></nav><div id=\"frame\"><img alt=\"\"></div></dialog>");
const photos={"front": "../../images/cards/4834-front-1.avif", "back": "../../images/cards/4834-back-1.avif"};
const $=q=>root.querySelector(q),popup=$('dialog'),frame=$('#frame'),large=$('#frame img');
let side;
function show(which,x,y){
 side=which;large.alt='No. 4834, '+side;large.style.aspectRatio=side==='back'?'1667 / 1121':'1671 / 1121';large.src=photos[side];
 $('#num').textContent='4834 · '+(side==='front'?'Front':'Back');
 if(!popup.open)popup.showModal();
 frame.className='';frame.scrollTo(0,0);$('#zoom').textContent='Enlarge';
 if(x!=null)size(x,y);
}
function size(x=.5,y=.5){
 let big=frame.classList.toggle('big');$('#zoom').textContent=big?'Fit':'Enlarge';
 frame.scrollTo(big?x*large.clientWidth-frame.clientWidth/2:0,big?y*large.clientHeight-frame.clientHeight/2:0)
}
for(const b of root.querySelectorAll('a[id^="dna-imperial-picture"]')){
 const im=b.querySelector('img');b.dataset.card=b.href.endsWith('#back')?'back':'front';b.setAttribute('aria-label','Enlarge '+im.alt);
 b.setAttribute('aria-haspopup','dialog');
 b.onclick=e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;e.preventDefault();
 if(!getComputedStyle(b).getPropertyValue('--wide'))return show(b.dataset.card);
 const c=b.getBoundingClientRect(),d=im.getBoundingClientRect();
 show(b.dataset.card,(c.x+c.width/2-d.x)/d.width,(c.y+c.height/2-d.y)/d.height);
 };
}
$('#flip').onclick=()=>show(side==='front'?'back':'front');
$('#zoom').onclick=()=>size();large.onclick=()=>size();$('#close').onclick=()=>popup.close();
popup.onkeydown=e=>{if(e.key.startsWith('Arrow')&&!frame.className){e.preventDefault();$('#flip').click()}};

})();
