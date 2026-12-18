(()=>{const box=document.createElement('dialog');box.id='table-photo';box.setAttribute('aria-label','Postcard detail');
box.innerHTML='<div><button type="button">Enlarge</button> <button type="button">Close ×</button></div><section><img alt=""></section>';
document.body.append(box);
const panel=box.querySelector('section'),pic=panel.querySelector('img'),[zoom,close]=box.querySelectorAll('button');
zoom.onclick=pic.onclick=()=>{zoom.textContent=panel.classList.toggle('big')?'Fit to screen':'Enlarge';panel.scrollTo(0,0)};
close.onclick=()=>box.close();
document.querySelectorAll('[id^="dna-table-"] figure>a').forEach(a=>{a.setAttribute('aria-label','Enlarge '+a.firstElementChild.alt);a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||!box.showModal)return;e.preventDefault();pic.src=a.firstElementChild.src;pic.alt=a.firstElementChild.alt;panel.className='';zoom.textContent='Enlarge';box.showModal();panel.scrollTo(0,0)}});
})();