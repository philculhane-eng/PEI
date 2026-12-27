(()=>{
 const sizes={"dna-nine-pic-1":[1636,1038,false],"dna-nine-pic-2":[1042,1638,true],"dna-nine-pic-3":[1166,266,true],"dna-nine-pic-4":[1433,870,true],"dna-nine-pic-5":[1055,75,false],"dna-nine-pic-6":[1055,75,false],"dna-nine-pic-7":[1030,346,true],"dna-nine-pic-8":[1430,263,true],"dna-nine-pic-9":[430,429,true],"dna-nine-pic-10":[430,46,true],"dna-nine-pic-11":[1309,176,true],"dna-nine-pic-12":[1309,63,true],"dna-nine-pic-13":[707,84,true],"dna-nine-pic-14":[707,65,true],"dna-nine-pic-15":[1082,108,true],"dna-nine-pic-16":[1253,118,true],"dna-nine-pic-17":[1030,349,true]};
 const dlg=document.createElement('dialog');
 if(!dlg.showModal)return;
 dlg.id='nine-view';dlg.setAttribute('aria-labelledby','nine-note');
 dlg.innerHTML='<div class="nine-tools"><span id="nine-note"></span><span class="nine-actions"><button type="button" id="nine-full">Full scan</button> <button type="button" id="nine-zoom">Zoom in</button> <button type="button" id="nine-close">Close</button></span></div><div id="nine-stage" tabindex="0"></div>';
 document.body.appendChild(dlg);
 const stage=dlg.querySelector('#nine-stage'),full=dlg.querySelector('#nine-full'),zoom=dlg.querySelector('#nine-zoom'),close=dlg.querySelector('#nine-close');
 let current,whole,big;
 function show(){
   const src=current.querySelector('img'),[a,b,hasDetail]=sizes[current.id];
   const w=whole?src.naturalWidth:a,h=whole?src.naturalHeight:b;
   full.hidden=!hasDetail;full.textContent=whole?'Detail':'Full scan';zoom.textContent=big?'Fit':'Zoom in';
   const fit=Math.min((stage.clientWidth-14)/w,(stage.clientHeight-14)/h);
   const scale=big?Math.max(1,fit*1.8):fit;
   const frame=document.createElement('div');
   frame.style.width=scale*w+'px';frame.style.height=scale*h+'px';
   if(!whole) frame.id=current.id+'-detail';
   frame.appendChild(src.cloneNode());stage.replaceChildren(frame);
   stage.classList.toggle('big',big);stage.scrollTo(0,0);
 }
 for(const [id] of Object.entries(sizes)){
   const link=document.getElementById(id);
   if(!link)continue;
   link.setAttribute('aria-haspopup','dialog');
   link.addEventListener('click',e=>{
     if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||!link.querySelector('img').naturalWidth)return;
     e.preventDefault();current=link;whole=big=false;
     dlg.querySelector('#nine-note').textContent=link.querySelector('img').alt;
     dlg.showModal();show();close.focus({preventScroll:true});
   });
 }
 full.onclick=()=>{whole=!whole;big=false;show()};
 zoom.onclick=stage.onclick=()=>{big=!big;show()};
 close.onclick=()=>dlg.close();
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 window.addEventListener('resize',()=>{if(dlg.open)show()});
})();
