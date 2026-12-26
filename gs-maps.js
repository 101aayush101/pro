// GS revision uses the same topic IDs as the NTPC catalogue and practice tests.
(function(N) {
'use strict';

// A dated overview supplements the individual history drills.
const modern = [
  ["Trade and conquest", [
    ["1498", "Vasco da Gama", "Reached Calicut by sea"],
    ["1510", "Goa", "Albuquerque captured it for Portugal"],
    ["1600", "English East India Company", "Royal charter"],
    ["1757", "Plassey", "Clive defeated Siraj-ud-daulah"],
    ["1760", "Wandiwash", "British victory over the French"],
    ["1764", "Buxar", "Company defeated Mir Qasim and allies"],
    ["1765", "Diwani", "Revenue rights in Bengal, Bihar and Orissa"],
    ["1793", "Permanent Settlement", "Cornwallis and zamindars"],
  ]],
  ["British laws", [
    ["1773", "Regulating Act", "Supreme Court opened in 1774"],
    ["1784", "Pitt’s India Act", "Board of Control"],
    ["1833", "Charter Act", "First Governor-General of India"],
    ["1853", "Charter Act", "Split executive and legislative roles"],
    ["1858", "Government of India Act", "Crown took control"],
    ["1909", "Morley–Minto", "Separate electorates for Muslims"],
    ["1919", "Montagu–Chelmsford", "Dyarchy in provinces"],
    ["1935", "Govt. of India Act", "Provincial autonomy (1937)"],
  ]],
  ["Social reform", [
    ["1828", "Brahmo Sabha", "Raja Rammohan Roy"],
    ["1829", "Sati banned in Bengal", "William Bentinck"],
    ["1856", "Hindu widow remarriage law", "I.C. Vidyasagar"],
    ["1873", "Satyashodhak Samaj", "Jyotirao Phule"],
    ["1875", "Arya Samaj", "Dayanand Saraswati"],
    ["1897", "Ramakrishna Mission", "Swami Vivekananda"],
    ["1905", "Servants of India Society", "G.K. Gokhale"],
    ["1927", "Mahad Satyagraha", "Ambedkar and water rights"],
  ]],
  ["Popular uprisings", [
    ["1806", "Vellore Mutiny", "Sepoys opposed new dress rules"],
    ["1817", "Paika rebellion", "Bakshi Jagabandhu in Odisha"],
    ["1855–56", "Santhal Hul", "Sidhu and Kanhu"],
    ["10 May 1857", "Meerut revolt", "Sepoys marched to Delhi"],
    ["1857", "Delhi", "Rebels rallied behind Bahadur Shah Zafar"],
    ["1859–60", "Indigo revolt", "Bengal peasants resisted planters"],
    ["1899–1900", "Ulgulan", "Birsa Munda in Chotanagpur"],
    ["1922–24", "Rampa revolt", "Alluri Sitarama Raju"],
  ]],
  ["Early nationalism", [
    ["1885", "First Congress session", "W.C. Bonnerjee in Bombay"],
    ["1901", "Naoroji’s book", "Poverty and Un-British Rule in India"],
    ["1905", "Partition of Bengal", "Swadeshi and boycott"],
    ["1906", "Muslim League", "Founded in Dhaka"],
    ["1907", "Surat split", "Moderates and Extremists parted"],
    ["1911", "Bengal partition", "Annulment announced"],
    ["1916", "Home Rule Leagues", "Tilak and Annie Besant"],
    ["1916", "Lucknow Pact", "Congress and Muslim League"],
  ]],
  ["Gandhi’s campaigns", [
    ["1917", "Champaran", "Indigo cultivators in Bihar"],
    ["1918", "Ahmedabad", "Cotton mill workers’ strike"],
    ["1918", "Kheda", "Farmers sought land revenue relief"],
    ["1919", "Rowlatt Act", "Detention without trial"],
    ["13 Apr 1919", "Jallianwala Bagh", "Dyer ordered firing in Amritsar"],
    ["1920", "Non-Cooperation", "Boycott of colonial institutions"],
    ["1922", "Chauri Chaura", "Gandhi halted Non-Cooperation"],
    ["1923", "Swaraj Party", "C.R. Das and Motilal Nehru"],
  ]],
  ["Struggle for Swaraj", [
    ["1925", "Kakori train action", "Bismil and Ashfaqulla Khan"],
    ["1928", "Simon Commission arrived", "No Indian member"],
    ["1928", "Bardoli", "Patel led the land revenue protest"],
    ["8 Apr 1929", "Assembly bombing", "Bhagat Singh and B.K. Dutt"],
    ["Dec 1929", "Lahore Congress", "Nehru and Purna Swaraj"],
    ["6 Apr 1930", "Dandi", "Gandhi broke the salt law"],
    ["1931", "Gandhi–Irwin Pact", "Civil Disobedience suspended"],
    ["1932", "Poona Pact", "Reserved seats in joint electorates"],
  ]],
  ["Independence", [
    ["1939", "World War II", "Congress ministries resigned"],
    ["1940", "Lahore Resolution", "Muslim League"],
    ["1942", "Cripps Mission", "Wartime proposals rejected"],
    ["8 Aug 1942", "Quit India resolution", "Gandhi’s “Do or Die”"],
    ["21 Oct 1943", "Azad Hind government", "Bose in Singapore"],
    ["1946", "Cabinet Mission", "Proposed a union of India"],
    ["3 Jun 1947", "Mountbatten Plan", "Partition announced"],
    ["15 Aug 1947", "Independence", "Nehru became Prime Minister"],
  ]],
];

// Labels follow the source groups in history-topics.js.
const historyLabels = {
  prehistory: 'Disciplines|Key sites|Periods|Tools & terms|Dating methods|Sites by state|Evidence',
  ivc: 'Key finds|Rivers|Modern states|Materials|City planning|Harappan life|Excavators',
  vedic: 'Four Vedas|Deities|Text types|Society|River names|Rituals & terms',
  magadha: 'Capitals|Rulers|Ruling houses|Geography|Political terms|Sources & names',
  buddhism: 'Buddha’s life|Major events|Teachings|Texts|Councils|People',
  jainism: 'Tirthankaras|Principles|Philosophy|Sacred places|Names & traditions',
  maurya: 'Rulers & figures|Sources|Capitals|Officers|Places|Names & links',
  ashoka: 'Rock edicts|Sites|Scripts & languages|Titles & terms|Modern states|Key figures',
  postmaurya: 'Rulers|Ruling groups|Ancient centres|Art & culture|People|Dynasties',
  sangam: 'Kingdoms|Cities & ports|Texts|Tamil terms|Rulers & poets',
  gupta: 'Rulers|Sources|Administration|Scholars|Monuments|Coins & culture',
  harsha: 'People|Cities & centres|Literature|Temple terms|Art sites',
  south: 'Dynasties|Rulers|Chola government|Temples|Waterways',
  sultanate: 'Sultans|Dynasty founders|Administration|Court figures|Buildings|Dates',
  deccan: 'Dynasties|Dates|Travellers|Major centres|Sultanates|Hampi & power|Key figures',
  mughal: 'Emperors|Battles & dates|Administration|Authors|Monuments',
  bhakti: 'Saints|Devotional groups|Teachers|Sufi saints|Sufi terms|Sikh Gurus',
  maratha: 'Forts|Shivaji’s council|Terms|Leaders|Ruling houses',
  company: 'European powers|Key dates|Officials|Land & policies|Key places',
  revolt: '1857 leaders|Centres|Chronology|Key figures|Causes & changes',
  reform: 'Founders|Reformers|Key years|Writings',
  congress: 'Leaders|Sessions & places|Key dates|Publications|Political ideas',
  gandhi: 'Places|Key dates|Leaders|Events|Campaigns',
  revolution: 'Revolutionaries|Key dates|Places|INA & leaders|Plans & laws'
};

// Replace fragments which depend on the surrounding quiz question.
const captions = {
  revolt: {0: ['Delhi · Symbolic emperor','Kanpur · Adopted son of the last Peshwa','Lucknow · Regent for Birjis Qadr','Jhansi · Queen','Jagdishpur, Bihar','Bareilly, Rohilkhand','Faizabad · Maulvi','Barrackpore · Sepoy of the 34th Bengal Native Infantry']},
  buddhism: {0: ['Birth','Enlightenment','First sermon','Mahaparinirvana']},
  sultanate: {5: ['Aibak began to rule independently in Delhi','Khaljis replaced the Mamluk dynasty','Timur sacked Delhi','Ibrahim Lodi fell at the First Battle of Panipat']},
  mughal: {1: ['Babur defeated Rana Sanga at Khanwa','Humayun suffered defeat at Chausa','Akbar’s forces defeated Hemu at the Second Battle of Panipat','Battle of Haldighati']},
  company: {1: ['Vasco da Gama reached Calicut','Albuquerque captured Goa','Battle of Plassey','British victory at Buxar','Company acquired the Diwani of Bengal, Bihar and Orissa','Fourth Anglo-Mysore War ended at Seringapatam','Last Anglo-Maratha War ended','British annexation of Punjab after the Second Anglo-Sikh War']},
  gandhi: {1: ['Gandhi returned from South Africa','Champaran movement began','Rowlatt Satyagraha','Non-Cooperation Movement began','Gandhi suspended Non-Cooperation','Salt March','Gandhi–Irwin Pact','Congress passed the Quit India resolution']},
  revolution: {1: ['Ghadar Party formed in North America','Kakori train action','Saunders killed in Lahore','Central Legislative Assembly bombing','Chittagong armoury raid','Execution of Bhagat Singh, Rajguru and Sukhdev','Bose proclaimed the Provisional Government of Free India','Royal Indian Navy uprising']}
};

// Indices refer to the ordered study pairs, before the test bank shuffles them.
const range = (a,b) => Array.from({length:b-a+1},(_,i)=>a+i);
const layouts = {
  ancient: [
    ['Harappan sites',[0,1,2,3,4,31]], ['Key places',[5,6,7,30]],
    ['Mauryan Empire',[8,9,10,16]], ['Courts & visitors',[11,12,13,20,22,23]],
    ['Literature',[14,15,21]], ['Faiths & figures',[17,18,19]],
    ['Buddha’s life',range(24,27)], ['Buddhist councils',[28,29]]
  ],
  medieval: [
    ['Mughal age',range(0,7)], ['Delhi Sultanate',range(8,13)],
    ['Regional rulers',[14,15]], ['Early battles & rule',[16,17]],
    ['Major dates',range(18,23)], ['Akbar’s court',[24,25,26]], ['Faith & poetry',range(27,31)]
  ],
  articles: [
    ['Equality',range(0,4)], ['Freedoms',range(5,9)], ['Other rights',range(10,13)],
    ['Principles & duties',range(14,17)], ['Union executive',[18,19,20,21,22,25]],
    ['Bills & budget',[23,24]], ['Courts & bodies',range(26,29)], ['Emergency & change',[30,31]]
  ],
  governance: [
    ['Key amendments',[0,7,6,1]], ['Later amendments',[2,3,4,5]], ['Schedules I–VII',range(8,11)],
    ['Schedules VIII–XII',range(12,15)], ['Parliament',range(16,19)], ['Public offices',range(20,23)],
    ['Terms of office',range(24,31)]
  ],
  india: [
    ['Dams & rivers',range(0,7)], ['River locations',range(8,15)], ['Lakes & states',range(16,23)],
    ['Hills & regions',range(24,28)], ['Industrial centres',range(29,31)]
  ],
  world: [
    ['Nearby capitals',range(0,4)], ['Asian capitals',[8,9,12,13,14,15]], ['Other capitals',[5,6,7,10,11]],
    ['Map lines',range(16,20)], ['Inside Earth',range(21,24)], ['Landforms',[25,26,27,30]], ['Air & oceans',[28,29,31]]
  ],
  ecology: [
    ['North & northwest',[3,15,4,5]], ['West & central parks',[2,6,7]], ['East & northeast',[0,1,11,12,13,14]],
    ['Southern parks',[8,9,10]], ['Treaties',range(16,21)], ['Pollution',[22,23]],
    ['Ecosystem roles',[24,25,30,31]], ['Conservation',range(26,29)]
  ],
  economy: [
    ['Prices',[0,1,2,15]], ['Output & trade',range(3,7)], ['Tax & deficits',range(8,12)], ['Markets',[13,14]],
    ['Regulators',range(16,19)], ['Banking bodies',range(20,23)], ['Financial tools',range(24,27)], ['Trade & policy',range(28,31)]
  ],
  schemes: [
    ['Finance & insurance',[0,12,13,14,15]], ['Household services',[1,2,5,16,28,29]], ['Rural livelihoods',[3,4,8]],
    ['Health & welfare',[6,7,9,24,25]], ['Skills & enterprise',[10,11,26,30,31]],
    ['National missions',[17,18,22]], ['Transport',[19,20,21,23,27]]
  ],
  physics: [
    ['Mechanical units',range(0,3)], ['Electrical units',range(4,7)], ['Other SI units',range(8,11)],
    ['Fields & circuits',range(12,15)], ['Forces & motion',range(16,19)], ['Electrical laws',[20,21]],
    ['Light & sound',range(22,27)], ['Heat & matter',range(28,31)]
  ],
  chemistry: [
    ['Symbols · Na to Sn',range(0,7)], ['Symbols · Pb to Mg',range(8,15)],
    ['Sodium compounds',[16,17,18,23]], ['Calcium compounds',range(19,22)],
    ['Acids',range(24,26)], ['Other formulas',range(27,31)]
  ],
  biology: [
    ['Cell structures',[0,1,2,3,4,5,6,7,15]], ['Plant tissues & cells',range(8,14)],
    ['Heart & lungs',[16,21,24,25,30]], ['Digestion & glands',[17,18,19,22,26]],
    ['Urinary system',[20,31]], ['Brain & senses',[23,27,28,29]]
  ],
  computers: [
    ['CPU & memory',range(0,4)], ['Storage units',range(5,7)], ['Devices',[8,9,10,11,14,15]],
    ['Networking',[12,13,22,23,24,25]], ['Internet services',range(16,21)], ['Security',range(26,29)], ['Software',[30,31]]
  ],
  office: [
    ['Editing',range(0,4)], ['Word shortcuts',range(5,10)], ['Windows & slides',range(11,15)],
    ['Excel basics',range(16,19)], ['Counts & criteria',range(20,23)], ['Logic, text & dates',range(24,27)], ['Excel maths',range(28,31)]
  ],
  space: [
    ['India’s firsts',range(0,4)], ['Indian missions',[5,6,7,8,14,15]], ['Space milestones',range(9,13)],
    ['Indian scientists',range(16,18)], ['Atoms & physics',range(19,24)], ['Life sciences',[25,26,30]], ['Other pioneers',[27,28,29,31]]
  ],
  arts: [
    ['Classical dances',range(0,6)], ['Folk dances',range(7,11)], ['Festivals & theatre',range(12,15)],
    ['City landmarks',range(16,21)], ['Temple sites',[22,23,24,25,29,30]], ['Other monuments',[26,27,28,31]]
  ],
  books: [
    ['Indian classics',[0,1,2,24]], ['National leaders',range(3,6)], ['Stories & novels',[7,8,9,17,30]],
    ['Modern novels',range(10,15)], ['Politics & ideas',[16,18,19,20,21,22,23]], ['More fiction',[25,26,27,28,29,31]]
  ],
  sports: [
    ['Cricket & football',[0,1,2,9,15]], ['Racquet events',[3,4,5,6,10,14]], ['Other trophies',[7,8,11,12,13]],
    ['Olympic sports',[16,17,18,19,20,22,25,26]], ['Track & field',[30,31]],
    ['Games & players',[21,23,24,27,28,29]]
  ],
  org: [
    ['UN headquarters',range(0,4)], ['Global bodies · HQ',range(5,9)], ['Other bodies · HQ',range(10,15)],
    ['Welfare & labour',[16,17,18,19,23]], ['Travel & post',[20,21,22,27]],
    ['Food & science',[24,25,26,28,29]], ['Rights & justice',[30,31]]
  ],
  rail: [
    ['Southern zones',[0,2,15]], ['Northern zones',range(6,10)], ['Eastern zones',[1,5,11,12,13]],
    ['Central & western',[3,4,14]], ['Coaches & wheels',range(16,19)], ['Locomotives & RDSO',range(20,22)],
    ['Rail landmarks',range(23,28)], ['Mountain railways',range(29,31)]
  ],
  current: [
    ['Sport',[0,14,21,22]], ['Budget & benefits',[1,2,7,13,24]], ['India in focus',[3,5,10,18]],
    ['Partnerships',[4,6,15,25]], ['UN & health',[8,11,20,26,27]], ['Environment',[9,12,16,29,30]],
    ['Awards & heritage',[17,23,28]], ['Defence',[19,31]]
  ],
  abbrev: [
    ['Finance',range(0,7)], ['Public bodies',range(8,14)], ['Railways',range(15,17)], ['Computing',range(18,22)],
    ['Connectivity',range(23,27)], ['Files & technology',range(28,31)]
  ],
  institutions: [
    ['Citizen services',range(0,3)], ['Regulators',range(4,7)], ['Services & research',[8,9,10,11,13]], ['Education',[14,15]],
    ['Industry',[16,17,18,19,20,21,30,31]], ['Travel & telecom',[22,23,24,29]], ['Food & finance',[12,25,26,27,28]]
  ],
  peopleknown: [
    ['Social change',range(0,4)], ['Indian pioneers',range(5,8)], ['Leadership',range(9,15)], ['Space & Everest',range(16,20)],
    ['Science & society',[21,22,23,24,25,26,29]], ['World figures',[27,28,30,31]]
  ],
  honours: [
    ['Indian awards',[0,1,2,3,4,13,14,15]], ['Global prizes',[5,6,7,8,9,10,11,12]], ['Nobel laureates',range(16,20)],
    ['Booker winners',range(21,24)], ['Olympians',range(25,27)], ['Indian firsts',range(28,31)]
  ],
  flora: [
    ['Wild animals',range(0,6)], ['National symbols',range(7,10)], ['Trees & forests',range(11,15)],
    ['Habitats & states',range(16,23)], ['Conservation sites',range(24,31)]
  ],
  lifeforms: [
    ['Mammals',range(0,3)], ['Birds',range(4,7)], ['Reptiles & amphibians',range(8,13)], ['Invertebrates',[14,15,31]],
    ['Plant groups',range(16,21)], ['Plant processes',range(22,27)], ['Feeding habits',range(28,30)]
  ]
};

const titles = {
  modern:'Modern India', articles:'Constitution', governance:'Governance', india:'India', world:'World geography',
  ecology:'Ecology', economy:'Economy', schemes:'Govt. schemes', computers:'Computers', office:'MS Office',
  space:'Space & science', biology:'Biology', arts:'Art & heritage', sports:'Sports', org:'Organisations',
  rail:'Indian Railways', current:'Current affairs', abbrev:'Abbreviations', institutions:'Public bodies',
  peopleknown:'Personalities', honours:'Awards', flora:'Flora & fauna', lifeforms:'Classification',
  prehistory:'Prehistory', ivc:'Indus Valley', magadha:'Magadha', ashoka:'Ashoka', postmaurya:'Post-Mauryan India',
  sangam:'Sangam age', harsha:'Harsha & art', south:'Regional kingdoms', deccan:'Deccan kingdoms',
  bhakti:'Bhakti, Sufism & Sikhism', maratha:'Marathas', company:'Company rule', revolt:'Revolt of 1857',
  reform:'Social reform', congress:'Nationalism', gandhi:'Gandhi', revolution:'Independence'
};
const subtitles = {
  modern:'1498–1947', articles:'Key articles', current:'2025 events in 2026 papers',
  ancient:'Sites, texts & rulers', medieval:'Rulers & dates', india:'Physical geography',
  rail:'Zones & landmarks', sports:'Players & trophies', chemistry:'Symbols & formulas',
  office:'Shortcuts & Excel', books:'Works & writers', space:'Missions & discoveries',
  physics:'SI units & laws', schemes:'Programmes & goals', org:'Headquarters & roles'
};
const chapters = N.chapters.filter(c=>c.subject===1);
const topics = N.topics.filter(t=>t.subject===1);
const base = '#/ntpc/maps/';
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function phrase(text) {
  const s = text.replace(/^the /,'');
  return s[0].toUpperCase()+s.slice(1);
}
function studyPair(id,i,[cue,key]) {
  const note = phrase(cue);
  if (id==='world' && i<16) return [key, cue];
  if (id==='rail' && i<16) return [cue, key+' · HQ'];
  if (id==='org' && i<16) return [note, key+' · HQ'];
  if (id==='ecology' && i<16) return [cue+' National Park', key];
  if (id==='articles') return ['Article '+key,note];
  if (id==='governance') {
    if (i<8) return [key+' Amendment',note];
    if (i<16) return [key+' Schedule',note];
    if (i>=24) return [note,key+' years'];
  }
  if (id==='books'||id==='chemistry'&&i<16) return [cue,key];
  if (['economy','schemes','biology','computers','institutions','governance'].includes(id) ||
      ['physics','org','world','ecology','lifeforms','office'].includes(id)&&i>=16 ||
      id==='flora'&&i<16 || id==='medieval'&&i>=16&&i<24) return [key,note];
  return [note,key];
}
function branchesFor(t) {
  if (t.id==='modern') return modern;
  if (t.era) {
    const labels = historyLabels[t.id].split('|');
    return t.studyGroups.map((group,i)=>[labels[i],group.map(([cue,key],j)=>{
      const note = captions[t.id]?.[i]?.[j] || phrase(cue);
      if (t.id==='magadha' && i===0) return [key, note];
      if (t.id==='ashoka' && i===0) return [key, note];
      return /^\d{4}$/.test(key) ? [key,note] : [note,key];
    })]);
  }
  let pairs;
  if(t.id==='current'){
    const D = window.CGL_DATA;
    const test = D.catalog.find(x=>x.id===t.full);
    pairs = D.getQuestions(test).map(q=>[q.question,q.options[q.answer],N.cite(q)]);
  } else {
    pairs = N.revisionPairs.get(t.id).map((p,i)=>studyPair(t.id,i,p));
  }
  return layouts[t.id].map(([label,indices])=>[label,indices.map(i=>pairs[i])]);
}

function topicOptions(topic) {
  const option = t => `<option value="${t.id}" ${t===topic?'selected':''}>${esc(t.id==='modern'?'Modern India · Freedom movement':t.name)}</option>`;
  const chapter = chapters.find(c=>c.id===topic.chapter);
  if (chapter.id!=='history') return chapter.topics.map(option).join('');
  return chapter.topics.map(era=>`<optgroup label="${esc(titles[era.id]||era.name)}">
    ${option(era)}${N.historyUnits.filter(t=>t.era===era.id).map(option).join('')}
  </optgroup>`).join('');
}

// Anchor curves to the actual button edges, including wrapped labels and zoomed text.
function draw(canvas,buttons) {
  const svg = canvas.querySelector('svg');
  const box = canvas.getBoundingClientRect();
  const root = canvas.querySelector('.gs-root').getBoundingClientRect();
  const compact = getComputedStyle(canvas).getPropertyValue('--stacked').trim()==='1';
  const lines = [];
  let highlighted = '';
  buttons.forEach(b=>{
    const rect = b.getBoundingClientRect();
    const west = b.parentElement.classList.contains('gs-west');
    const x = (compact ? root.left+root.width/2 : west ? root.left : root.right)-box.left;
    const y = (compact ? root.bottom+6 : root.top+root.height/2)-box.top;
    const end = (west ? rect.right : rect.left)-box.left;
    const bottom = rect.top+rect.height/2-box.top;
    const cx = compact ? x : (x+end)/2;
    const path = compact ? `M${x} ${y} V${bottom-14} Q${x} ${bottom} ${end} ${bottom}` :
      `M${x} ${y} C${cx} ${y} ${cx} ${bottom} ${end} ${bottom}`;
    if (b.getAttribute('aria-pressed')==='true') highlighted = `<path d="${path}" class="gs-active"/>`;
    else lines.push(`<path d="${path}"/>`);
  });
  svg.innerHTML = lines.join('')+highlighted;
}

N.openMindMap = function({page,data},id,branch) {
  const topic = topics.find(t=>t.id===id) || topics.find(t=>t.id==='modern');
  const groups = branchesFor(topic);
  const dated = topic.id==='modern';
  const title = titles[topic.id] || topic.name;
  const subtitle = subtitles[topic.id] || (topic.era ? titles[topic.era]||topics.find(t=>t.id===topic.era).name : groups.length+' branches');
  const split = Math.ceil(groups.length/2);
  const requested = Number(branch)-1;
  const initial = groups[requested] ? requested : dated ? 2 : 0;
  const back = topic.chapter==='history' ? 'history/'+topic.id : topic.chapter;
  const nodes = groups.map(([label],i)=>`<button type="button" aria-controls="gs-notes" aria-pressed="${initial===i}" class="gs-node">${esc(label)}</button>`);
  page(`<div class="gs">
    <div class="rr-line gs-bar">
      <a href="#/ntpc/ga">← General Awareness</a>
      <div class="rr-actions"><a class="rr-btn quiet" href="#/ntpc/${back}">Topic drills</a>
        <button type="button" class="rr-btn" data-start-rr="${topic.fast}">${data.drafts[topic.fast]?'Resume 10':'Sprint 10'} →</button>
      </div>
    </div>
    <div class="gs-picks">
      <label>Subject<select id="gs-subject">${chapters.map(c=>`<option value="${c.id}" ${c.id===topic.chapter?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
      <label>Topic<select id="gs-topic">${topicOptions(topic)}</select></label>
    </div>
    <section class="gs-board" aria-label="${esc(title)} mind map">
      <p class="gs-lead"><strong>Select a branch</strong> to revise ${dated?'its dates, events and important personalities.':topic.id==='current'?'2025 events and open the corresponding shift papers.':'key facts for this topic.'}</p>
      <div class="gs-canvas">
        <svg aria-hidden="true" focusable="false"></svg>
        <div class="gs-root"><h2>${esc(title)}</h2><small>${esc(subtitle)}</small></div>
        <div class="gs-arm gs-west">${nodes.slice(0,split).join('')}</div>
        <div class="gs-arm gs-east">${nodes.slice(split).join('')}</div>
      </div>
      <section id="gs-notes" aria-labelledby="gs-label">
        <div class="gs-heading"><h3 id="gs-label" aria-live="polite"></h3>
          <button type="button" class="gs-hide">Hide answers</button>
        </div>
        <ol class="gs-list${dated?' gs-dated':''}"></ol>
      </section>
    </section>
  </div>`,'GS mind maps',`${chapters.length} subjects · ${topics.length} topic maps · RRB NTPC Graduate`);

  const container = document.querySelector('.gs');
  const canvas = container.querySelector('.gs-canvas');
  const buttons = Array.from(canvas.querySelectorAll('.gs-node'));
  const rows = container.querySelector('.gs-list');
  const hide = container.querySelector('.gs-hide');
  let hidden = false, selected = initial;
  function notes() {
    const [label,facts] = groups[selected];
    container.querySelector('#gs-label').textContent = label;
    hide.textContent = hidden ? 'Show all' : 'Hide answers';
    rows.innerHTML = facts.map((fact,i)=>{
      const [date,term,answer,source] = dated ? fact : ['',...fact];
      return `<li>${dated?`<span class="gs-date">${esc(date)}</span>`:''}
        <strong>${esc(term)}</strong>
        <div class="gs-answer">${hidden?`<button type="button" class="gs-reveal" aria-label="Reveal answer ${i+1}">Reveal</button>`:''}
          <div ${hidden?'hidden':''}>${esc(answer)}${source?`<div>${source}</div>`:''}</div>
        </div></li>`;
    }).join('');
  }
  notes();
  hide.onclick = ()=>{ hidden=!hidden; notes(); };
  rows.onclick = e=>{
    if (!e.target.matches('.gs-reveal')) return;
    const answer = e.target.nextElementSibling;
    answer.hidden = false;
    answer.tabIndex = -1;
    answer.focus({preventScroll:true});
    e.target.remove();
  };
  buttons.forEach((button,i)=>button.onclick=()=>{
    selected = i;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    notes();
    draw(canvas,buttons);
    history.replaceState(history.state,'',base+topic.id+'/'+(i+1));
  });
  container.querySelector('#gs-subject').onchange = e=>{
    const c = chapters.find(c=>c.id===e.target.value);
    location.hash = base+(c.id==='history'?'modern':c.topics[0].id);
  };
  container.querySelector('#gs-topic').onchange = e=>{location.hash=base+e.target.value};
  draw(canvas,buttons);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(()=>{
      if (!canvas.isConnected) {observer.disconnect();return}
      draw(canvas,buttons);
    });
    [canvas,canvas.querySelector('.gs-root'),...buttons].forEach(el=>observer.observe(el));
  }
};
})(window.NTPC);
