(()=>{

'use strict';
const root=document.querySelector('#dna-x-story');
if(!root)return;
const all={"4318":{"views":{"front":{"src":"../../images/cards/4318-front-1.avif","w":1527,"h":1800,"alt":"Harbour View Overnight Cabins"},"back":{"src":"../../images/cards/4318-back-1.avif","w":1526,"h":1800,"alt":"Back of No. 4318, Harbour View, Summerside"},"detail":{"side":"front","x":0.38637851997380485,"y":0.6222222222222222,"w":0.3831041257367387,"h":0.18571428571428572,"rot":0,"alt":"A dark X just left of a chimney in the row of cabins."}},"first":"detail","title":"Harbour View, Summerside"},"2383":{"views":{"front":{"src":"../../images/cards/2383-front-1.avif","w":1512,"h":1800,"alt":"Harbour View Overnight Cabins / Tourists Cottages Summerside, Prince Edward Island, Canada."},"back":{"src":"../../images/cards/2383-back-1.avif","w":1515,"h":1800,"alt":"Back of No. 2383, Harbour View, Summerside"},"detail":{"side":"front","x":0.38756613756613756,"y":0.6211111111111111,"w":0.3869047619047619,"h":0.18571428571428572,"rot":0,"alt":"The same row of cabins without the X."}},"first":"detail","title":"Harbour View, Summerside"},"3450":{"views":{"front":{"src":"../../images/cards/3450-front-1.avif","w":1663,"h":1076,"alt":"Cabins, Murray River, P.E. Island"},"back":{"src":"../../images/cards/3450-back-1.avif","w":1662,"h":1071,"alt":"Back of No. 3450, Murray River"},"detail":{"side":"front","x":0.8478653036680698,"y":0.37174721189591076,"w":0.28863499699338546,"h":0.2549123738714817,"rot":0,"alt":"A blue X on a cabin roof and an arrow in the right margin."}},"first":"front","title":"Murray River"},"0686":{"views":{"front":{"src":"../../images/cards/0686-front-1.avif","w":1656,"h":1076,"alt":"Shaw’s Hotel, Brackley Beach, P.E. Island"},"back":{"src":"../../images/cards/0686-back-1.avif","w":1657,"h":1071,"alt":"Back of No. 0686, Shaw’s Hotel, Brackley Beach"},"detail":{"side":"front","x":0.678743961352657,"y":0.4944237918215613,"w":0.2572463768115942,"h":0.22623473181093998,"rot":0,"alt":"A heavy X above the roof."}},"first":"detail","title":"Shaw’s Hotel, Brackley Beach"},"0486":{"views":{"front":{"src":"../../images/cards/0486-front-1.avif","w":1726,"h":1079,"alt":"Kiloran Lodge, Stanhope, P.E.I."},"back":{"src":"../../images/cards/0486-back-1.avif","w":1720,"h":1078,"alt":"Back of No. 0486, Kiloran Lodge, Stanhope"},"detail":{"side":"front","x":0.8742757821552724,"y":0.6524559777571826,"w":0.246234067207416,"h":0.2250761286905865,"rot":0,"alt":"Blue X below a cottage window."}},"first":"detail","title":"Kiloran Lodge, Stanhope"},"0961":{"views":{"front":{"src":"../../images/cards/0961-front-1.avif","w":1652,"h":1053,"alt":"Stanhope Beach Inn"},"back":{"src":"../../images/cards/0961-back-1.avif","w":1646,"h":1054,"alt":"Back of No. 0961, Stanhope Beach Inn"},"detail":{"side":"front","x":0.3347457627118644,"y":0.5631528964862298,"w":0.1483050847457627,"h":0.13295346628679963,"rot":0,"alt":"The irregular patch of blue on the small white building at left."}},"first":"detail","title":"Stanhope Beach Inn"},"4116":{"views":{"front":{"src":"../../images/cards/4116-front-1.avif","w":1640,"h":1042,"alt":"Post Office, Summerside, P.E.I."},"back":{"src":"../../images/cards/4116-back-1.avif","w":1633,"h":1041,"alt":"Back of No. 4116, The post office, Summerside"},"detail":{"side":"front","x":0.20121951219512196,"y":0.3752399232245681,"w":0.21951219512195122,"h":0.19742253907321083,"rot":0,"alt":"Black X below the upper windows in the left gable."}},"first":"front","title":"The post office, Summerside"},"2341":{"views":{"front":{"src":"../../images/cards/2341-front-1.avif","w":1656,"h":1065,"alt":"Some of Murray Harbor’s Fishing Fleet."},"back":{"src":"../../images/cards/2341-back-1.avif","w":1656,"h":1065,"alt":"Back of No. 2341, Murray Harbour"},"detail":{"side":"front","x":0.6135265700483091,"y":0.4610328638497653,"w":0.5585748792270532,"h":0.49631120053655264,"rot":0,"alt":"Two crosses above separate roofs behind the fishing fleet."}},"first":"detail","title":"Murray Harbour"},"3936":{"views":{"front":{"src":"../../images/cards/3936-front-1.avif","w":1611,"h":1038,"alt":"View of Murray Harbor, P.E.I."},"back":{"src":"../../images/cards/3936-back-1.avif","w":1616,"h":1039,"alt":"Back of No. 3936, Murray Harbour"},"detail":{"side":"front","x":0.4208566108007449,"y":0.4489402697495183,"w":0.28429546865301053,"h":0.2521332232314891,"rot":0,"alt":"Blue crossed strokes and another mark above the houses."}},"first":"front","title":"Murray Harbour"},"4028":{"views":{"front":{"src":"../../images/cards/4028-front-1.avif","w":1054,"h":1671,"alt":"First Scene on Arrival by Boat, Charlottetown, P.E.I."},"back":{"src":"../../images/cards/4028-back-1.avif","w":1673,"h":1053,"alt":"Back of No. 4028, Charlottetown"},"detail":{"side":"front","x":0.4478178368121442,"y":0.604428485936565,"w":0.3045540796963947,"h":0.10977173634265196,"rot":0,"alt":"The small ink X near the distant end of the street."}},"first":"detail","title":"Charlottetown"},"4029":{"views":{"front":{"src":"../../images/cards/4029-front-1.avif","w":1800,"h":1079,"alt":"Scene on the Beach at Cavendish, Prince Edward Island"},"back":{"src":"../../images/cards/4029-back-1.avif","w":1800,"h":1078,"alt":"Back of No. 4029, Scene on the Beach at Cavendish"},"detail":{"side":"front","x":0.4683333333333333,"y":0.4810009267840593,"w":0.6777777777777778,"h":0.4183503243744207,"rot":0,"alt":"Three parasols at Cavendish on the copy sent to Mrs. Johnson."}},"first":"detail","title":"Scene on the Beach at Cavendish"},"0913":{"views":{"front":{"src":"../../images/cards/0913-front-1.avif","w":1696,"h":1046,"alt":"Scene at North Shore, Prince Edward Island"},"back":{"src":"../../images/cards/0913-back-1.avif","w":1702,"h":1050,"alt":"Back of No. 0913, North Shore"},"detail":{"side":"front","x":0.4634433962264151,"y":0.5,"w":0.6662735849056604,"h":0.39971319311663484,"rot":0,"alt":"The beach photograph, now with an X below the second pair from the left."}},"first":"detail","title":"North Shore"},"0805":{"views":{"front":{"src":"../../images/cards/0805-front-1.avif","w":1664,"h":1057,"alt":"Pioneer Family, 5 Generations Tignish P.E.I."},"back":{"src":"../../images/cards/0805-back-1.avif","w":1656,"h":1063,"alt":"Back of No. 0805, Five generations, Tignish"},"detail":{"side":"front","x":0.4753605769230769,"y":0.6244087038789026,"w":0.6430288461538461,"h":0.5784565481821868,"rot":0,"alt":"Two pencilled Xs below the feet of the seated man and woman."}},"first":"front","title":"Five generations, Tignish"},"4152":{"views":{"front":{"src":"../../images/cards/4152-front-1.avif","w":1647,"h":1045,"alt":"Cox Hotel Motor Boat “Louise C”."},"back":{"src":"../../images/cards/4152-back-1.avif","w":1650,"h":1048,"alt":"Back of No. 4152, The Louise C, Souris"},"detail":{"side":"front","x":0.2550091074681239,"y":0.36650717703349284,"w":0.3709775349119611,"h":0.33410799726589197,"rot":0,"alt":"A tilted cross in the water to the left of the motorboat."}},"first":"detail","title":"The Louise C, Souris"}};
for (const [id,attrs] of Object.entries({"dna-x-wrap-0":{"class":"opening"},"dna-x-wrap-1":{"class":"grid twins"},"dna-x-cabins":{"id":"cabins","class":"chapter"},"dna-x-wrap-3":{"class":"grid"},"dna-x-windows":{"id":"windows","class":"chapter"},"dna-x-wrap-5":{"class":"grid ink"},"dna-x-wrap-6":{"class":"note"},"dna-x-wrap-7":{"class":"read"},"dna-x-wrap-8":{"class":"small"},"dna-x-harbour":{"id":"harbour","class":"chapter"},"dna-x-princess":{"id":"princess","class":"chapter"},"dna-x-wrap-11":{"class":"grid letter"},"dna-x-wrap-12":{"class":"note"},"dna-x-wrap-13":{"class":"grid beach"},"dna-x-nannie":{"id":"nannie","class":"chapter"},"dna-x-count":{"id":"count"}})){
 const node=root.querySelector('#'+id);
 for(const [key,val] of Object.entries(attrs))node.setAttribute(key,val);
}
for(const k of Object.keys(all)){
 const figure=root.querySelector('#dna-x-n'+k);
 figure.id='n'+k;
 figure.className='piece';
 figure.dataset.key=k;
 const paper=document.createElement('button');
 paper.type='button';
 paper.className='paper';
 paper.setAttribute('aria-label','Enlarge No. '+k);
 const link=figure.querySelector('a');
 paper.append(link.querySelector('img'));
 const tools=document.createElement('div');
 tools.className='tools';
 tools.setAttribute('role','group');
 tools.setAttribute('aria-label','Views of No. '+k);
 link.replaceWith(paper,tools);
}
["<button class=\"snippet\" data-key=\"0961\" data-side=\"back\" data-rot=\"-90\" aria-label=\"Open No. 0961, back\" style=\"aspect-ratio:736/80\"><img style=\"width:223.641304%;transform:rotate(-90deg) translate(-2.430134%,-61.859583%)\" alt=\"X is the girls sleeping rooms\"></button>","<button class=\"snippet\" data-key=\"4028\" data-side=\"front\" data-rot=\"90\" aria-label=\"Open No. 4028, front\" style=\"aspect-ratio:590/103\"><img style=\"width:178.644068%;transform:rotate(90deg) translate(-94.259962%,-67.743866%)\" alt=\"X. denotes Princess.\"></button>","<button class=\"snippet\" data-key=\"4029\" data-side=\"front\" data-rot=\"0\" aria-label=\"Open No. 4029, front\" style=\"aspect-ratio:531/128\"><img style=\"width:338.983051%;transform:rotate(0deg) translate(-16.583333%,-79.332715%)\" alt=\"Dear Princess, in the lower left margin of the beach card.\"></button>","<button class=\"snippet\" data-key=\"0805\" data-side=\"back\" data-rot=\"90\" aria-label=\"Open No. 0805, back\" style=\"aspect-ratio:782/316\"><img style=\"width:211.764706%;transform:rotate(90deg) translate(-32.789855%,-62.088429%)\" alt=\"James’s pencilled note about meeting tomorrow night, signed Your Loving Hubby and James.\"></button>","<button class=\"snippet\" data-key=\"0805\" data-side=\"front\" data-rot=\"0\" aria-label=\"Open No. 0805, front\" style=\"aspect-ratio:1573/181\"><img style=\"width:105.785124%;transform:rotate(0deg) translate(-48.347356%,-88.599811%)\" alt=\"Two pencilled crosses and the line about James and Nannie in 1960.\"></button>"].forEach((source,i)=>{root.querySelector('#dna-x-cut-'+(i+1)).outerHTML=source});
root.insertAdjacentHTML('beforeend',"<dialog id=\"viewer\" aria-labelledby=\"label\">\n<div id=\"bar\"><span id=\"label\"></span>\n<button id=\"back\">Back</button><button id=\"front\">Front</button><button id=\"turn\" aria-label=\"Rotate a quarter turn to the left\">↶ Turn</button><button id=\"zoom\">Enlarge</button><button id=\"close\">Close</button></div>\n<div id=\"port\"><div id=\"stage\"><img id=\"full\" alt=\"\"></div></div>\n</dialog>");

const $=s=>root.querySelector(s),view=$('#viewer'),port=$('#port'),stage=$('#stage'),full=$('#full');
let active,side,angle,magnify=false;
function fit(box,img,key,choice,rotation=0){
 const v=all[key].views,detail=choice==='detail'?v.detail:null;
 const scan=detail?v[detail.side]:v[choice];
 const {x,y,w,h,rot}=detail||{x:.5,y:.5,w:1,h:1,rot:rotation};
 const W=scan.w*w,H=scan.h*h;
 const pixels=Math.min(box.clientWidth/(rot%180?H:W),box.clientHeight/(rot%180?W:H));
 img.style.width=scan.w*pixels+'px';
 img.style.transform='rotate('+rot+'deg) translate('+(-x*100)+'%,'+(-y*100)+'%)';
 const ref=key+(detail?detail.side:choice);
 if(img.dataset.ref!==ref){img.src=scan.src;img.dataset.ref=ref}
 img.alt=(detail||scan).alt;
}
function show(fig,which){
 const k=fig.dataset.key;
 fig.dataset.show=which;
 const v=all[k].views;
 const ratio=which==='detail'?v.front.w*v.detail.w/(v.front.h*v.detail.h):v[which].w/v[which].h;
 const box=fig.querySelector('.paper');
 box.style.aspectRatio=String(ratio);
 box.style.maxWidth=ratio<1?'min(100%, 450px)':'100%';

 fig.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===which));
 fit(fig.querySelector('.paper'),fig.querySelector('img'),k,which);
}
function modal(reset=true){
 const scan=all[active].views[side];
 const size=magnify?Math.max(2.2,Math.min(3.6,Math.max(scan.w/port.clientWidth,scan.h/port.clientHeight))):1;
 stage.style.width=Math.floor(port.clientWidth*size)+'px';
 stage.style.height=Math.floor(port.clientHeight*size)+'px';
 stage.classList.toggle('large',magnify);
 fit(stage,full,active,side,angle);
 $('#zoom').textContent=magnify?'Fit':'Enlarge';
 $('#front').setAttribute('aria-pressed',side==='front');
 $('#back').setAttribute('aria-pressed',side==='back');
 $('#label').textContent='No. '+active+'  ·  '+all[active].title;
 if(reset){port.scrollLeft=(stage.clientWidth-port.clientWidth)/2;port.scrollTop=(stage.clientHeight-port.clientHeight)/2}
}
function openScan(fig,mode){
 active=fig.dataset.key;
 const m=mode||fig.dataset.show,det=all[active].views.detail;
 side=m==='detail'?det.side:m;
 angle=0;
 magnify=false;view.showModal();modal();$('#close').focus({preventScroll:true});
}
for(const fig of root.querySelectorAll('.piece')){
 const k=fig.dataset.key,v=all[k].views,strip=fig.querySelector('.tools');
 for(const mode of ['detail','back','front']){
  if(!v[mode])continue;
  const b=document.createElement('button');
  b.dataset.mode=mode;b.textContent=mode[0].toUpperCase()+mode.slice(1);
  b.onclick=()=>{fig.dataset.flip='no';show(fig,mode)};strip.append(b);
 }
 const big=document.createElement('button');big.className='open';big.textContent='Enlarge ↗';
 big.onclick=fig.querySelector('.paper').onclick=()=>openScan(fig);strip.append(big);
 show(fig,all[k].first);
}
for(const t of root.querySelectorAll('.snippet')){
 const {key,side:what,rot}=t.dataset;
 t.querySelector('img').src=all[key].views[what].src;
 t.onclick=()=>{openScan($('#n'+key),what);angle=+rot;modal()};
}
$('#count').addEventListener('toggle',()=>{const f=$('#n4152');if($('#count').open)show(f,f.dataset.show)});
$('#close').onclick=()=>view.close();
for(const s of ['front','back'])$('#'+s).onclick=()=>{side=s;angle=0;magnify=false;modal()};
$('#turn').onclick=()=>{angle=(angle-90)%360;modal()};
$('#zoom').onclick=()=>{magnify=!magnify;modal()};
stage.onclick=e=>{
 const b=stage.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
 $('#zoom').click();
 if(magnify){port.scrollLeft=stage.clientWidth*x-port.clientWidth/2;port.scrollTop=stage.clientHeight*y-port.clientHeight/2}
};
window.addEventListener('resize',()=>{for(const f of root.querySelectorAll('.piece'))show(f,f.dataset.show);if(view.open)modal()});

})();
