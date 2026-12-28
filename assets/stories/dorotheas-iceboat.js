(()=>{
 document.body.insertAdjacentHTML('beforeend',"<dialog id=\"ice-viewer\" aria-labelledby=\"ice-vtitle\">\n <div class=\"bar\"><div><span id=\"ice-vinfo\"></span><h2 id=\"ice-vtitle\"></h2></div><button id=\"ice-exit\" aria-label=\"Close viewer\" autofocus>Close <span aria-hidden=\"true\">×</span></button></div>\n <div id=\"ice-stage\" tabindex=\"0\" role=\"region\" aria-label=\"Card image, scroll when enlarged\"><img id=\"ice-sheet\" alt=\"\"></div>\n <div class=\"tools\"><button id=\"ice-prev\" aria-label=\"Previous postcard\">←</button><button id=\"ice-flip\">Turn over</button><button id=\"ice-zoom\">Enlarge</button><a id=\"ice-entry\" href=\"#\" target=\"_blank\" rel=\"noopener\">Catalogue</a><button id=\"ice-next\" aria-label=\"Next postcard\">→</button></div>\n</dialog>");
 const info={"1823": {"title": "Striking Board Ice Crossing at the Capes, Prince Edward Island to Mainland", "wr": "2669 S", "credit": "W. Erdley Hyndman"}, "1470": {"title": "Striking Board, Ice Crossing at the Capes from Prince Edward Island to the Mainland.", "wr": "2669 S", "credit": "W. Erdley Hyndman"}, "2310": {"title": "Striking Board Ice. Crossing at the Capes from Prince Edward Island to the Mainland.", "wr": "2669 S", "credit": "W. Erdley Hyndman"}, "3642": {"title": "Striking Board Ice Crossing at the Capes from Prince Edward Island to the Mainland", "wr": "2669 S", "credit": "W. Erdley Hyndman"}, "3369": {"title": "“Str. Empress” En Route Prince Edward Island to Mainland", "wr": "2780 C", "credit": ""}, "3648": {"title": "Sailing Near Holman Island Summerside, P.E.I.", "wr": "1691 C", "credit": ""}, "1067": {"title": "Fisherman’s Paradise Dunk River, P.E.I.", "wr": "1851 S", "credit": "W. Cumming"}, "1055": {"title": "Fishermans’ Paradise. Dunk River, P.E.I.", "wr": "S1851", "credit": "W. Cumming"}, "2056": {"title": "Fisherman’s Paradise Dunk River, P.E.I.", "wr": "1851 A", "credit": "W. Cumming"}, "1697": {"title": "Fisherman’s Paradise Dunk River, P.E.I.", "wr": "1851", "credit": "W. Cumming"}, "2375": {"title": "Fisherman’s Paradise Dunk River, P.E.I.", "wr": "1851", "credit": "W. Cumming"}, "4016": {"title": "Gathering Shells Prince Edward Island", "wr": "1853", "credit": "W. S. Louson"}, "3351": {"title": "Hillsborough Bridge, Charlottetown", "wr": "3828", "credit": ""}, "2575": {"title": "MacDonald’s Mill Stream Montague, P.E.I.", "wr": "2446", "credit": ""}, "4588": {"title": "Greetings from Alberton", "wr": "3329", "credit": ""}, "3355": {"title": "Post Office, Summerside, P.E.I.", "wr": "518", "credit": ""}, "1266": {"title": "Market Building, Charlottetown, P.E.I.", "wr": "937", "credit": ""}, "3353": {"title": "Methodist Church, Summerside, P.E.I.", "wr": "6372", "credit": ""}, "4344": {"title": "Presbyterian Church, Summerside, P.E.I.", "wr": "6373", "credit": ""}, "3354": {"title": "Christian Church, Summerside, P.E.I.", "wr": "6374", "credit": ""}, "2810": {"title": "Baptist Church, Summerside, P.E.I.", "wr": "6375", "credit": ""}, "2806": {"title": "St. Mary’s Episcopal Church, Summerside, P.E.I.", "wr": "6376", "credit": ""}, "1315": {"title": "Beautiful Montrose Near Alberton, P.E.I.", "wr": "4482", "credit": ""}, "0690": {"title": "Beautiful Montrose Near Alberton, P.E.I.", "wr": "4482", "credit": ""}, "3818": {"title": "Beautiful Montrose Near Alberton, P.E.I.", "wr": "4482", "credit": ""}, "1914": {"title": "Striking Board Ice Crossing at the Capes from Prince Edward Island to the Mainland", "wr": "2669", "credit": "W. Erdley Hyndman"}, "4424": {"title": "Striking Board Ice Crossing at the Capes from Prince Edward Island to the Mainland.", "wr": "2669 A", "credit": "W. Erdley Hyndman"}, "1270": {"title": "Entrance to Government House Charlottetown, P.E.I.", "wr": "1821 T", "credit": "W. S. Louson"}, "3370": {"title": "S.S. “Stanley” Ice-Bound Winter Service, Pictou, N.S. to Georgetown, P.E.I.", "wr": "1451 T", "credit": ""}, "3408": {"title": "Sweet Contentment Prince Edward Island", "wr": "2289 O", "credit": "W. S. Louson"}, "3077": {"title": "Sweet Contentment Prince Edward Island", "wr": "2289 O", "credit": "W. S. Louson"}, "3205": {"title": "Glimpse of Murray Harbor, South. Prince Edward Island.", "wr": "5245", "credit": "W. S. Louson"}, "3491": {"title": "Scene Near Eldon, Prince Edward Island.", "wr": "5249", "credit": "W. S. Louson"}, "4694": {"title": "Orwell Cove, Prince Edward Island.", "wr": "5255", "credit": "W. S. Louson"}};
 const scans={"dna-ice-scan-1": ["1823", "front"], "dna-ice-scan-2": ["1823", "back"], "dna-ice-scan-3": ["1470", "front"], "dna-ice-scan-4": ["1470", "front"], "dna-ice-scan-5": ["1470", "back"], "dna-ice-scan-6": ["1470", "back"], "dna-ice-scan-7": ["2310", "front"], "dna-ice-scan-8": ["2310", "front"], "dna-ice-scan-9": ["2310", "back"], "dna-ice-scan-10": ["2310", "back"], "dna-ice-scan-11": ["3642", "front"], "dna-ice-scan-12": ["3642", "front"], "dna-ice-scan-13": ["3642", "back"], "dna-ice-scan-14": ["3642", "back"], "dna-ice-scan-15": ["1823", "front"], "dna-ice-scan-16": ["1823", "front"], "dna-ice-scan-17": ["1823", "back"], "dna-ice-scan-18": ["1823", "back"], "dna-ice-scan-19": ["3369", "front"], "dna-ice-scan-20": ["3369", "front"], "dna-ice-scan-21": ["3369", "back"], "dna-ice-scan-22": ["3648", "front"], "dna-ice-scan-23": ["3648", "front"], "dna-ice-scan-24": ["3648", "back"], "dna-ice-scan-25": ["1067", "front"], "dna-ice-scan-26": ["1055", "front"], "dna-ice-scan-27": ["1055", "back"], "dna-ice-scan-28": ["1067", "front"], "dna-ice-scan-29": ["1067", "back"], "dna-ice-scan-30": ["2056", "front"], "dna-ice-scan-31": ["2056", "back"], "dna-ice-scan-32": ["2056", "back"], "dna-ice-scan-33": ["1697", "front"], "dna-ice-scan-34": ["1697", "back"], "dna-ice-scan-35": ["1697", "back"], "dna-ice-scan-36": ["2375", "front"], "dna-ice-scan-37": ["2375", "back"], "dna-ice-scan-38": ["2375", "back"], "dna-ice-scan-39": ["2310", "back"], "dna-ice-scan-40": ["3369", "back"], "dna-ice-scan-41": ["4016", "back"], "dna-ice-scan-42": ["3351", "back"], "dna-ice-scan-43": ["2575", "back"], "dna-ice-scan-44": ["4588", "back"], "dna-ice-scan-45": ["3355", "back"], "dna-ice-scan-46": ["1266", "back"], "dna-ice-scan-47": ["3353", "front"], "dna-ice-scan-48": ["3353", "front"], "dna-ice-scan-49": ["3353", "back"], "dna-ice-scan-50": ["4344", "front"], "dna-ice-scan-51": ["4344", "front"], "dna-ice-scan-52": ["4344", "back"], "dna-ice-scan-53": ["3354", "front"], "dna-ice-scan-54": ["3354", "front"], "dna-ice-scan-55": ["3354", "back"], "dna-ice-scan-56": ["2810", "front"], "dna-ice-scan-57": ["2810", "front"], "dna-ice-scan-58": ["2810", "back"], "dna-ice-scan-59": ["2806", "front"], "dna-ice-scan-60": ["2806", "front"], "dna-ice-scan-61": ["2806", "back"], "dna-ice-scan-62": ["1315", "front"], "dna-ice-scan-63": ["1315", "front"], "dna-ice-scan-64": ["1315", "back"], "dna-ice-scan-65": ["0690", "front"], "dna-ice-scan-66": ["0690", "front"], "dna-ice-scan-67": ["0690", "back"], "dna-ice-scan-68": ["3818", "front"], "dna-ice-scan-69": ["3818", "front"], "dna-ice-scan-70": ["3818", "back"], "dna-ice-scan-71": ["1914", "front"], "dna-ice-scan-72": ["1914", "back"], "dna-ice-scan-73": ["4424", "front"], "dna-ice-scan-74": ["4424", "back"], "dna-ice-scan-75": ["1823", "back"], "dna-ice-scan-76": ["1270", "front"], "dna-ice-scan-77": ["1270", "front"], "dna-ice-scan-78": ["1270", "back"], "dna-ice-scan-79": ["3370", "front"], "dna-ice-scan-80": ["3370", "front"], "dna-ice-scan-81": ["3370", "back"], "dna-ice-scan-82": ["3408", "front"], "dna-ice-scan-83": ["3408", "back"], "dna-ice-scan-84": ["3077", "front"], "dna-ice-scan-85": ["3077", "back"], "dna-ice-scan-86": ["3205", "front"], "dna-ice-scan-87": ["3205", "back"], "dna-ice-scan-88": ["3491", "front"], "dna-ice-scan-89": ["3491", "back"], "dna-ice-scan-90": ["4694", "front"], "dna-ice-scan-91": ["4694", "back"]};
 const order=["1823", "1470", "2310", "3642", "3369", "3648", "1067", "1055", "2056", "1697", "2375", "4016", "3351", "2575", "4588", "3355", "1266", "3353", "4344", "3354", "2810", "2806", "1315", "0690", "3818", "1914", "4424", "1270", "3370", "3408", "3077", "3205", "3491", "4694"];
 const $=id=>document.getElementById(id);
 const viewer=$('ice-viewer'),stage=$('ice-stage'),sheet=$('ice-sheet');
 let active,side,large=false;
 function zoom(on){
    large=on;
    stage.classList.toggle('enlarged',on);
    $('ice-zoom').textContent=on?'Fit':'Enlarge';
    $('ice-zoom').setAttribute('aria-pressed',String(on));
    stage.scrollTop=stage.scrollLeft=0;
 }
 function show(i,view){
   active=i;side=view;
   const c=info[i];
   sheet.src='../../images/cards/'+i+'-'+view+'-1.avif';
   sheet.alt=c.title+' · '+view+' · '+i;
   $('ice-vinfo').textContent='W&R '+c.wr+'  ·  '+i+'  ·  '+view+(c.credit?'  ·  '+c.credit:'');
   $('ice-vtitle').textContent=c.title;
   $('ice-flip').textContent=view==='front'?'See back':'See front';
   $('ice-entry').href='../../cards/'+i+'/';
   zoom(false);
 }
 function step(n){show(order[(order.indexOf(active)+n+order.length)%order.length],side)}
 function turn(){show(active,side==='front'?'back':'front')}
 document.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   let b=e.target.closest('a[id^=dna-ice-scan-]');
   if(!b)return;
   e.preventDefault();
   show(...scans[b.id]);
   viewer.showModal();
   document.documentElement.classList.add('ice-locked');
 });
 viewer.addEventListener('close',()=>{document.documentElement.classList.remove('ice-locked')});
 $('ice-exit').onclick=()=>viewer.close();
 viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
 $('ice-prev').onclick=()=>step(-1); $('ice-next').onclick=()=>step(1);
 $('ice-flip').onclick=turn;
 $('ice-zoom').onclick=()=>zoom(!large);
 sheet.onclick=e=>{
   if(large){zoom(false);return}
   const box=sheet.getBoundingClientRect();
   const fx=(e.clientX-box.left)/box.width, fy=(e.clientY-box.top)/box.height;
   zoom(true);
   stage.scrollLeft=sheet.offsetLeft+sheet.clientWidth*fx-stage.clientWidth/2;
   stage.scrollTop=sheet.offsetTop+sheet.clientHeight*fy-stage.clientHeight/2;
 };
 viewer.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey)return;
   if(e.key==='ArrowRight'&&!large)step(1);
   else if(e.key==='ArrowLeft'&&!large)step(-1);
   else if(e.key.toLowerCase()==='f')turn();
   else return;
   e.preventDefault();
 });
})();
