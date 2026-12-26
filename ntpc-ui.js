/* NTPC catalogue and past-paper reader. Source files open only on request. */
(function(N,source){
'use strict';
const {chapters,topics,fields}=N, {index,dict}=source, map=new Map(topics.map(t=>[t.id,t]));
const list=Array.from({length:index.length},(_,p)=>Array.from({length:100},(_,i)=>{
 const [date,url,lo,hi,pages,keys,tags]=index[p],n=i+1,page=pages.charCodeAt(i)-65;
 const ref={p,n,page,date,url:url+'#page='+page,subject:n<lo?1:n>hi?0:2,key:keys[i],topic:dict[tags.charCodeAt(i)-65]};
 if(ref.key!=='-')map.get(ref.topic)?.refs.push(ref);
 return ref
}));
for(const t of N.historyUnits){
 t.refs=t.past.map(([p,n])=>list[p]?.[n-1]).filter(r=>r&&r.key!=='-')
}
const returnPath=t=>t.era?'history/'+t.id:['ancient','medieval','modern'].includes(t.id)?'history/'+t.id:t.chapter;
const base='#/ntpc', count=topics.length, sets=['Reasoning','General Awareness','Maths'], code=['reasoning','ga','maths'];
const shapes={triangle:'M7 49L34 8L60 49Z M34 8V49',square:'M12 9H53V50H12Z M12 9L53 50',rectangle:'M4 13H60V47H4Z M4 13L60 47',parallelogram:'M17 13H61L47 47H3Z M17 13V47',rhombus:'M3 30L32 6L61 30L32 54Z M3 30H61 M32 6V54',trapezium:'M18 13H48L61 48H3Z M18 13V48',circle:'M32 30H55 M55 30A23 23 0 1 1 9 30A23 23 0 1 1 55 30',sector:'M10 48V8A40 40 0 0 1 50 48Z'};
const icon=id=>`<svg class="rr-shape" viewBox="0 0 64 60" aria-hidden="true"><path d="${shapes[id]}" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round" fill="currentColor" fill-opacity=".1"/></svg>`;
const glyph=['△','◇','09','÷','∶','%','₹','◷','↗','∑','x²','∠','θ','…','AB','↳','▦','∩','⌛','§','◎','₹','⚛','⌘','♬','✦','◷','Aa','§','★','♧'];
const label=(id)=>window.CGL_DATA.catalog.find(t=>t.id===id);

const older={"clock":["https://testbook.com/question-answer/consider-4th-march-to-be-a-wednesday-in-2018-what--627e58738ffe42c0563c0a3b","15 Mar 2021 Shift 1"],"units":["https://testbook.com/question-answer/the-digit-in-the-units-place-of-the-product-6--62712b0da22496202e29b799","22 Feb 2021 Shift 2"],"graph":["https://testbook.com/question-answer/the-bar-graph-given-below-shows-that-sale-of-wirel--628375ff6d0c273597cc0605/amp","8 April 2021 Shift 2"],"jumble":["https://testbook.com/question-answer/letters-of-a-word-are-jumbled-and-each-letter-has--616e647f2d9d183bccfe392e","8 Jan 2021 Shift 1"],"actions":["https://testbook.com/question-answer/read-the-given-statement-and-courses-of-action-car--62780ba2d3ab17fa3390804d","7 Mar 2021 Shift 1"]};
const olderLink=t=>{
 const [url,d]=older[t.id]||[];
 return url?`<a class="rr-btn text" title="Testbook · ${d}" href="${url}" target="_blank" rel="noopener noreferrer">2021 PYQ ↗</a>`:'<small>No tagged PYQs</small>'
};
const adapted=new Map();
for(const id of [N.planes,map.get('current').full,...N.historyUnits.filter(t=>t.pyqCount).map(t=>t.full)]){
 for(const q of window.CGL_DATA.getQuestions(label(id)))if(q.source)adapted.set(q.source.join('-'),q)
}

const launch=(id,txt,style='')=>`<button class="rr-btn ${style}" data-start-rr="${id}">${txt}</button>`;
const link=(path,txt,style='')=>`<a class="rr-btn ${style}" href="${base}/${path}">${txt}</a>`;
const srcLink=r=>`<a class="rr-paperlink" href="${r.url}" target="_blank" rel="noopener noreferrer">airGurukul · ${r.date} · Q${r.n} · p. ${r.page} ↗</a>`;
N.sourceLabel=q=>q.externalSource?q.externalSource[1]:q.source&&list[q.source[0]]?.[q.source[1]-1]?.date||'';
N.cite=q=>q.externalSource?`<a class="rr-paperlink" href="${q.externalSource[0]}" target="_blank" rel="noopener noreferrer">Testbook · ${q.externalSource[1]} ↗</a>`:q.source&&Array.isArray(q.source)&&list[q.source[0]]?.[q.source[1]-1]?srcLink(list[q.source[0]][q.source[1]-1]):'';
N.hero=(dashboard=false)=>`<section class="rr-hero">
 <div><div class="rr-over"><i></i> RRB NTPC &nbsp; / &nbsp; GRADUATE CBT 1</div>
 <h2>${dashboard?'Your NTPC practice hub':'Which topic is next?'}</h2>
 <p>${count} topics · 32 questions each · ${index.length} shift papers</p>
 <div class="rr-actions">${dashboard?link('maths','Explore NTPC →','light'):launch(N.mock,'Start 90 min mock →','light')}
 ${link('formulas','∑ Maths formulas','glass')}${link('maps','GS mind maps','glass')}${link('papers','Past papers ↗','glass')}</div></div></section>`;
N.report=(r,qs)=>{
 const unique=new Map();
 qs.forEach((q,i)=>{
 const t=unique.get(q.topic)||{total:0,wrong:0,skip:0,slow:0};
 t.total++;if(r.answers[i]==null)t.skip++;else if(r.answers[i]!==q.answer)t.wrong++;else if((r.qTimes?.[i]||0)>[50,24,80][window.CGL_DATA.subjects.indexOf(q.subject)])t.slow++;
 unique.set(q.topic,t)
 });
 return `<div class="rr-review"><b>Where to spend your next 10 minutes</b><p>Review errors first. Slow answers are correct but took over 80s in Maths, 50s in Reasoning or 24s in GA.</p>${[...unique].sort((a,b)=>weight(b[1])-weight(a[1])).slice(0,4).map(([name,o])=>{const t=topics.find(t=>t.name===name);return `<a href="${base}/${t?returnPath(t):''}"><b>${name}</b><span>${o.wrong} wrong · ${o.skip} skipped · ${o.slow} slow ↗</span></a>`}).join('')}</div>`;
 function weight(o){return 3*o.wrong+2*o.skip+o.slow}
};
N.render=function({shell,data,intro,save}){
 const [, ,slug,sub,pos]=location.hash.split('/'),chapter=chapters.find(c=>c.id===slug),subject=chapter?.subject??(code.includes(slug)?code.indexOf(slug):2);
 const old=id=>data.history.find(r=>r.testId===id);
 const stat=t=>data.drafts[t.full]?'Resume':old(t.full)?old(t.full).score+'/'+label(t.full).questionCount:label(t.full).questionCount+' Q';
 function page(body,title='NTPC practice',hint='Choose a chapter, practise a topic or open a previous paper.'){
  shell(`<div class="rr">${body}</div>`,title,hint);
  document.querySelectorAll('[data-start-rr]').forEach(b=>b.onclick=()=>intro(b.dataset.startRr));
  window.scrollTo(0,0)
 }
 const nav=(name,back,where='Topics')=>`<div class="rr-line"><a href="${base}/${back}">← ${where}</a><span>${name}</span></div>`;
 if(slug==='maps'&&N.openMindMap){N.openMindMap({page,data},sub,pos);return}
 if(slug==='formulas'&&N.formulas){N.formulas({page,data,save},sub);return}
 if(slug==='papers'){
  const years=['2026','2025'];
  page(nav('71 shifts','maths')+`<div class="rr-tip">Open a shift to check your answers against the publisher’s key. The original bilingual PDFs are hosted by airGurukul. Bonus items have no answer check.</div>`+years.map(year=>`<h2>${year}</h2><div class="rr-grid">${index.map(([date],p)=>date.includes(year)?`<a class="rr-block" href="${base}/paper/${p}/1"><b>${date.replace(' · S',' · Shift ')}</b><small>100 questions · View paper →</small></a>`:'').join('')}</div>`).join(''),'Previous-year papers','RRB NTPC Graduate CBT 1 · Publisher copies, not official RRB answer keys.');return
 }
 if(slug==='paper'||slug==='matches'){
  const t=slug==='matches'?map.get(sub):null,all=t?.refs||(slug==='paper'?list[Number(sub)]:null);
  if(!all?.length){location.replace(base);return}
  const i=Math.min(Math.max(1,parseInt(pos)||1),all.length)-1,r=all[i],item=adapted.get(r.p+'-'+r.n),path=slug+'/'+sub+'/',opts='ABCD'.split('');
  page(nav((i+1)+' of '+all.length,t?returnPath(t):'papers',t?t.name:'All papers')+`<section class="rr-reader">
   <div class="rr-line"><div><b>${r.date} · Q${r.n}</b><p>${fields[r.subject]} · page ${r.page}</p></div>
   <select id="rr-pick" aria-label="Select a source question">${all.map((q,j)=>`<option value="${j+1}" ${i===j?'selected':''}>${t?q.date:sets[q.subject]} · Q${q.n}</option>`).join('')}</select></div>
   <div class="rr-actions">${i?link(path+i,'← Prev','quiet'):''}${i+1<all.length?link(path+(i+2),'Next →'):link(t?returnPath(t):'papers','Finish ✓')}</div>
   <div class="rr-source"><div><b>Original · Q${r.n} on page ${r.page}</b><p>airGurukul · ${r.date} · Bilingual PDF</p></div><a class="rr-btn" href="${r.url}" target="_blank" rel="noopener noreferrer">Open paper ↗</a></div>
   ${item?`<div class="rr-inline"><span class="tag">Adapted PYQ · New choices</span><h3>${item.question}</h3><div class="rr-actions">${item.options.map((x,k)=>`<button class="rr-btn quiet" data-adapted="${k}">${x}</button>`).join('')}</div><div id="rr-why" aria-live="polite"></div></div><details><summary>Original paper’s key · choices may differ</summary><p>Q${r.n} · ${r.key}</p></details>`:r.key==='-'?'<b>Bonus item · No answer check</b>':`<p class="rr-tip">Read question ${r.n} in the paper, then return here to check your answer. If the PDF opens on its cover, jump to page ${r.page}.</p><div class="rr-actions" id="rr-answers"><b>Your choice</b>${opts.map(x=>`<button class="rr-btn quiet" data-rr-option="${x}">${x}</button>`).join('')}<button class="rr-btn quiet" data-rr-option="?">Reveal key</button></div><div id="rr-feedback" aria-live="polite"></div>`}</section>`,
   t?t.name+' · PYQ matches':'Paper reader',t?.era?'Open the linked shift paper at the indicated question.':t?'Automatic topic matches may include related concepts. Check the original wording in the PDF.':'Original question numbers and the publisher’s answer key.');
  document.getElementById('rr-pick').onchange=e=>location.hash=base+'/'+path+e.target.value;
  document.querySelectorAll('[data-adapted]').forEach(b=>b.onclick=()=>{
    document.getElementById('rr-why').textContent=(Number(b.dataset.adapted)===item.answer?'Correct. ':'Review the method. ')+item.explanation;
    document.querySelectorAll('[data-adapted]').forEach(x=>x.classList.toggle('right',Number(x.dataset.adapted)===item.answer))
  });
  document.querySelectorAll('[data-rr-option]').forEach(b=>b.onclick=()=>{
   const v=b.dataset.rrOption;document.getElementById('rr-feedback').textContent=(v==='?'?'':v===r.key?'Correct. ':'You chose '+v+'. ')+'Publisher’s answer is '+r.key+' for Q'+r.n+'.';
   document.querySelectorAll('[data-rr-option]').forEach(x=>x.classList.toggle('right',x.dataset.rrOption===r.key))
  });return
 }
 const pastLink=t=>t.refs.length?link('matches/'+t.id+'/1',t.refs.length+(t.refs.length===1?' PYQ match':' PYQ matches'),'text'):
  t.external?`<a class="rr-btn text" href="${t.external[0]}" target="_blank" rel="noopener noreferrer" title="Testbook · ${t.external[1]}">${t.external[1].match(/20[0-9]{2}/)[0]} PYQ ↗</a>`:olderLink(t);
 const mind=t=>`<a class="gs-topic-link" href="${base}/maps/${t.id}" aria-label="Mind map for ${t.name}">Mind map</a>`;
 const card=t=>`<div class="rr-topic" id="rr-${t.id}">
   <div class="rr-topic-name">${shapes[t.id]?icon(t.id):''}<div><b>${t.name}</b>${t.subject===2?` <a class="fm-link" href="#/ntpc/formulas/${t.id}" aria-label="Formulas for ${t.name}">ƒx</a>`:t.subject===1?mind(t):''}<small>${t.id==='current'?'Adapted PYQs':'Extra practice'} · ${label(t.full).minutes} min</small></div></div>
   <div class="rr-actions">${pastLink(t)}
   ${launch(t.fast,data.drafts[t.fast]?'Resume 10':'Sprint 10','quiet')}${launch(t.full,stat(t)+' →')}</div></div>`;
 if(slug==='history'&&N.historyUnits.length){
  const eras=chapter.topics, focused=N.historyUnits.find(t=>t.id===sub);
  const era=eras.find(t=>t.id===(focused?.era||sub))||eras[0];
  const units=N.historyUnits.filter(t=>t.era===era.id);
  const shown=focused?[focused]:units;
  const quick={ancient:['ivc','maurya','gupta'],medieval:['sultanate','mughal','maratha'],modern:['revolt','gandhi','revolution']};
  const short={ivc:'IVC',maurya:'Mauryas',gupta:'Guptas',sultanate:'Delhi Sultanate',mughal:'Mughals',maratha:'Marathas',revolt:'1857',gandhi:'Gandhi',revolution:'INA'};
  const legacy=t=>[t.legacyFull,t.legacyFast].filter(id=>id&&data.drafts[id]).map(id=>launch(id,'Resume earlier '+label(id).questionCount+' Q','quiet')).join('');
  const row=t=>`<article class="rr-topic">
   <div class="rr-topic-name"><span class="hh-number">${String(units.indexOf(t)+1).padStart(2,'0')}</span>
   <div><b>${t.name}</b>${mind(t)}<small>${t.focus}</small><small><b>${t.pyqCount||0} adapted PYQs</b> + ${t.practiceCount||32} extra practice</small></div></div>
   <div class="rr-actions">${pastLink(t)}
    ${launch(t.fast,data.drafts[t.fast]?'Resume 10':'Sprint 10','quiet')}${launch(t.full,stat(t)+' →')}${legacy(t)}
   </div></article>`;
  const completed=units.filter(t=>old(t.full)||old(t.fast)||old(t.legacyFull)||old(t.legacyFast)).length;
  page(`<div class="hh">
   <div class="rr-line"><a href="${base}/ga">← General Awareness</a>
    <div class="rr-actions">${link('maps/'+(focused||era).id,'Mind map','quiet')}${link('papers','All shifts ↗','text')}${launch(chapter.test,(data.drafts[chapter.test]?'Resume':'Mixed')+' 30')}</div></div>
   <nav class="rr-tabs" aria-label="History periods">${eras.map(e=>`<a class="${e===era?'active':''}" href="${base}/history/${e.id}" ${e===era?'aria-current="page"':''}>${e.name} <span>${N.historyUnits.filter(t=>t.era===e.id).length}</span></a>`).join('')}</nav>
   <div class="rr-line"><h2>${focused?'Topic drill':era.name+' drills'}</h2>
    <div class="hh-jump">${focused?link('history/'+era.id,'← All '+units.length+' topics','quiet'):quick[era.id].map(id=>link('history/'+id,short[id],'quiet')).join('')}</div></div>
   <div class="rr-list">${shown.map(row).join('')}</div>
   <div class="rr-line"><h2>Mixed revision</h2><span>${completed} of ${units.length} topics practised</span></div>
   <div class="rr-list">${card(era)}</div>
   <p class="rr-tip">PYQs are included directly in each timed topic set. Sprint 10 prioritises PYQs. Review answers to open the original shift. Earlier saved attempts remain available under Previous Attempts. Mixed 30 covers all three periods.</p>
  </div>`,chapter.name,'PYQs + extra practice · timed topic drills · +1 correct, −⅓ wrong, 0 skipped');
  return
 }
 if(chapter){
  const isPlane=slug==='plane';
  page(nav(chapter.topics.length+' topics',code[subject],fields[subject])+`<section class="rr-focus">
   <div><div class="rr-over">${isPlane?'FROM THE SHIFT PAPERS':'CHAPTER TEST'}</div><h2>${isPlane?'16 adapted PYQs':'Mixed set · 30 questions'}</h2><p>${isPlane?'Reworded problems with step-by-step solutions and links to the original pages.':slug==='news'?'Reworded 2025 events tested in 2026.':'Extra practice across this chapter, with a timer and answer review.'}</p></div><div class="rr-actions">${isPlane?launch(N.planes,'Try PYQs →'):''}${launch(chapter.test,'Mixed 30',isPlane?'quiet':'')}</div></section>
   <div class="rr-line"><h2>Topic drills</h2><div class="rr-actions">${subject===1?link('maps/'+chapter.topics[0].id,'Mind maps','quiet'):''}${subject===2?link('formulas/sheet/'+chapter.id,'Chapter formulas','quiet'):''}${link('papers','All shifts ↗','text')}</div></div><div class="rr-list">${chapter.topics.map(card).join('')}</div>
   <p class="rr-tip">Sprint uses 10 questions from the 32-question set. PYQ matches open the original shift paper. Topics are tagged automatically and may overlap. Links marked 2021 PYQ open an earlier question on Testbook.</p>`,chapter.name,'+1 correct · −⅓ incorrect · Skip for zero. You can change your answer before submission.');return
 }
 const resume=Object.keys(data.drafts).reverse().map(label).find(t=>t?.type==='ntpc');
 page(N.hero()+`${resume?`<div class="rr-line rr-resume"><b>${resume.name}</b>${launch(resume.id,'Resume →')}</div>`:''}
 <div class="rr-tools"><div class="rr-tabs">${[2,0,1].map(s=>`<a href="${base}/${code[s]}" class="${s===subject?'active':''}">${sets[s]}</a>`).join('')}</div>
 <input type="search" placeholder="Search all topics" id="rr-search" aria-label="Search all NTPC topics"></div>
 <div id="rr-found"></div><div id="rr-default"><div class="rr-line"><h2>${fields[subject]}</h2><div class="rr-actions">${subject===1?link('maps','GS mind maps'):''}<span>${topics.filter(t=>t.subject===subject).length} topics</span>${launch(N.sections[subject],(data.drafts[N.sections[subject]]?"Resume":"Section drill")+" · "+(subject===1?40:30)+" Q →","quiet")}</div></div>
 <div class="rr-grid">${chapters.map((c,j)=>{
  if(c.subject!==subject)return '';
  const history=c.id==='history'&&N.historyUnits.length,rows=history?[...N.historyUnits,...c.topics]:c.topics;
  const done=rows.filter(t=>old(t.full)||old(t.fast)||old(t.legacyFull)||old(t.legacyFast)).length;
  return `<a href="${base}/${c.id}" class="rr-block rr-c${j%4}"><div class="rr-line"><span class="rr-icon">${glyph[j]}</span><small>${history?history+' topics + 3 mixed sets':rows.length+' topics'} &nbsp; ↗</small></div><b>${c.name}</b><p>${c.topics.map(t=>t.name).join(' · ')}</p>${done?`<small>${done} / ${rows.length} practised</small>`:''}</a>`
 }).join('')}</div></div><p class="rr-tip">Extra practice uses original problems, including variations on the same method. Adapted PYQs have source links. Past papers open third-party PDFs and use the publisher’s keys.</p>`);
 const search=document.getElementById('rr-search');
 search.oninput=()=>{
  let s=search.value.trim().toLowerCase();const result=document.getElementById('rr-found');
  document.getElementById('rr-default').hidden=!!s;
  const hits=s?topics.filter(t=>(t.name+' '+t.id+' '+(t.focus||'')+' '+(t.era||'')+' '+fields[t.subject]+' '+chapters.find(c=>c.id===t.chapter).name).toLowerCase().includes(s)):[];
  result.innerHTML=s?`<div class="rr-line"><h2>Matching topics</h2><span>${hits.length} results</span></div><div class="rr-list">${hits.map(card).join('')||'<p class="rr-tip">Try “triangle”, “number” or “coding”.</p>'}</div>`:'';
  result.querySelectorAll('[data-start-rr]').forEach(b=>b.onclick=()=>intro(b.dataset.startRr))
 }
};
})(window.NTPC,window.RRB_INDEX);