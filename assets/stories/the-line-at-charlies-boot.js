
(()=>{
if(document.body.dataset.view!=='story')return;
document.body.insertAdjacentHTML('beforeend',"<dialog id=\"reader\" aria-labelledby=\"label\"><div id=\"tools\"><strong id=\"label\"></strong><span><button id=\"minus\" aria-label=\"Zoom out\">\u2212</button><button id=\"plus\" aria-label=\"Zoom in\">+</button><button id=\"reset\">Fit</button><button id=\"exit\">Close</button></span></div>\n<div id=\"viewport\" tabindex=\"0\"><img id=\"full\" alt=\"\"></div></dialog>");
for(const [id,label] of Object.entries({"dna-charlie-front": "Charlie Arsenault \u00b7 3929", "dna-charlie-back": "The reverse \u00b7 3929", "dna-charlie-census": "Summerside \u00b7 1911 census", "dna-charlie-petition": "Petition 1486 \u00b7 26 June 1918", "dna-charlie-dates": "Army entry \u00b7 15 May 1917", "dna-charlie-oath": "Oath and court order \u00b7 28 June 1918", "dna-charlie-draft": "Orange, Texas \u00b7 27 April 1942", "dna-charlie-toe": "The inscription \u00b7 3929"})){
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
