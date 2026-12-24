(()=>{
'use strict';
const root=document.querySelector('.story .prose');if(!root)return;

const {pix,mat,labels}={"pix": {"4413": "../../images/cards/4413-front-1.avif", "4417": "../../images/cards/4417-front-1.avif", "0236": "../../images/cards/0236-front-1.avif", "3202": "../../images/cards/3202-front-1.avif", "0199": "../../images/cards/0199-front-1.avif", "2278": "../../images/cards/2278-front-1.avif", "2797": "../../images/cards/2797-front-1.avif", "0200": "../../images/cards/0200-front-1.avif", "1702": "../../images/cards/1702-front-1.avif", "0156": "../../images/cards/0156-front-1.avif", "0198": "../../images/cards/0198-front-1.avif", "0202": "../../images/cards/0202-front-1.avif", "1445": "../../images/cards/1445-front-1.avif", "4400": "../../images/cards/4400-front-1.avif", "0201": "../../images/cards/0201-front-1.avif", "4094": "../../images/cards/4094-front-1.avif", "4413b": "../../images/cards/4413-back-1.avif"}, "mat": {"4413": [[1.0000000000000007, 2.7601446978604633e-16, -1.1066693945877781e-13], [4.976730213541899e-16, 1.0000000000000002, -4.4436435768652115e-14]], "4417": [[1.0245082403397496, 0.0010223338622103427, -46.64154183231334], [-0.002628480570237397, 1.0388712662438122, -92.41223043481337]], "0236": [[1.10878583925322, -0.0052963496582368735, -51.8884859203457], [-0.0025214550150329286, 1.1084667992435573, -45.92911629793018]], "3202": [[1.0560970639078764, 0.0038821800163925425, -37.310572410824264], [-0.005591579331254773, 1.052136159567129, -44.72270775669028]], "0199": [[1.0251744102569778, -0.0035636968657713963, -46.79242141249573], [0.0020890284679703245, 1.0388838457485345, -90.30994672038227]], "2278": [[1.0262282875020958, 0.0072082671865620375, -58.261026187414195], [-0.00692006781801212, 1.0408364304589284, -80.93224570864948]], "2797": [[1.0350765165735016, -0.007865966214983719, -54.412237046945314], [0.007096797702863327, 1.0487155102102113, -91.73664628518459]], "0200": [[1.0583814187864955, 0.0023452468831162117, -36.392680249572756], [-0.0046174708120685255, 1.0557820972952863, -42.023602109754236]], "1702": [[1.0562869311576837, 0.0066574198292794805, -40.02993673431923], [-0.00851847689935946, 1.0535893622550712, -40.25035859100714]]}, "labels": {"4413": "Carter & Co.", "0236": "Carter & Co. · 3027", "0201": "J. D. Taylor · 2573", "4094": "No imprint identified", "0202": "R. F. Maddigan · 378-2", "1445": "Rumsey & Co.", "4400": "Rumsey & Co. · 48037", "0199": "Warwick Brothers & Rutter · 6068", "2278": "Warwick Brothers & Rutter · 6068", "2797": "Warwick Brothers & Rutter · 6068", "4417": "Warwick Brothers & Rutter · 6068", "3202": "C. & Co. · Crown Series", "1702": "C. & Co. · Crown Series", "0200": "C. & Co. · Crown Series", "0156": "Pugh · 524-16", "0198": "Pugh · 524-16"}};
const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)],images={};
const base='../../cards/';

const keys=Object.keys(mat);
const lab=$('#dna-roof-compare');
const ready=Promise.allSettled(keys.map(async k=>{
 const im=new Image(); im.src=pix[k]; await im.decode(); images[k]=im;
}));
root.insertAdjacentHTML('beforeend',"<dialog id=\"full\"><img alt=\"\"><div><a target=\"_blank\" rel=\"noopener\" id=\"record\"></a><button>Close</button></div></dialog>");
function canvasIn(anchor,id,k,w,h){
 const canvas=document.createElement('canvas');
 if(id) canvas.id=id;
 else canvas.dataset.strip=k;
 canvas.width=w;canvas.height=h;canvas.setAttribute('aria-label',anchor.querySelector('img').alt);
 anchor.replaceChildren(canvas);
 return canvas;
}
for(const a of $$('a:has(>img)')){
 const m=a.querySelector('img').getAttribute('src').match(/(\d{4})-(front|back)-1\.avif/);
 if(m){a.dataset.full=m[1]+(m[2]==='back'?'b':'');a.setAttribute('aria-haspopup','dialog');}
}
const areas={men:[514,399,280,148],pole:[499,240,407,313],road:[68,240,836,351],roof:[396,104,188,100],feet:[446,131,106,56]};
function compare(canvas,k,box){
 const [x,y,w,h]=box,im=images[k],scale=im.naturalWidth/970,ctx=canvas.getContext('2d');
 const [[a,b,c],[d,e,f]]=mat[k],det=a*e-b*d,rx=canvas.width/w,ry=canvas.height/h;
 ctx.resetTransform();ctx.fillStyle='#ebe5d5';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.setTransform(rx*e/(scale*det),-ry*d/(scale*det),-rx*b/(scale*det),ry*a/(scale*det),rx*((b*f-e*c)/det-x),ry*((d*c-a*f)/det-y));
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(im,0,0);
}
let mode='men';
function redraw(){
 const k=$('#pick').value,box=areas[mode],whole=['4417','0199','2278','2797'].includes(k);
 const caption={men:'Start with the white sleeve, then find the pale rectangle in the window just to the left of his head. Both stay put.',pole:whole?'Both poles cross the canopy. Compare the bottom of the pole with the edge of the street.':'Follow the pole down on 4413. Now look in the same spot on '+k+'. There’s a dark stub at the end of the shadow.',road:'Follow the line along the bottom of the building. On 4413 a smooth street runs right across the picture.',roof:'Look halfway between the two pointed windows, then a little to the right.',feet:whole?'Look a little to the left of his feet. The pair of pale marks is clearest on 0199 and 4417.':'Try Warwick’s 0199 or 4417 to see the two little white marks.'};
 for(const can of [$('#a'),$('#b')])can.height=Math.round(can.width*box[3]/box[2]); compare($('#a'),'4413',box);compare($('#b'),k,box);
 $('#rightlink').textContent=k+' · '+labels[k];$('#rightlink').href=base+k+'/';$('#right').dataset.full=k;$('#look').textContent=caption[mode];
}

ready.then(()=>{
 const thumb=$('#dna-roof-aside a');
 if(images['4413']) compare(canvasIn(thumb,'small','4413',660,474),'4413',[466,123,91,65.35]);
 for(const a of $$('#dna-roof-grid [data-full]')){
   const k=a.dataset.full;
   if(images[k])compare(canvasIn(a,'',k,540,285),k,areas.roof);
 }
 if(!images['4413']||!keys.some(k=>k!=='4413'&&images[k])){
    lab.insertAdjacentHTML('beforeend','<p>The comparison could not load. Open the linked cards below to look at the roof.</p>');return;
 }
 lab.insertAdjacentHTML('beforeend',"<div class=\"cap\" style=\"margin:-7px 0 16px\">Choose a detail and a second card. The pictures line up on the station windows.</div><div class=\"controls\"><div class=\"opts\" aria-label=\"Choose the detail\">\n<button data-view=\"men\" aria-pressed=\"true\">White sleeve</button><button data-view=\"pole\" aria-pressed=\"false\">Pole</button><button data-view=\"road\" aria-pressed=\"false\">Street</button><button data-view=\"roof\" aria-pressed=\"false\">Roof</button><button data-view=\"feet\" aria-pressed=\"false\">Footprints?</button></div>\n<select aria-label=\"Card to compare with 4413\" id=\"pick\"><option value=\"4417\">4417 \u00b7 Warwick Brothers &amp; Rutter \u00b7 6068</option><option value=\"0236\">0236 \u00b7 Carter &amp; Co. \u00b7 3027</option><option value=\"3202\">3202 \u00b7 C. &amp; Co. \u00b7 Crown Series</option><option value=\"0199\">0199 \u00b7 Warwick Brothers &amp; Rutter \u00b7 6068</option><option value=\"2278\">2278 \u00b7 Warwick Brothers &amp; Rutter \u00b7 6068</option><option value=\"2797\">2797 \u00b7 Warwick Brothers &amp; Rutter \u00b7 6068</option><option value=\"0200\">0200 \u00b7 C. &amp; Co. \u00b7 Crown Series</option><option value=\"1702\">1702 \u00b7 C. &amp; Co. \u00b7 Crown Series</option></select></div><div class=\"views\">\n<div><a id=\"leftlink\" href=\"../../cards/4413/\" target=\"_blank\" rel=\"noopener\">4413 \u00b7 Carter &amp; Co.</a><button class=\"picture\" data-full=\"4413\" aria-label=\"Enlarge card 4413\"><canvas id=\"a\" width=\"984\" height=\"522\"></canvas></button></div>\n<div><a id=\"rightlink\" target=\"_blank\" rel=\"noopener\"></a><button class=\"picture\" id=\"right\" data-full=\"4417\" aria-label=\"Open the comparison card\"><canvas id=\"b\" width=\"984\" height=\"522\"></canvas></button></div>\n</div><div class=\"cap\" aria-live=\"polite\" id=\"look\"></div>");
 for(const o of $('#pick').options)o.disabled=!images[o.value];
 $('#pick').value=Array.from($('#pick').options).find(o=>!o.disabled).value;
 redraw();
$$('[data-view]').forEach(el=>el.onclick=()=>{mode=el.dataset.view;$$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));redraw()});
$('#pick').onchange=redraw;
 document.body.dataset.loaded='yes';
});
const full=$('#full');
root.addEventListener('click',event=>{
 const btn=event.target.closest('[data-full]');
 if(!btn||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();

 const k=btn.dataset.full,num=k.slice(0,4);$('#full img').src=pix[k];$('#full img').alt='No. '+num+(k.endsWith('b')?' · back':' · front');$('#record').href=base+num+'/'+(k.endsWith('b')?'#back':'');$('#record').textContent='Open No. '+num+' ↗';full.setAttribute('aria-label',$('#full img').alt);full.showModal();
});
$('#full button').onclick=()=>full.close();full.onclick=e=>{if(e.target===full||e.target.tagName==='IMG')full.close()};

})();
