(()=>{const box=document.createElement('dialog');box.id='fort-photo';box.setAttribute('aria-label','Postcard detail');
box.innerHTML='<div><button type="button">Enlarge</button> <button type="button">Close ×</button></div><section><img alt=""></section>';
document.body.append(box);
const panel=box.querySelector('section'),pic=panel.querySelector('img'),[zoom,close]=box.querySelectorAll('button');
zoom.onclick=pic.onclick=()=>{zoom.textContent=panel.classList.toggle('big')?'Fit to screen':'Enlarge';panel.scrollTo(0,0)};
close.onclick=()=>box.close();
document.querySelectorAll('[id^="dna-fort-"] figure>a').forEach(a=>{a.setAttribute('aria-label','Enlarge '+a.firstElementChild.alt);a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||!box.showModal)return;e.preventDefault();pic.src=a.firstElementChild.src;pic.alt=a.firstElementChild.alt;panel.className='';zoom.textContent='Enlarge';box.showModal();panel.scrollTo(0,0)}});
})();
document.querySelectorAll('[id^="dna-fort-compare-"]').forEach(group=>{
 const row=document.createElement('div'),figs=[...group.querySelectorAll('figure')];
 row.className='printings';group.prepend(row);
 figs.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.textContent=f.querySelector('figcaption a').textContent;
 row.append(b);b.onclick=()=>figs.forEach((el,k)=>{el.hidden=k!==i;row.children[k].setAttribute('aria-pressed',String(k===i))})});
 row.firstChild.click()
});
