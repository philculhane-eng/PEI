
(()=>{
if(document.body.dataset.view!=='story')return;
document.body.insertAdjacentHTML('beforeend',"<dialog id=\"reader\" aria-labelledby=\"label\"><div id=\"tools\"><strong id=\"label\"></strong><span><button id=\"minus\" aria-label=\"Zoom out\">\u2212</button><button id=\"plus\" aria-label=\"Zoom in\">+</button><button id=\"reset\">Fit</button><button id=\"exit\">Close</button></span></div>\n<div id=\"viewport\" tabindex=\"0\"><img id=\"full\" alt=\"\"></div></dialog>");
for(const [id,label] of Object.entries({"dna-blue-print-3993-front": "3993 · Front", "dna-blue-print-3820-front": "3820 · Front", "dna-blue-print-3993-front-detail": "3993 · Front", "dna-blue-print-3993-back": "3993 · Reverse", "dna-blue-print-3820-back": "3820 · Reverse", "dna-blue-print-3997-front": "3997 · Front", "dna-blue-print-3997-back": "3997 · Reverse", "dna-blue-print-3997-back-detail": "3997 · Reverse", "dna-blue-print-3997-back-detail-extra": "3997 · Reverse", "dna-blue-print-3993-back-detail": "3993 · Reverse", "dna-blue-print-3995-front": "3995 · Front", "dna-blue-print-3996-front": "3996 · Front", "dna-blue-print-3998-front": "3998 · Front", "dna-blue-print-4000-front": "4000 · Front", "dna-blue-print-3995-back": "3995 · Reverse", "dna-blue-print-3996-back": "3996 · Reverse", "dna-blue-print-3998-back": "3998 · Reverse", "dna-blue-print-4000-back": "4000 · Reverse", "dna-blue-print-3003-front": "3003 · Front", "dna-blue-print-1154-front": "1154 · Front", "dna-blue-print-4000-front-detail": "4000 · Front", "dna-blue-print-3991-front": "3991 · Front", "dna-blue-print-3991-back": "3991 · Reverse", "dna-blue-print-3994-front": "3994 · Front", "dna-blue-print-3994-back": "3994 · Reverse", "dna-blue-print-3994-front-detail": "3994 · Front", "dna-blue-print-margate-front": "Margate · Front", "dna-blue-print-margate-front-detail": "Margate · Front", "dna-blue-print-margate-back": "Margate · Reverse", "dna-blue-print-margate-back-detail": "Margate · Reverse", "dna-blue-print-3994-back-detail": "3994 · Reverse", "dna-blue-print-3993-back-detail-extra": "3993 · Reverse", "dna-blue-print-3991-back-detail": "3991 · Reverse", "dna-blue-print-4238-front": "4238 · Front", "dna-blue-print-4238-back": "4238 · Reverse", "dna-blue-print-2816-back": "2816 · Reverse", "dna-blue-print-3823-back": "3823 · Reverse", "dna-blue-print-3993-back-detail-extra-extra": "3993 · Reverse", "dna-blue-print-3823-back-detail": "3823 · Reverse"})){
 const f=document.getElementById(id),pic=f.querySelector('img');
 pic.id=id+'-full';
 f.querySelectorAll(':scope > a,figcaption a:last-child').forEach(a=>{
   a.dataset.srcid=pic.id;a.dataset.label=label;a.setAttribute('aria-haspopup','dialog');
 });
}

const el=id=>document.getElementById(id),dlg=el("reader"),area=el("viewport"),img=el("full");
let level=1;
function scale(n,x=.5,y=.5){
 const relX=(area.scrollLeft+x*area.clientWidth)/Math.max(1,img.width,area.clientWidth),relY=(area.scrollTop+y*area.clientHeight)/Math.max(1,img.height,area.clientHeight);
 level=Math.max(1,Math.min(n,9));
 const width=Math.min(area.clientWidth-12,(area.clientHeight-14)*img.naturalWidth/img.naturalHeight,img.naturalWidth);
 img.style.width=Math.floor(width*level)+"px";
 area.scrollLeft=relX*img.width-x*area.clientWidth;area.scrollTop=relY*img.height-y*area.clientHeight;
 el("minus").disabled=level<=1;el("plus").disabled=level>=9;img.style.cursor=level>=5?"zoom-out":"zoom-in"
}
document.querySelectorAll("[data-srcid]").forEach(b=>b.addEventListener("click",async e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return; e.preventDefault();
 const src=el(b.dataset.srcid);img.src=src.src;img.alt=src.alt;el("label").textContent=b.dataset.label;
 dlg.showModal();await img.decode();scale(1);el("exit").focus()
}));
el("minus").onclick=()=>scale(level/1.5);el("plus").onclick=()=>scale(level*1.5);el("reset").onclick=()=>scale(1);
el("exit").onclick=()=>dlg.close();img.onclick=e=>{const r=img.getBoundingClientRect();let u=(e.clientX-r.x)/r.width,v=(e.clientY-r.y)/r.height;scale(level>=5?1:level*2.4);area.scrollLeft=u*img.width-area.clientWidth/2;area.scrollTop=v*img.height-area.clientHeight/2};
window.addEventListener("resize",()=>{if(dlg.open)scale(1)});
})();
