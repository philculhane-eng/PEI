const BASE=new URL('../',document.currentScript.src);const U=p=>new URL(p,BASE).href;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let catalogue,stories=[],filtered=[],page=1,searchTimer;const params=new URLSearchParams(location.search);
if(!params.has('q') && params.has('s')) params.set('q',params.get('s'));
const cardURL=c=>U('cards/'+c.key+'/');const topicURL=t=>U('?topic='+encodeURIComponent(t));
const isLocal=['localhost','127.0.0.1'].includes(location.hostname);
function shell(){document.querySelector('#header').innerHTML=`<a class="skip" href="#main">Skip to content</a><header class="site-header souris-header"><a class="brand" href="${U('')}" aria-label="P.E.I. Postcards home"><img class="site-wordmark" src="${U('assets/pei-postcards-souris.svg')}" alt="P.E.I. Postcards, Prince Edward Island" width="1376" height="300"></a><nav aria-label="Main navigation"><a href="${U('')}" ${document.body.dataset.view==='collection'?'aria-current="page"':''}>Collection</a><a href="${U('stories/')}" ${document.body.dataset.view==='stories'||document.body.dataset.view==='story'?'aria-current="page"':''}>Stories</a><a href="${U('books/')}" ${document.body.dataset.view==='books'?'aria-current="page"':''}>Books</a><a href="${U('contact/')}" ${document.body.dataset.view==='contact'?'aria-current="page"':''}>Contact</a></nav></header>`;document.querySelector('#footer').innerHTML=`<footer><span>© ${new Date().getFullYear()} P.E.I. Postcards</span><span class="footer-links"><a href="${U('stories/the-story-behind-the-logo/')}">The story behind the logo</a> · ${isLocal?`<a href="${U('editor/')}">Edit stories</a> · `:''}<a href="${U('places/')}">Browse by place</a> · <a class="back-top" href="#top">Back to top ↑</a></span></footer>`;}
function tile(c){const im=c.front[0];return `<a class="postcard" href="${cardURL(c)}"><div class="image-wrap">${im?`<img src="${U(im.thumb)}" alt="${esc(c.title)}" loading="lazy" decoding="async" width="${im.width}" height="${im.height}">`:'<span>Image unavailable</span>'}</div><div class="card-meta"><span>${esc(c.location||'Location unrecorded')}</span><span>No. ${esc(c.id)}</span></div><h3>${esc(c.title)}</h3><div class="publisher">${esc(clean(c.publisher))}</div>${evidence(c)}</a>`}
function clean(s){return ['- blank -','- unknown -','- none -'].includes(s)?'':s||'';}
function options(field,label){return `<option value="">${label}</option>`+[...new Set(catalogue.cards.map(c=>clean(c[field])).filter(Boolean))].sort((a,b)=>a.localeCompare(b)).map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('');}
function homepageCard(){
 const candidates=catalogue.cards.filter(c=>c.front[0]?.url);
 let previous;try{previous=sessionStorage.getItem('pei-homepage-card');}catch{}
 const choices=candidates.length>1?candidates.filter(c=>c.key!==previous):candidates;
 const selected=choices[Math.floor(Math.random()*choices.length)];
 if(selected)try{sessionStorage.setItem('pei-homepage-card',selected.key);}catch{}
 return selected;
}
function collection(){const s=catalogue.stats;const hero=homepageCard();document.querySelector('#main').innerHTML=`<section class="hero"><div><div class="eyebrow">Prince Edward Island, one card at a time</div><h1>A small island.<br>A thousand stories.</h1><p>Explore the places, people and everyday moments of Prince Edward Island through the postcards they left behind.</p><div class="stats"><a href="#browse"><strong>${s.records.toLocaleString()}</strong><span>Postcards</span></a><a href="${U('places/')}"><strong>${s.places}</strong><span>Communities</span></a><a href="${U('stories/')}"><strong>${stories.length || document.body.dataset.stories}</strong><span>Stories</span></a><a href="${U('books/')}"><strong>${document.body.dataset.books}</strong><span>Books</span></a></div></div><figure class="hero-image"><a href="${cardURL(hero)}"><img src="${U(hero.front[0].url)}" alt="${esc(hero.title)}"></a><figcaption><span>${esc(hero.title)}</span><a href="${cardURL(hero)}">No. ${esc(hero.id)} ↗</a></figcaption></figure></section><section id="browse" aria-label="Browse the collection"><div class="collection-head"><h2>Explore the collection</h2><span><a href="${U('places/')}">Browse by place →</a></span></div><form id="filters"><div class="filters"><div class="field search-field"><label for="search">Search the collection</label><input id="search" type="search" maxlength="200" aria-describedby="card-search-tip" placeholder="Name, place, message or card number…" autocomplete="off"></div><div class="field"><label for="town">Town or place</label><select id="town">${options('location','All places')}</select></div><div class="field"><label for="topic">Subject</label><select id="topic"><option value="">All subjects</option>${[...new Set(catalogue.cards.flatMap(c=>c.tags))].sort().map(t=>`<option>${esc(t)}</option>`).join('')}</select></div><div class="field publisher-filter"><label for="publisher">Publisher</label><select id="publisher">${options('publisher','All publishers')}</select></div></div><p class="card-search-tip" id="card-search-tip">Search postcards and stories together. Use quotation marks for an exact phrase or # for a card number. Filters apply to postcards.</p><div class="topics">${['Ferries','Lighthouses','Railways','First Nations','Fox Industry','Greetings'].map(t=>`<button type="button" class="chip" data-topic="${esc(t)}">${esc(t)}</button>`).join('')}</div><div class="toolbar"><div><span id="result-count" role="status" aria-live="polite"></span> <button type="button" class="text-button" id="clear">Clear filters</button></div><label>Sort <select id="sort"><option value="newest">Card number: highest first</option><option value="oldest">Card number: lowest first</option><option value="title">Title: A–Z</option></select></label></div></form><aside class="cross-results" id="matching-stories" aria-live="polite" hidden></aside><div id="grid" class="grid"></div><div class="pagination"><button class="button secondary" id="prev">← Previous</button><span id="page-label"></span><button class="button secondary" id="next">Next →</button></div></section>`;
 for(const id of ['search','town','topic','publisher','sort']){const e=document.getElementById(id);e.value=params.get(id==='search'?'q':id)||e.value;e.addEventListener(id==='search'?'input':'change',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{page=1;applyFilters();},id==='search'?120:0);});}
 document.getElementById('filters').onsubmit=e=>{e.preventDefault();clearTimeout(searchTimer);page=1;applyFilters();};document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{const t=document.getElementById('topic');t.value=t.value===b.dataset.topic?'':b.dataset.topic;page=1;applyFilters();});document.getElementById('clear').onclick=()=>{['search','town','topic','publisher'].forEach(i=>document.getElementById(i).value='');page=1;applyFilters();};document.getElementById('prev').onclick=()=>{page--;renderResults();document.getElementById('browse').scrollIntoView();};document.getElementById('next').onclick=()=>{page++;renderResults();document.getElementById('browse').scrollIntoView();};page=Math.max(1,Number(params.get('page'))||1);applyFilters();}
// Collection text is curated in Recollector. Quoted phrases stay within a field.
const searchable = [
 ['Inscription','inscription'],['Addressee','addressee'],['Sender','sender'],
 ['Postmark','postmark'],['Catalogue notes','catalogueNotes'],['Series','series'],
 ['Publisher no.','publisherId'],['Photographer','photographer'],['Card type','cardType'],
 ['Features','features'],['Subject','tags'],['Condition','condition'],
 ['Related card','relatedCards'],['Location','location'],['Publisher','publisher'],['Title','title'],['No.','id']
];
const foldText = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
 .replace(/[’‘`']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function indexCard(c) {
 const fields=[];
 for (const [label,key] of searchable) {
  const parts=key==='relatedCards'?(c.relatedCards||[]).map(x=>[x.key,x.note].join(' ')):
    key==='tags'?c.tags:[clean(c[key])];
  for (const value of parts) if(value) fields.push({label,key,value,folded:foldText(value)});
 }
 c._fields=fields;
 c._search=fields.map(f=>f.folded).join('\n');
}
function parseSearch(raw) {
 const id=/^#?\d{1,4}$/.test(raw)?raw.replace('#','').padStart(4,'0'):null;
 const parts=[];
 for (const m of raw.matchAll(/["“]([^"”]+)["”]|([^\s"“”]+)/gu)){
  const term=foldText(m[1]||m[2]); if(!term)continue;
  if(m[1])parts.push({text:term,phrase:true});
  else for(const word of term.split(' '))parts.push({text:word,phrase:false});
 }
 return {id,raw,parts,onlyId:Boolean(id&&raw.startsWith('#'))};
}
function containsText(haystack,t) {
 return t.phrase?(' '+haystack.replaceAll('\n',' \n ')+' ').includes(' '+t.text+' '):haystack.includes(t.text);
}
function matchesCard(c,q) {
 if(!q.raw || (q.id && c.id===q.id))return true;
 if(q.onlyId||!q.parts.length)return false;
 return q.parts.every(t=>containsText(c._search,t));
}
let activeSearch=parseSearch('');
function evidence(c){
 const q=activeSearch;
 if(!q.raw||c.id===q.id)return '';
 const visible=c._fields.filter(f=>['location','title','publisher','id'].includes(f.key));
 const unseen=q.parts.filter(t=>!visible.some(f=>containsText(f.folded,t)));
 if(!unseen.length)return '';
 const best=c._fields.map(field=>({field,terms:unseen.filter(t=>containsText(field.folded,t))}))
  .sort((a,b)=>b.terms.length-a.terms.length)[0];
 if(!best?.terms.length)return '';
 const {label,value}=best.field;
 const term=best.terms.sort((a,b)=>b.text.length-a.text.length)[0].text;
 // Preserve original accents, apostrophes and punctuation when highlighting.
 const offsets=[],s=value.normalize('NFC');
 let folded='';
 for(let i=0;i<s.length;i++){
  const ch=s[i];
  if(/[’‘`']/u.test(ch))continue;
  const f=foldText(ch);
  if(f){folded+=f;offsets.push(i);}
  else if(folded&&!folded.endsWith(' ')){folded+=' ';offsets.push(i);}
 }
 const pos=folded.indexOf(term);
 if(pos<0)return '<p class="hit">'+esc(label)+'</p>';
 const a=offsets[pos],b=offsets[pos+term.length-1]+1;
 const left=a<36?0:Math.max(a-39,s.lastIndexOf(' ',a-28)+1);
 const right=s.length-b<61?s.length:Math.max(b+49,s.lastIndexOf(' ',b+61));
 return '<p class="hit"><span>'+esc(label)+'</span>'+(left?'…':'')+esc(s.slice(left,a))+
  '<mark>'+esc(s.slice(a,b))+'</mark>'+esc(s.slice(b,right))+(right<s.length?'…':'')+'</p>';
}
 // Leave a space per punctuation character and preserve line breaks. This keeps
 // offsets in the original passage and prevents phrase matches across paragraphs.
 const foldStory=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}\n]/gu,' ');
 function storyQuery(raw){
  const id=/^#?\d{1,4}$/.test(raw)?raw.replace('#','').padStart(4,'0'):null;
  const onlyId=Boolean(id&&raw.startsWith('#'));
  const groups=[];
  // Only letters, digits and spaces enter a pattern. Use word starts so that
  // Porter never matches reporter. Require full words inside quotation marks.
  for(const m of raw.matchAll(/["“]([^"”]*)["”]?|[^\s"“”]+/gu)){
   const words=foldStory(m[1]??m[0]).trim().split(/\s+/).filter(Boolean);
   if(m[1]!==undefined){if(words.length)groups.push({words,exact:true});}
   else for(const word of words)groups.push({words:[word],exact:/^\d+$/.test(word)});
  }
  const pattern=(words,exact)=>new RegExp('(?:^|[ \\n])('+words.join(' +')+')'+(exact?'(?=[ \\n]|$)':''));
  const terms=groups.map(({words,exact},i)=>pattern(words,exact||i<groups.length-1));
  const phrase=terms.length?pattern(groups.flatMap(g=>g.words),true):null;
  return {id,onlyId,terms,phrase};
 }
 function matchStory(c,q){
  if(!q)return {c,rank:0};
  if(q.id&&c.ids.includes(q.id))return {c,rank:0};
  if(q.onlyId||!q.terms.length)return null;
  if(!q.terms.every(t=>t.test(c.meta)||t.test(c.body)))return null;
  const exact=q.phrase.exec(c.body);
  const rank=q.phrase.test(c.title)?1:exact||q.phrase.test(c.meta)?2:3;
  const hit=exact||q.terms.map(t=>t.exec(c.body)).filter(Boolean).sort((a,b)=>b[1].length-a[1].length)[0];
  return {c,rank,hit};
 }

// Both entry points use the same two indexes. Keep the other index lazy.
let storyBodies,cardBodies;
const latestQuery=new WeakMap();
function cardIndexForSearch(){
 if(!cardBodies)cardBodies=loadData('catalogue').then(({cards})=>{
  cards.forEach(indexCard);
  return cards.sort((a,b)=>b.id.localeCompare(a.id));
 }).catch(err=>{cardBodies=null;throw err;});
 return cardBodies;
}
function storyIndexForSearch(){
 if(!storyBodies)storyBodies=loadData('story-text').then(text=>stories.map(s=>{
  const ids=[...(s.cardIds||[]),...(s.referenceIds||[])], title=s.title.replace(/^PEI’s Greatest Postcards [–—-] #\d+ [–—-] /,'');
  return {s,ids,title:foldStory(title),body:foldStory(text[s.slug]||''),
   meta:foldStory([s.title,s.summary,...ids,...(s.topicLabels||s.topics||[])].join(' '))};
 })).catch(err=>{storyBodies=null;throw err;});
 return storyBodies;
}
function matchedStories(index,raw){
 const q=storyQuery(raw);
 return index.map(c=>matchStory(c,q)).filter(Boolean)
  .sort((a,b)=>a.rank-b.rank||b.c.s.updated.localeCompare(a.c.s.updated)||a.c.s.title.localeCompare(b.c.s.title))
  .map(({c})=>({href:U('stories/'+c.s.slug+'/'),title:c.s.title}));
}
function matchedCards(index,raw){
 const q=parseSearch(raw);
 return index.filter(c=>matchesCard(c,q)).sort((a,b)=>Number(b.id===q.id)-Number(a.id===q.id))
  .map(c=>({href:cardURL(c),title:'No. '+c.id+' · '+c.title}));
}
async function otherResults(holder,raw,kind){
 const cards=kind==='card';
 document.body.classList.toggle('searching',!!raw);
 if(latestQuery.get(holder)===raw)return;
 latestQuery.set(holder,raw);
 holder.hidden=true;holder.replaceChildren();
 if(!raw||!parseSearch(raw).parts.length)return;
 const url=new URL(U(cards?'':'stories/'));url.searchParams.set('q',raw);
 if(cards)url.hash='browse';
 const link=(href,title)=>{
  const a=document.createElement('a');a.href=href;a.textContent=title;return a;
 };
 try{
  const index=await (cards?cardIndexForSearch():storyIndexForSearch());
  if(latestQuery.get(holder)!==raw)return;
  const results=cards?matchedCards(index,raw):matchedStories(index,raw);
  if(!results.length)return;
  const label=document.createElement('strong'),list=document.createElement('ul');
  const noun=cards?(results.length===1?'postcard':'postcards'):(results.length===1?'story':'stories');
  label.textContent=results.length.toLocaleString()+' matching '+noun;
  for(const item of results.slice(0,3)){
   const li=document.createElement('li');li.append(link(item.href,item.title));list.append(li);
  }
  holder.append(label,list);
  if(results.length>3)holder.append(link(url.href,'View all matching '+noun+' →'));
 }catch{
  if(latestQuery.get(holder)!==raw)return;
  latestQuery.delete(holder);
  holder.append(link(url.href,'Search '+(cards?'postcards':'stories')+' →'));
 }
 holder.hidden=false;
}
function applyFilters(){
 const val=id=>document.getElementById(id).value;
 const q=activeSearch=parseSearch(val('search').trim().slice(0,200));
 const town=val('town'),topic=val('topic'),publisher=val('publisher'),sort=val('sort');
 filtered=catalogue.cards.filter(c=>(!town||c.location===town)&&(!topic||c.tags.includes(topic))
   &&(!publisher||c.publisher===publisher)&&matchesCard(c,q));
 filtered.sort((a,b)=>{
  if(q.id&&(a.id===q.id||b.id===q.id))return Number(b.id===q.id)-Number(a.id===q.id);
  return sort==='title'?a.title.localeCompare(b.title):sort==='oldest'?a.id.localeCompare(b.id):b.id.localeCompare(a.id);
 });
 document.querySelectorAll('[data-topic]').forEach(b=>b.classList.toggle('active',b.dataset.topic===topic));
 renderResults();otherResults(document.getElementById('matching-stories'),q.raw,'story');
}
function renderResults(){const count=filtered.length;const pages=Math.max(1,Math.ceil(count/36));page=Math.min(pages,Math.max(1,page));document.getElementById('result-count').textContent=`${count.toLocaleString()} ${count===1?'record':'records'}`;document.getElementById('grid').innerHTML=count?filtered.slice((page-1)*36,page*36).map(tile).join(''):'<div class="empty"><h3>No postcards found</h3><p>Try another word or clear the filters.</p></div>';document.getElementById('page-label').textContent=`${page} / ${pages}`;document.getElementById('prev').disabled=page<=1;document.getElementById('next').disabled=page>=pages;const p=new URLSearchParams();for(const id of ['search','town','topic','publisher','sort']){const v=document.getElementById(id).value;if(v&&!(id==='sort'&&v==='newest'))p.set(id==='search'?'q':id,v);}if(page>1)p.set('page',page);history.replaceState(null,'',location.pathname+(p.size?'?'+p:''));}
function relatedCardLinks(card, cards) {
 const links = (card.relatedCards || []).flatMap(({key, note}) => {
  const match = cards.find(candidate => candidate.key === key);
  if (!match || match.key === card.key) return [];
  return [`<li><a href="${cardURL(match)}">No. ${esc(match.id)} · ${esc(match.title)}</a>${note ? `<br><small>${esc(note)}</small>` : ''}</li>`];
 });
 return links.length ? `<h3>Related cards</h3><ul>${links.join('')}</ul>` : '';
}
function detail(key){const c=catalogue.cards.find(c=>c.key===key);if(!c)return fail('This postcard could not be found.');const all=[...c.front,...c.back];const same=catalogue.cards.filter(x=>x.id===c.id&&x.key!==c.key);const related=catalogue.cards.filter(x=>x.key!==c.key&&x.location===c.location).slice(0,4);const connected=stories.filter(s=>s.cardIds.includes(c.id)||s.referenceIds?.includes(c.id));const sorted=[...catalogue.cards].sort((a,b)=>a.id.localeCompare(b.id,undefined,{numeric:true}));const i=sorted.findIndex(x=>x.key===c.key);
 document.querySelector('#main').innerHTML=`<div class="breadcrumb"><a href="${U('')}">Collection</a><span>/</span><a href="${U('?town='+encodeURIComponent(c.location))}">${esc(c.location)}</a><span>/ No. ${esc(c.id)}</span></div><section class="detail"><div><button class="view-image" id="open-image" aria-label="Enlarge postcard image"><img id="card-image" src="${U(all[0].url)}" alt="Front of ${esc(c.title)}"></button><div class="side-buttons">${all.map((im,n)=>`<button data-image="${n}" aria-pressed="${n===0}">${im.side==='front'?'Front':'Back'}${(im.side==='front'?c.front:c.back).length>1?' '+im.ordinal:''}</button>`).join('')}</div><p class="image-note">Select an image to enlarge it. ${!c.back.length?'A back image is not available for this record.':''}</p></div><div><div class="eyebrow">Postcard No. ${esc(c.id)}</div><h1>${esc(c.title)}</h1>${same.length?`<p class="notice">This catalogue ID belongs to more than one record. <a href="${U('?q='+c.id)}">See both records</a>.</p>`:''}<div class="topics">${c.tags.map(t=>`<a class="chip" href="${topicURL(t)}">${esc(t)}</a>`).join('')}</div><dl class="details-list">${[['Location','location'],['Publisher','publisher'],['Publisher no.','publisherId'],['Photographer','photographer'],['Series','series'],['Condition','condition'],...(c.cardType?[['Card type','cardType']]:[]),['Postmark','postmark'],...(c.addressee?[['Addressee','addressee']]:[]),...(c.sender?[['Sender','sender']]:[]),['Inscription','inscription'],...(c.features?[['Features','features']]:[]),...(c.catalogueNotes?[['Catalogue notes','catalogueNotes']]:[])].map(([label,f])=>`<div><dt>${label}</dt><dd>${esc(clean(c[f])||'Not recorded')}</dd></div>`).join('')}</dl>${relatedCardLinks(c, catalogue.cards)}${connected.length?`<h3>${connected.some(s=>s.referenceIds?.includes(c.id))?'Stories and indexes mentioning this card':'Stories featuring this card'}</h3>${connected.map(s=>`<p><a href="${U('stories/'+s.slug+'/')}">${esc(s.title)}</a></p>`).join('')}`:''}</div></section><div class="card-navigation">${i>0?`<a href="${cardURL(sorted[i-1])}">← No. ${esc(sorted[i-1].id)}</a>`:'<span></span>'}<a href="${U('')}">Back to collection</a>${i<sorted.length-1?`<a href="${cardURL(sorted[i+1])}">No. ${esc(sorted[i+1].id)} →</a>`:'<span></span>'}</div>${related.length?`<section class="related"><h2>More from ${esc(c.location)}</h2><div class="grid">${related.map(tile).join('')}</div></section>`:''}<dialog class="lightbox"><div class="lightbox-tools"><button class="zoom-mode" type="button" aria-pressed="false" aria-controls="zoom-stage">View at full size</button><button class="close" type="button">Close ✕</button></div><div class="zoom-stage" id="zoom-stage" tabindex="0" role="region" aria-label="Enlarged postcard"><img alt="Enlarged postcard" id="enlarged"></div><p id="enlarged-label"></p></dialog>`;
 const sideButtons = [...document.querySelectorAll('[data-image]')];
 let current = 0;
 function showSide(index) {
  current = index;
  const image = all[index];
  const scan = document.getElementById('card-image');
  scan.src = U(image.url);
  scan.alt = `${image.side === 'front' ? 'Front' : 'Back'} of ${c.title}`;
  sideButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
 }
 sideButtons.forEach((button, index) => button.onclick = () => showSide(index));
 const reverse = all.findIndex(image => image.side === 'back');
 if (reverse !== -1) {
  sideButtons[reverse].id = 'back';
  const followSideLink = () => {
   if (location.hash === '#back') showSide(reverse);
  };
  followSideLink();
  window.addEventListener('hashchange', followSideLink);
 }
 const dialog=document.querySelector('dialog');const zoom=dialog.querySelector('.zoom-mode'),stage=dialog.querySelector('.zoom-stage');function setZoom(on){stage.classList.toggle('native',on);zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'Fit to screen':'View at full size';stage.scrollTo(0,0);}zoom.onclick=()=>setZoom(zoom.getAttribute('aria-pressed')!=='true');document.getElementById('open-image').onclick=()=>{setZoom(false);document.getElementById('enlarged').src=U(all[current].url);document.getElementById('enlarged-label').textContent=c.title+' · '+all[current].side;dialog.showModal();};dialog.querySelector('.close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
 return c;
}
function storyIndex(){
 const recent=[...stories].sort((a,b)=>(b.updated||'').localeCompare(a.updated||''));
 const thumbnails=new Map(catalogue.cards.flatMap(card=>card.front.filter(image=>image.thumb).map(image=>[image.url,image.thumb])));
 const dateFormat=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric'});
 const entries=recent.map(story=>{
  const href=U('stories/'+story.slug+'/');
  const cover=story.cover||'assets/tunnel-front.jpg';
  const date=(story.updated||'').split('T')[0];
  const updated=date?`<p class="story-date"><time datetime="${esc(date)}">Updated ${dateFormat.format(new Date(date+'T12:00:00'))}</time></p>`:'';
  return `<article class="story-card"><a class="story-cover" href="${href}" tabindex="-1" aria-hidden="true"><img src="${U(thumbnails.get(cover)||cover)}" alt="" loading="lazy" decoding="async"></a><div>${updated}<h2><a href="${href}">${esc(story.title)}</a></h2><p class="story-summary">${esc(story.summary)}</p></div></article>`;
 }).join('');
 document.querySelector('#main').innerHTML=`<section class="story-index"><h1>Stories from the collection.</h1><p class="story-count">${recent.length} stories · Recently added and updated</p><div class="story-grid">${entries}</div></section>`;
}
function storyLinks() {
 const host = document.getElementById('story-cards');
 const story = stories.find(entry => entry.slug === document.body.dataset.story);
 if (!host || !story) return;
 const ids = new Set(story.cardIds);
 const cards = catalogue.cards.filter(card => ids.has(card.id));
 if (!cards.length) return;
 host.innerHTML = `<details class="story-links"${cards.length <= 12 ? ' open' : ''}>
  <summary>Postcards in this story <span>(${cards.length})</span></summary>
  <ul>${cards.map(card => `<li><a href="${cardURL(card)}">No. ${esc(card.id)} · ${esc(card.title)}</a></li>`).join('')}</ul>
 </details>`;
}
function places(){const field=document.querySelector('.place-filter'),input=document.getElementById('place-search'),entries=[...document.querySelectorAll('.place-entry')],status=document.getElementById('place-result');field.hidden=false;const filter=()=>{const q=input.value.toLocaleLowerCase().trim();let count=0;for(const entry of entries){entry.hidden=!entry.dataset.place.toLocaleLowerCase().includes(q);if(!entry.hidden)count++;}status.textContent=count?`${count} ${count===1?'place':'places'}`:'No places found. Try another spelling or clear the search.';};input.addEventListener('input',filter);input.addEventListener('search',filter);filter();}
function fail(message){document.getElementById('main').innerHTML=`<div class="error"><h2>Unable to display this page</h2><p>${esc(message)}</p><a href="${U('')}">Return to the collection</a></div>`;}

const featuredStories = [
 'rivers-of-prince-edward-island',
 'the-tunnel',
 'holmans-of-pei',
 'the-grand-hotels-of-prince-edward-island',
 'the-penny-postcard-before-the-pictures',
 'lighthouse-postcard-map',
];

function storyTeasers(view, card) {
 if (!stories.length) return;
 const active = stories.find(story => story.slug === document.body.dataset.story);
 const outgoing = new Set([...document.querySelectorAll('.story .prose a[href]')].map(link => {
  const url = new URL(link.getAttribute('href'), document.baseURI);
  return url.origin === BASE.origin ? url.pathname.match(/\/stories\/([^/]+)\/?$/)?.[1] : undefined;
 }));
 const activeIds = new Set(active?.cardIds);
 const cardIndex = new Map(catalogue?.cards.map(entry => [entry.id, entry]));
 const contextIds = card ? [card.id] : [...activeIds];
 const contextPlaces = new Set(contextIds.map(id => cardIndex.get(id)?.location).filter(Boolean));
 const contextTags = new Set(contextIds.flatMap(id => cardIndex.get(id)?.tags || []));
 const offset = {stories: 1, places: 2, contact: 3}[view] || 0;
 const featured = [...featuredStories.slice(offset), ...featuredStories.slice(0, offset)];
 const thumbnail = new Map(catalogue?.cards.flatMap(entry => entry.front.map(image => [image.url, image.thumb])));

 function score(story) {
  let shared = 0, places = 0, subjects = 0;
  for (const id of story.cardIds) {
   if (activeIds.has(id)) shared++;
   const entry = cardIndex.get(id);
   if (contextPlaces.has(entry?.location)) places++;
   if (entry?.tags.some(tag => contextTags.has(tag))) subjects++;
  }
  const size = Math.max(1, story.cardIds.length);
  const topics = story.topics?.filter(topic => active?.topics?.includes(topic)).length || 0;
  return (card && story.cardIds.includes(card.id) ? 100 : 0)
   + (outgoing.has(story.slug) ? 16 : 0)
   + 100 * shared / Math.sqrt(size * Math.max(1, activeIds.size))
   + 16 * places / size + 8 * subjects / size + 4 * topics;
 }

 const suggestions = stories
  .filter(story => story.slug !== active?.slug)
  .map(story => ({story, relevance: score(story), featured: featured.indexOf(story.slug)}))
  .sort((a, b) => b.relevance - a.relevance
   || (a.featured === -1 ? featured.length : a.featured) - (b.featured === -1 ? featured.length : b.featured)
   || (b.story.updated || '').localeCompare(a.story.updated || '')
   || a.story.title.localeCompare(b.story.title))
  .slice(0, 3);
 if (!suggestions.length) return;

 const section = document.createElement('section');
 section.className = 'story-teasers';
 section.setAttribute('aria-labelledby', 'story-teasers-heading');
 section.innerHTML = `<div class="story-teasers-heading">
  <h2 id="story-teasers-heading">${active || card ? 'More stories to explore' : 'Stories to explore'}</h2>
  ${view === 'stories' ? '' : `<a href="${U('stories/')}">All stories →</a>`}
 </div><div class="story-teasers-grid">${suggestions.map(({story}) => {
  const cover = story.cover || 'assets/tunnel-front.jpg';
  const image = thumbnail.get(cover) || cover.replace(/^images\/cards\/(.+-front-1\.avif)$/, 'images/thumbs/$1');
  const title = story.title.replace(/^PEI’s Greatest Postcards [–—-] #\d+ [–—-] /, '');
  return `<article class="story-teaser"><a href="${U('stories/'+story.slug+'/')}"><img src="${esc(U(image))}" alt="" loading="lazy" decoding="async"><div><h3>${esc(title)}</h3><p>${esc(story.summary)}</p></div></a></article>`;
 }).join('')}</div>`;
 document.getElementById('footer').before(section);
 document.querySelector('.places-end')?.remove();
}

function formatStoryTables() {
 for (const table of document.querySelectorAll('.story .prose table')) {
  let scroll = table.parentElement;
  if (!['auto', 'scroll'].includes(getComputedStyle(scroll).overflowX)) {
   scroll = document.createElement('div');
   scroll.className = 'story-table-scroll';
   table.before(scroll);
   scroll.append(table);
  }
  const caption = table.caption?.textContent.trim();
  scroll.tabIndex = 0;
  scroll.setAttribute('role', 'region');
  scroll.setAttribute('aria-label', caption || 'Story table');
 }
}

async function loadData(name) {
 const response = await fetch(U(`data/${name}.json`), {cache: 'no-cache'});
 if (!response.ok) throw Error('The collection files could not be loaded. Please try again.');
 return response.json();
}

async function start() {
 shell();
 const view = document.body.dataset.view;
 if (view === 'editor' || view === 'books') return;
 if (view === 'places') places();
 if (view === 'story') formatStoryTables();
 const storyRequest = loadData('stories').catch(() => []);
 const needsCatalogue = ['collection', 'card', 'story'].includes(view);
 let currentCard;
 try {
  if (needsCatalogue) catalogue = await loadData('catalogue');
  stories = await storyRequest;
  if (view === 'collection') {
   catalogue.cards.forEach(indexCard);
   collection();
  } else if (view === 'card') {
   currentCard = detail(document.body.dataset.card);
  } else if (view === 'stories' && !document.getElementById('stories-browser') && stories.length) {
   storyIndex();
  } else if (view === 'story') {
   storyLinks();
  }
 } catch (error) {
  stories = await storyRequest;
  if (['collection', 'card'].includes(view)) {
   const notice = document.createElement('p');
   notice.className = 'error';
   notice.setAttribute('role', 'status');
   notice.textContent = error.message;
   document.getElementById('main').prepend(notice);
  }
 }
 storyTeasers(view, currentCard);
}
start();
