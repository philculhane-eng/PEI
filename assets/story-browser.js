(()=>{
 const host=document.getElementById('stories-browser');
 if(!host)return;
 const textURL=document.currentScript.dataset.textUrl;
 const el=id=>host.querySelector('#'+id);
 const grid=el('stories-results'),search=el('story-search'),order=el('story-order');
 const panel=el('stories-topic-panel'),toggle=el('stories-filter-toggle'),notice=el('stories-search-notice');
 const cardsLink=document.createElement('p');
 cardsLink.className='other-search';cardsLink.hidden=true;notice.after(cardsLink);
 const buttons=[...host.querySelectorAll('[data-story-topic]')];
 const valid=new Set(buttons.map(b=>b.dataset.storyTopic));
 let topic='all',limit=6,expanded=false,state='idle';

 // Leave a space per punctuation character and preserve line breaks. This keeps
 // offsets in the original passage and prevents phrase matches across paragraphs.
 const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}\n]/gu,' ');
 const cards=[...grid.querySelectorAll('.story-card')].map(node=>{
  const d=node.dataset,summary=node.querySelector('.story-summary');
  const passage=document.createElement('p');
  passage.className='story-passage';
  passage.hidden=true;
  summary.after(passage);
  return {node,d,summary,passage,ids:d.cards.split(' '),title:fold(d.title),
          meta:fold(d.search),text:'',body:''};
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
    c.body=fold(c.text);
   }
   state='ready';
  }catch{ state='error'; }
  if(search.value.trim())render();
 }

 function query(raw){
  const id=/^#?\d{1,4}$/.test(raw)?raw.replace('#','').padStart(4,'0'):null;
  const onlyId=Boolean(id&&raw.startsWith('#'));
  const groups=[];
  // Only letters, digits and spaces enter a pattern. Use word starts so that
  // Porter never matches reporter. Require full words inside quotation marks.
  for(const m of raw.matchAll(/["“]([^"”]*)["”]?|[^\s"“”]+/gu)){
   const words=fold(m[1]??m[0]).trim().split(/\s+/).filter(Boolean);
   if(m[1]!==undefined){if(words.length)groups.push({words,exact:true});}
   else for(const word of words)groups.push({words:[word],exact:/^\d+$/.test(word)});
  }
  const pattern=(words,exact)=>new RegExp('(?:^|[ \\n])('+words.join(' +')+')'+(exact?'(?=[ \\n]|$)':''));
  const terms=groups.map(({words,exact},i)=>pattern(words,exact||i<groups.length-1));
  const phrase=terms.length?pattern(groups.flatMap(g=>g.words),true):null;
  return {id,onlyId,terms,phrase};
 }
 function match(c,q){
  if(!q)return {c,rank:0};
  if(q.id&&c.ids.includes(q.id))return {c,rank:0};
  if(q.onlyId||!q.terms.length)return null;
  if(!q.terms.every(t=>t.test(c.meta)||t.test(c.body)))return null;
  const exact=q.phrase.exec(c.body);
  const rank=q.phrase.test(c.title)?1:exact||q.phrase.test(c.meta)?2:3;
  const hit=exact||q.terms.map(t=>t.exec(c.body)).filter(Boolean).sort((a,b)=>b[1].length-a[1].length)[0];
  return {c,rank,hit};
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
  const q=raw?query(raw):null;
  const waiting=raw&&state==='loading';
  const found=cards.filter(c=>topic==='all'||c.d.topics.split(' ').includes(topic)).map(c=>match(c,q)).filter(Boolean);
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
  const label=topic==='all'?(q?'Search results':'Recently added & updated'):active.querySelector('.topic-name').childNodes[0].textContent.trim();
  toggle.hidden=!q;
  el('stories-browse-title').hidden=Boolean(q);
  panel.hidden=Boolean(q&&!expanded);
  toggle.setAttribute('aria-expanded',String(!panel.hidden));
  toggle.textContent=expanded?'Hide subjects':'Filter by subject';
  el('stories-result-title').textContent=label;
  el('stories-result-count').textContent=waiting?'Searching stories…':Math.min(limit,found.length)+' of '+found.length+(found.length===1?' story':' stories');
  cardsLink.hidden=!raw;
  if(raw){
   const a=document.createElement('a'),url=new URL('../',location.href);
   url.searchParams.set('q',raw);url.hash='browse';a.href=url.href;
   a.textContent='Search the postcard catalogue for “'+raw+'” →';cardsLink.replaceChildren(a);
  }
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
