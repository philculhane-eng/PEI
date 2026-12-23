(()=>{
 const host=document.getElementById('stories-browser');
 if(!host)return;
 const textURL=document.currentScript.dataset.textUrl;
 const el=id=>host.querySelector('#'+id);
 const grid=el('stories-results'),search=el('story-search'),order=el('story-order');
 const panel=el('stories-topic-panel'),toggle=el('stories-filter-toggle'),notice=el('stories-search-notice');
 const cardsLink=document.createElement('aside');
 cardsLink.className='cross-results';cardsLink.setAttribute('aria-live','polite');cardsLink.hidden=true;
 host.querySelector('.stories-search-row').after(cardsLink);
 const buttons=[...host.querySelectorAll('[data-story-topic]')];
 const valid=new Set(buttons.map(b=>b.dataset.storyTopic));
 let topic='all',limit=6,expanded=false,state='idle';

 const cards=[...grid.querySelectorAll('.story-card')].map(node=>{
  const d=node.dataset,summary=node.querySelector('.story-summary');
  const passage=document.createElement('p');
  passage.className='story-passage';
  passage.hidden=true;
  summary.after(passage);
  return {node,d,summary,passage,ids:d.cards.split(' '),title:foldStory(d.title),
          meta:foldStory(d.search),text:'',body:''};
 });

 async function loadText(){
  if(state==='ready'||state==='loading')return;
  state='loading';
  try{
   const response=await fetch(textURL);
   if(!response.ok)throw new Error('Story text unavailable');
   const data=await response.json();
   if(!cards.every(c=>typeof data[c.d.storySlug]==='string'))throw new Error('Incomplete story text');
   for(const c of cards){
    c.text=data[c.d.storySlug].normalize('NFC');
    c.body=foldStory(c.text);
   }
   state='ready';
  }catch{ state='error'; }
  if(search.value.trim())render();
 }

 function showPassage({c,hit}){
  c.summary.hidden=Boolean(hit);
  c.passage.hidden=!hit;
  c.passage.replaceChildren();
  if(!hit)return;
  const start=hit.index+hit[0].length-hit[1].length,end=start+hit[1].length;
  let left=c.text.lastIndexOf('\n',start-1)+1;
  let right=c.text.indexOf('\n',end);
  if(right===-1)right=c.text.length;
  const first=left,last=right;
  if(start-left>65)left=Math.max(left,c.text.lastIndexOf(' ',start-55)+1,start-70);
  if(right-end>125)right=Math.max(end+102,c.text.lastIndexOf(' ',end+125));
  const mark=document.createElement('mark');
  mark.textContent=c.text.slice(start,end);
  c.passage.append((left>first?'…':'')+c.text.slice(left,start),mark,c.text.slice(end,right)+(right<last?'…':''));
 }
 function read(){
  const p=new URLSearchParams(location.search);
  topic=valid.has(p.get('topic'))?p.get('topic'):'all';
  search.value=(p.get('q')||'').slice(0,200);
  order.value=['newest','title'].includes(p.get('sort'))?p.get('sort'):'suggested';
  limit=6;expanded=false;
 }
 function url(push){
  const p=new URLSearchParams();
  if(topic!=='all')p.set('topic',topic);
  if(search.value.trim())p.set('q',search.value.trim());
  if(order.value!=='suggested')p.set('sort',order.value);
  history[push?'pushState':'replaceState'](null,'',location.pathname+(p.size?'?'+p:''));
 }
 function render(){
  const raw=search.value.trim();
  if(raw&&state==='idle')loadText();
  const q=raw?storyQuery(raw):null;
  const waiting=raw&&state==='loading';
  const found=cards.filter(c=>topic==='all'||c.d.topics.split(' ').includes(topic)).map(c=>matchStory(c,q)).filter(Boolean);
  found.sort((x,y)=>{
   const a=x.c.d,b=y.c.d;
   if(order.value==='title')return a.title.localeCompare(b.title);
   if(order.value==='suggested'){
    if(q&&x.rank!==y.rank)return x.rank-y.rank;
    if(topic==='greatest')return Number(a.rank)-Number(b.rank);
    if(topic==='postcard-dna')return Number(a.dnaRank)-Number(b.dnaRank);
    if(topic==='photographers'){
     const pa=a.storySlug==='photographers-of-prince-edward-island',pb=b.storySlug==='photographers-of-prince-edward-island';
     if(pa!==pb)return pa?-1:1;
    }
   }
   return b.updated.localeCompare(a.updated)||a.title.localeCompare(b.title);
  });
  cards.forEach(c=>c.node.hidden=true);
  for(const result of found.slice(0,limit)){
   showPassage(result);
   grid.append(result.c.node);
   result.c.node.hidden=false;
  }
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.storyTopic===topic)));
  const active=buttons.find(b=>b.dataset.storyTopic===topic);
  const label=topic==='all'?(q?'Matching stories':'Recently added & updated'):active.querySelector('.topic-name').childNodes[0].textContent.trim();
  toggle.hidden=!q;
  el('stories-browse-title').hidden=Boolean(q);
  panel.hidden=Boolean(q&&!expanded);
  toggle.setAttribute('aria-expanded',String(!panel.hidden));
  toggle.textContent=expanded?'Hide subjects':'Filter by subject';
  el('stories-result-title').textContent=label;
  el('stories-result-count').textContent=waiting?'Searching stories…':Math.min(limit,found.length)+' of '+found.length+(found.length===1?' story':' stories');
  otherResults(cardsLink,raw,'card');
  notice.hidden=!raw||state!=='error';
  if(!notice.hidden)notice.textContent='Full text couldn’t load. Searching titles, summaries, subjects and card numbers. Reload to try again.';
  el('stories-empty').hidden=Boolean(waiting||found.length);
  el('stories-more-controls').hidden=found.length<=limit;
  el('stories-reset').hidden=topic==='all'&&!q&&order.value==='suggested';
 }
 buttons.forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.storyTopic;limit=6;expanded=false;url(true);render();}));
 toggle.addEventListener('click',()=>{expanded=!expanded;render();});
 search.maxLength=200;
 search.addEventListener('focus',loadText);
 search.addEventListener('input',()=>{limit=6;expanded=false;url(false);render();});
 order.addEventListener('change',()=>{limit=6;url(false);render();});
 el('stories-reset').addEventListener('click',()=>{topic='all';search.value='';order.value='suggested';limit=6;expanded=false;url(true);render();search.focus();});
 el('stories-more').addEventListener('click',()=>{
  const n=limit;limit+=6;render();
  [...grid.children].filter(c=>!c.hidden)[n]?.querySelector('h3 a')?.focus({preventScroll:true});
 });
 el('stories-show-all').addEventListener('click',()=>{limit=cards.length;render();});
 addEventListener('popstate',()=>{read();render();});
 el('stories-controls').hidden=false;
 read();render();
})();
