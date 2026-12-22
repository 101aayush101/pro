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
const base='#/ntpc', count=topics.length, sets=['Reasoning','General Awareness','Maths'], code=['logic','ga','maths'];
const shapes={triangle:'M7 49L34 8L60 49Z M34 8V49',square:'M12 9H53V50H12Z M12 9L53 50',rectangle:'M4 13H60V47H4Z M4 13L60 47',parallelogram:'M17 13H61L47 47H3Z M17 13V47',rhombus:'M3 30L32 6L61 30L32 54Z M3 30H61 M32 6V54',trapezium:'M18 13H48L61 48H3Z M18 13V48',circle:'M32 30H55 M55 30A23 23 0 1 1 9 30A23 23 0 1 1 55 30',sector:'M10 48V8A40 40 0 0 1 50 48Z'};
const icon=id=>`<svg class="rr-shape" viewBox="0 0 64 60" aria-hidden="true"><path d="${shapes[id]}" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round" fill="currentColor" fill-opacity=".1"/></svg>`;
const glyph=['△','◇','09','÷','∶','%','₹','◷','↗','∑','x²','∠','θ','…','AB','↳','▦','∩','⌛','§','◎','₹','⚛','⌘','♬','✦','◷'];
const label=(id)=>window.CGL_DATA.catalog.find(t=>t.id===id);
const launch=(id,txt,style='')=>`<button class="rr-btn ${style}" data-start-rr="${id}">${txt}</button>`;
const link=(path,txt,style='')=>`<a class="rr-btn ${style}" href="${base}/${path}">${txt}</a>`;
const srcLink=r=>`<a class="rr-paperlink" href="${r.url}" target="_blank" rel="noopener noreferrer">airGurukul · ${r.date} · Q${r.n} · p. ${r.page} ↗</a>`;
N.cite=q=>q.source&&Array.isArray(q.source)&&list[q.source[0]]?.[q.source[1]-1]?srcLink(list[q.source[0]][q.source[1]-1]):'';
N.hero=(dashboard=false)=>`<section class="rr-hero">
 <div><div class="rr-over"><i></i> RRB NTPC &nbsp; / &nbsp; GRADUATE CBT 1</div>
 <h2>${dashboard?'Your NTPC practice hub':'Which topic is next?'}</h2>
 <p>${count} topics · 32 questions each · ${index.length} shift papers</p>
 <div class="rr-actions">${dashboard?link('maths','Explore NTPC →','light'):launch(N.mock,'Start 90 min mock →','light')}
 ${link('papers','Past papers ↗','glass')}</div></div></section>`;
N.report=(r,qs)=>{
 const unique=new Map();
 qs.forEach((q,i)=>{
 const t=unique.get(q.topic)||{total:0,wrong:0,skip:0,slow:0};
 t.total++;if(r.answers[i]==null)t.skip++;else if(r.answers[i]!==q.answer)t.wrong++;else if((r.qTimes?.[i]||0)>[50,24,80][window.CGL_DATA.subjects.indexOf(q.subject)])t.slow++;
 unique.set(q.topic,t)
 });
 return `<div class="rr-review"><b>Where to spend your next 10 minutes</b><p>Review errors first. Slow answers are correct but took over 80s in Maths, 50s in Reasoning or 24s in GA.</p>${[...unique].sort((a,b)=>weight(b[1])-weight(a[1])).slice(0,4).map(([name,o])=>{const t=topics.find(t=>t.name===name);return `<a href="${base}/${t?.chapter||''}"><b>${name}</b><span>${o.wrong} wrong · ${o.skip} skipped · ${o.slow} slow ↗</span></a>`}).join('')}</div>`;
 function weight(o){return 3*o.wrong+2*o.skip+o.slow}
};
N.render=function({shell,data,intro}){
 const [, ,slug,sub,pos]=location.hash.split('/'),chapter=chapters.find(c=>c.id===slug),subject=chapter?.subject??(code.includes(slug)?code.indexOf(slug):2);
 const old=id=>data.history.find(r=>r.testId===id);
 const stat=t=>data.drafts[t.full]?'Resume':old(t.full)?old(t.full).score+'/32':'32 Q';
 function page(body,title='NTPC practice',hint='Choose a chapter, practise a topic or open a previous paper.'){
  shell(`<div class="rr">${body}</div>`,title,hint);
  document.querySelectorAll('[data-start-rr]').forEach(b=>b.onclick=()=>intro(b.dataset.startRr));
  window.scrollTo(0,0)
 }
 const nav=(name,back,where='Topics')=>`<div class="rr-line"><a href="${base}/${back}">← ${where}</a><span>${name}</span></div>`;
 if(slug==='papers'){
  const years=['2026','2025'];
  page(nav('71 shifts','maths')+`<div class="rr-tip">Open a shift to check your answers against the publisher’s key. The original bilingual PDFs are hosted by airGurukul. Bonus items have no answer check.</div>`+years.map(year=>`<h2>${year}</h2><div class="rr-grid">${index.map(([date],p)=>date.includes(year)?`<a class="rr-block" href="${base}/paper/${p}/1"><b>${date.replace(' · S',' · Shift ')}</b><small>100 questions · View paper →</small></a>`:'').join('')}</div>`).join(''),'Previous-year papers','RRB NTPC Graduate CBT 1 · Publisher copies, not official RRB answer keys.');return
 }
 if(slug==='paper'||slug==='matches'){
  const t=slug==='matches'?map.get(sub):null,all=t?.refs||(slug==='paper'?list[Number(sub)]:null);
  if(!all?.length){location.replace(base);return}
  const i=Math.min(Math.max(1,parseInt(pos)||1),all.length)-1,r=all[i],path=slug+'/'+sub+'/',opts='ABCD'.split('');
  page(nav((i+1)+' of '+all.length,t?t.chapter:'papers',t?t.name:'All papers')+`<section class="rr-reader">
   <div class="rr-line"><div><b>${r.date} · Q${r.n}</b><p>${fields[r.subject]} · page ${r.page}</p></div>
   <select id="rr-pick" aria-label="Select a source question">${all.map((q,j)=>`<option value="${j+1}" ${i===j?'selected':''}>${t?q.date:sets[q.subject]} · Q${q.n}</option>`).join('')}</select></div>
   <div class="rr-actions">${i?link(path+i,'← Prev','quiet'):''}${i+1<all.length?link(path+(i+2),'Next →'):link(t?t.chapter:'papers','Finish ✓')}${srcLink(r)}</div>
   <div class="rr-pdf" id="rr-frame"><button class="rr-btn" id="rr-show">Load PDF on page ${r.page}</button><small>If the preview is blocked, use the source link above and go to Q${r.n}.</small></div>
   ${r.key==='-'?'<b>Bonus item · No answer check</b>':`<div class="rr-actions" id="rr-answers"><b>Your choice</b>${opts.map(x=>`<button class="rr-btn quiet" data-rr-option="${x}">${x}</button>`).join('')}<button class="rr-btn quiet" data-rr-option="?">Reveal key</button></div><div id="rr-feedback" aria-live="polite"></div>`}</section>`,
   t?t.name+' · PYQ matches':'Paper reader',t?'Automatic topic matches may include related concepts. Check the original wording in the PDF.':'Original question numbers and the publisher’s answer key.');
  document.getElementById('rr-pick').onchange=e=>location.hash=base+'/'+path+e.target.value;
  document.getElementById('rr-show').onclick=()=>{
   document.getElementById('rr-frame').innerHTML=`<iframe title="airGurukul original paper" referrerpolicy="no-referrer" src="${r.url}"></iframe>`
  };
  document.querySelectorAll('[data-rr-option]').forEach(b=>b.onclick=()=>{
   const v=b.dataset.rrOption;document.getElementById('rr-feedback').textContent=(v==='?'?'':v===r.key?'Correct. ':'You chose '+v+'. ')+'Publisher’s answer is '+r.key+' for Q'+r.n+'.';
   document.querySelectorAll('[data-rr-option]').forEach(x=>x.classList.toggle('right',x.dataset.rrOption===r.key))
  });return
 }
 const card=t=>`<div class="rr-topic" id="rr-${t.id}">
   <div class="rr-topic-name">${shapes[t.id]?icon(t.id):''}<div><b>${t.name}</b><small>${t.id==='current'?'Adapted PYQs':'Extra practice'} · ${label(t.full).minutes} min</small></div></div>
   <div class="rr-actions">${t.refs.length?link('matches/'+t.id+'/1',t.refs.length+' PYQ matches','text'):'<small>No tagged PYQs</small>'}
   ${launch(t.fast,data.drafts[t.fast]?'Resume 10':'Sprint 10','quiet')}${launch(t.full,stat(t)+' →')}</div></div>`;
 if(chapter){
  const isPlane=slug==='plane';
  page(nav(chapter.topics.length+' topics',code[subject],fields[subject])+`<section class="rr-focus">
   <div><div class="rr-over">${isPlane?'FROM THE SHIFT PAPERS':'CHAPTER TEST'}</div><h2>${isPlane?'16 adapted PYQs':'Mixed set · 30 questions'}</h2><p>${isPlane?'Reworded problems with step-by-step solutions and links to the original pages.':slug==='news'?'Reworded 2025 events tested in 2026.':'Extra practice across this chapter, with a timer and answer review.'}</p></div><div class="rr-actions">${isPlane?launch(N.planes,'Try PYQs →'):''}${launch(chapter.test,'Mixed 30',isPlane?'quiet':'')}</div></section>
   <div class="rr-line"><h2>Topic drills</h2>${link('papers','All shifts ↗','text')}</div><div class="rr-list">${chapter.topics.map(card).join('')}</div>
   <p class="rr-tip">Sprint uses 10 questions from the 32-question set. PYQ matches open the original shift paper. Topics are tagged automatically and may overlap. Some topics have no matches in these shifts.</p>`,chapter.name,'+1 correct · −⅓ incorrect · Skip for zero. You can change your answer before submission.');return
 }
 const resume=Object.keys(data.drafts).reverse().map(label).find(t=>t?.type==='ntpc');
 page(N.hero()+`${resume?`<div class="rr-line rr-resume"><b>${resume.name}</b>${launch(resume.id,'Resume →')}</div>`:''}
 <div class="rr-tools"><div class="rr-tabs">${[2,0,1].map(s=>`<a href="${base}/${code[s]}" class="${s===subject?'active':''}">${sets[s]}</a>`).join('')}</div>
 <input type="search" placeholder="Search all topics" id="rr-search" aria-label="Search all NTPC topics"></div>
 <div id="rr-found"></div><div id="rr-default"><div class="rr-line"><h2>${fields[subject]}</h2><span>${topics.filter(t=>t.subject===subject).length} topics</span></div>
 <div class="rr-grid">${chapters.map((c,j)=>{
  if(c.subject!==subject)return '';
  const done=c.topics.filter(t=>old(t.full)||old(t.fast)).length;
  return `<a href="${base}/${c.id}" class="rr-block rr-c${j%4}"><div class="rr-line"><span class="rr-icon">${glyph[j]}</span><small>${c.topics.length} topics &nbsp; ↗</small></div><b>${c.name}</b><p>${c.topics.map(t=>t.name).join(' · ')}</p>${done?`<small>${done} / ${c.topics.length} practised</small>`:''}</a>`
 }).join('')}</div></div><p class="rr-tip">Extra practice uses original problems, including variations on the same method. Adapted PYQs have source links. Past papers open third-party PDFs and use the publisher’s keys.</p>`);
 const search=document.getElementById('rr-search');
 search.oninput=()=>{
  let s=search.value.trim().toLowerCase();const result=document.getElementById('rr-found');
  document.getElementById('rr-default').hidden=!!s;
  const hits=s?topics.filter(t=>(t.name+' '+t.id+' '+fields[t.subject]+' '+chapters.find(c=>c.id===t.chapter).name).toLowerCase().includes(s)):[];
  result.innerHTML=s?`<div class="rr-line"><h2>Matching topics</h2><span>${hits.length} results</span></div><div class="rr-list">${hits.map(card).join('')||'<p class="rr-tip">Try “triangle”, “number” or “coding”.</p>'}</div>`:'';
  result.querySelectorAll('[data-start-rr]').forEach(b=>b.onclick=()=>intro(b.dataset.startRr))
 }
};
})(window.NTPC,window.RRB_INDEX);