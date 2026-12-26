// Screens. The address (#learn, #u-a, #l-a-buffers, #t-a, #mix, #x-a1, #videos, #v-a-ph, #lookup, #r-formulae) says which one is showing.
const KEY='chem-app-1',$=s=>document.querySelector(s),view=$('#view');
let S={done:{},q:{},x:{},v:{},at:null},canSave=true;
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'));localStorage.setItem(KEY,JSON.stringify(S))}catch(e){canSave=false}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){canSave=false}};

const LESSONS=UNITS.flatMap(u=>u.lessons.map(l=>({...l,u})));
// Lessons with a video: v/<lesson id>.mp4, .vtt and .jpg. They stay on the web until someone downloads them in the app (offline-videos.js).
const VIDEOS={'f-ions':'3:52','f-moles':'5:00','f-equations':'4:16','f-maths':'4:03','f-bonds':'4:17','f-energy':'3:48','f-organic':'4:01','e-dynamic':'3:04','e-kc':'3:27','e-q':'3:29','e-ice':'4:10','e-chat':'3:25','e-yield':'3:02','e-prac':'3:18','a-def':'3:42','a-ph':'3:52','a-strength':'4:30','a-strong':'4:11','a-weak':'4:23','a-salts':'4:29','a-buffers':'4:04','a-titr':'5:02','a-points':'4:19','a-ind':'3:55','o-names':'3:11','o-phys':'3:09','o-acidbase':'3:14','o-optical':'3:16','o-sn1':'3:35','o-sn2':'3:28','o-halo':'2:32','o-dehyd':'2:56','o-oxid':'3:10','o-carbonyl':'3:22','o-redox':'2:58','o-acids':'3:03','o-esters':'2:52'};
const ASK={};for(const l of LESSONS)for(const i of l.items)if(i.id)ASK[i.id]={...i,l};
for(const c of CARDS)ASK[c.id]={...c,l:{u:UNITS.find(u=>u.id===c.u)}};
const idsOf=u=>Object.keys(ASK).filter(id=>ASK[id].t!=='c'&&ASK[id].l.u.id===u);
const DECKS=[['cards-d','Definition'],['cards-f','Formula']],deck=kind=>CARDS.filter(c=>c.kind===kind).map(c=>c.id);
const knownOf=ids=>`${ids.filter(id=>S.q[id]&&S.q[id][0]>0).length} of ${ids.length}`;
const dueIds=()=>Object.keys(S.q).filter(id=>ASK[id]&&isDue(S.q[id],today())).sort((a,b)=>S.q[a][1]-S.q[b][1]);
const missedIds=()=>Object.keys(S.q).filter(id=>ASK[id]&&S.q[id][0]===0);
const nextLesson=()=>LESSONS.find(l=>!S.done[l.id]);
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const minutes=l=>Math.max(2,Math.round(l.items.length*.6));

const strip=()=>{const n=nextLesson();let k=0;return `<div class="strip" role="img" aria-label="${plural(LESSONS.filter(l=>S.done[l.id]).length,'lesson')} done out of ${LESSONS.length}">${UNITS.map(u=>`<span>${u.lessons.map(l=>{const c=UI[Math.round(k++/(LESSONS.length-1)*14)];return `<i${S.done[l.id]?` style="background:${c}"`:n&&n.id===l.id?' class="next"':''}></i>`}).join('')}</span>`).join('')}</div>`};
const ring=(n,m)=>`<svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/>${n?`<circle cx="18" cy="18" r="15" pathLength="100" stroke-dasharray="${n/m*100} 100"/>`:''}</svg>`;
const row=(href,name,val='',sub='',lead='')=>`<a class="row" href="#${href}">${lead}<span>${name}${sub?`<small>${sub}</small>`:''}</span>${val?`<span class="val">${val}</span>`:''}</a>`;

const tick=(on,word)=>`<b class="tick${on?' on':''}" ${on?`role="img" aria-label="${word}"`:'aria-hidden="true"'}>${on?'✓':''}</b>`;
// The size and version of each video. "node check.mjs --stamp" writes this line.
const FILMS={'f-ions':[5138903,'5d8cdc7b'],'f-moles':[9041328,'b55cecb2'],'f-equations':[6209304,'408cbeac'],'f-maths':[5325784,'34c198d3'],'f-bonds':[5847204,'6e5051ec'],'f-energy':[5682774,'c059d5f9'],'f-organic':[5476867,'ecff91ce'],'e-dynamic':[5221649,'6b141938'],'e-kc':[4763008,'7e5b60c3'],'e-q':[4664726,'fcbbb6c0'],'e-ice':[5343849,'8f042649'],'e-chat':[5645728,'2754e7d4'],'e-yield':[4523620,'fcc70a85'],'e-prac':[4438580,'0b65f3a1'],'a-def':[5400188,'b64827c3'],'a-ph':[5232949,'c0d038b6'],'a-strength':[7739127,'46a72ece'],'a-strong':[6444828,'fa2fc27a'],'a-weak':[5883018,'36fd4d2b'],'a-salts':[6880531,'9daaade5'],'a-buffers':[6369654,'fb391d5f'],'a-titr':[6702422,'bd7b7523'],'a-points':[5795831,'9f8321ba'],'a-ind':[5294887,'566e1171'],'o-names':[4082284,'8b8327d9'],'o-phys':[5074174,'08105e44'],'o-acidbase':[4579174,'41d1d7b8'],'o-optical':[4699835,'55f08b18'],'o-sn1':[4965499,'dd74e500'],'o-sn2':[4858020,'452525a7'],'o-halo':[3518441,'e5e5ea84'],'o-dehyd':[3901674,'3405fc78'],'o-oxid':[4475511,'4613665d'],'o-carbonyl':[4501607,'9bb5ea2d'],'o-redox':[4240080,'7ba39927'],'o-acids':[4283571,'dec4dcd7'],'o-esters':[3854109,'c9b5877b']};
const videoRows=u=>u.lessons.filter(l=>VIDEOS[l.id]).map(l=>row('v-'+l.id,fmt(l.title),VIDEOS[l.id],'',tick(S.v[l.id],'Watched'))).join('');

const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const canInstall=()=>!standalone()&&window.top===window&&location.protocol==='https:';
let askInstall=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();askInstall=e;if(location.hash==='#install')route()});

const PAGES={
  learn(){
    const n=nextLesson(),d=LESSONS.filter(l=>S.done[l.id]).length,going=n&&S.at&&S.at.l===n.id;
    return `<h1 tabindex="-1">Chemistry from zero</h1>
    ${n?`<div class="hero">${strip()}<p class="kick">${d?'Next up':'Start here'} · ${n.u.name}</p><h2>${fmt(n.title)}</h2><a class="btn" href="#l-${n.id}">${going?'Continue':'Start'} · ${minutes(n)} min</a></div>`
       :`<div class="hero">${strip()}<h2>All ${LESSONS.length} lessons done</h2><p>Keep it fresh in Practise, then work through the exam questions.</p><a class="btn" href="#exam">Go to exam questions</a></div>`}
    <h2>Your course</h2>
    <div class="list">${UNITS.map(u=>{const k=u.lessons.filter(l=>S.done[l.id]).length,m=u.lessons.length;return row('u-'+u.id,u.name,`${k} of ${m}`,u.about,ring(k,m))}).join('')}</div>
    ${canInstall()?`<div class="list">${row('install','Put this app on your home screen','','Then it opens full screen and works offline')}</div>`:''}
    ${canSave?'':'<p class="note">This browser is not letting the app save, so your progress will be lost when you close it. Turn off private browsing to keep it.</p>'}`;
  },
  practise(){
    const due=dueIds(),miss=missedIds(),seen=Object.keys(S.q).filter(id=>ASK[id]).length;
    const next=seen&&!due.length?Math.min(...Object.keys(S.q).filter(id=>ASK[id]).map(id=>S.q[id][1]))-today():0;
    return `<h1 tabindex="-1">Practise</h1>
    <div class="card">${due.length?`<h2>${plural(due.length,'review')} due today</h2><p class="sec">Picked because it is time to see them again.</p><a class="btn" href="#mix">Start · ${plural(Math.min(due.length,10),'review')}</a>`
      :seen?`<h2>Nothing due today</h2><p class="sec">The next reviews come back ${next===1?'tomorrow':`in ${plural(next,'day')}`}. You can still practise any topic below.</p>`
      :`<h2>Your reviews will appear here</h2><p class="sec">Finish a lesson and its questions come back a few days later, just before you would forget them. The ones you miss come back the next day.</p><a class="btn" href="#l-${LESSONS[0].id}">Start the first lesson</a>`}</div>
    ${miss.length?`<div class="list">${row('missed','Missed last time',miss.length)}</div>`:''}
    <h2>Flashcards</h2>
    <div class="list">${DECKS.map(([h,kind])=>row(h,kind+'s',knownOf(deck(kind)),'10 cards, weakest first')).join('')}</div>
    <h2>Questions by topic</h2>
    <div class="list">${UNITS.map(u=>row('t-'+u.id,u.name,knownOf(idsOf(u.id)),'10 questions, weakest first')).join('')}</div>
    <p class="note">The numbers show how many you got right the last time you saw them.</p>`;
  },
  exam(){
    const mock=EXAM.filter(x=>x.u==='m'),done=mock.filter(x=>S.x[x.id]!=null),mark=x=>S.x[x.id]!=null?`${S.x[x.id]} of ${total(x)}`:`${total(x)} marks`;
    return `<h1 tabindex="-1">Exam</h1>
    <h2>Bac questions, step by step</h2><p class="sec">Same methods as each Bac paper from 2021 to 2026, with other substances and numbers. Every mark is one step.</p>
    <div class="list">${EXAM.filter(x=>x.u==='b').map(x=>row(x.id,x.name,mark(x),fmt(x.title))).join('')}</div>
    <h2>Mock paper</h2><p class="sec">${done.length===mock.length?`Your total: ${mock.reduce((n,x)=>n+S.x[x.id],0)} of 100 marks.`:'100 marks in 3 hours, so about 45 minutes a question. All of it is on the topics in this app.'}</p>
    <div class="list">${mock.map((x,i)=>row(x.id,`Question ${i+1}`,mark(x),fmt(x.title))).join('')}</div>
    ${UNITS.map(u=>`<h2>${u.name}</h2><div class="list">${EXAM.filter(x=>x.u===u.id).map(x=>row(x.id,fmt(x.title),mark(x))).join('')}</div>`).join('')}
    <p class="note">All questions were written for this app. A1 is equilibrium, acids and bases. B1 is compounds with oxygen.</p>`;
  },
  videos(){
    const ids=LESSONS.map(l=>l.id).filter(id=>VIDEOS[id]);
    return `<h1 tabindex="-1">Video lessons</h1><p class="sec">${ids.filter(id=>S.v[id]).length} of ${ids.length} watched.</p><div data-offline></div>
    ${UNITS.map(u=>videoRows(u)?`<h2>${u.name}</h2><div class="list">${videoRows(u)}</div>`:'').join('')}`;
  },
  lookup(){
    return `<h1 tabindex="-1">Look up</h1>
    <input class="search" id="find" type="search" placeholder="Search formulas and words" aria-label="Search formulas, definitions and mistakes" autocomplete="off" autocapitalize="off" spellcheck="false">
    <p class="note" id="count" role="status" hidden></p><div id="hits"><div class="list">${REF.map(r=>row(r.id,r.title)).join('')}</div></div>`;
  },
  install(){
    return `<a class="back" href="#learn">Learn</a><h1 tabindex="-1">Put it on your home screen</h1>
    ${askInstall?'<div class="card"><p>Your phone can do this in one tap.</p><button class="btn" data-act="install">Install the app</button></div>':''}
    <h2>iPhone with Safari</h2><div class="card md">${blocks('1. Open this page in **Safari**.\n2. Tap **Share**. If you do not see it, tap the three dots next to the address first.\n3. Scroll down and tap **Add to Home Screen**.\n4. Leave **Open as Web App** on and tap **Add**.')}</div>
    <h2>iPhone with Chrome</h2><div class="card md">${blocks('1. Open this page in **Chrome**.\n2. Tap the **Share** icon in the address bar.\n3. Tap **Add to Home Screen**, then **Add**.')}</div>
    <h2>Android</h2><div class="card md">${blocks('1. Open this page in **Chrome**.\n2. Tap the menu with three dots.\n3. Tap **Add to Home screen**, then **Install**.')}</div>
    <p class="note">Your progress is kept on this phone only. On an iPhone the home-screen app starts with its own progress, so install it before you begin.</p>`;
  }
};
const total=x=>x.p.reduce((n,p)=>n+p[1].length,0);

const unitPage=u=>`<a class="back" href="#learn">Learn</a><h1 tabindex="-1">${u.name}</h1><p class="sec">${u.about}</p>
  <div class="list">${u.lessons.map(l=>row('l-'+l.id,fmt(l.title),minutes(l)+' min','',tick(S.done[l.id],'Done'))).join('')}</div>
  ${videoRows(u)?`<h2>Videos</h2><div class="list">${videoRows(u)}</div>`:''}
  <a class="btn soft" href="#t-${u.id}">Practise this topic</a>`;
const videoPage=l=>`<a class="back" href="#${route.back==='u-'+l.u.id?route.back:'videos'}">${route.back==='u-'+l.u.id?l.u.name:'Videos'}</a><h1 tabindex="-1">${fmt(l.title)}</h1>
  <video class="vid" data-film="${l.id}" controls playsinline preload="metadata" poster="v/${l.id}.jpg"><track kind="captions" srclang="en" label="English" src="v/${l.id}.vtt"></video>
  <a class="btn" href="#l-${l.id}">Start the lesson</a>`;
const refPage=r=>`<a class="back" href="#lookup">Look up</a><h1 tabindex="-1">${r.title}</h1><div class="md">${blocks(r.b)}</div>`;

// Search: every line of the reference pages is one entry, filed under the bold line above it.
const text=s=>fmt(s).replace(/<[^>]+>|\u2060/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\u00a0/g,' ').toLowerCase();
const ENTRIES=REF.flatMap(r=>{let head='',table=false;return r.b.trim().split('\n').flatMap(l=>{
  if(l[0]==='|'){const [a,b]=l.replace(/^\||\|$/g,'').split('|').map(c=>c.trim());if(!table){table=true;return[]}return[{r,html:`<h3>${fmt(a)}</h3><p>${fmt(b)}</p>`,t:text(a+' '+b)}]}
  table=false;
  if(/^\*\*[^*]+\*\*$/.test(l)){head=l.slice(2,-2);return[]}
  const own=/^\*\*([^*]+)\*\*/.exec(l);if(own)head=own[1];
  return[{r,html:`${head&&!own?`<p class="kick">${head}</p>`:''}<div class="md">${blocks(l.replace(/^(-|\d+\.) /,''))}</div>`,t:text(head+' '+l)}]})});
const find=q=>{const w=text(q).split(/\s+/).filter(Boolean);return w.length?ENTRIES.filter(e=>w.every(x=>e.t.includes(x))):null};
function search(q){
  const hits=find(q),n=$('#count');n.hidden=!hits;
  n.textContent=hits?(hits.length?plural(hits.length,'result'):`Nothing found for “${q.trim()}”. Try one shorter word, such as buffer.`):'';
  $('#hits').innerHTML=!hits?`<div class="list">${REF.map(r=>row(r.id,r.title)).join('')}</div>`:REF.map(r=>[r,hits.filter(h=>h.r===r)]).filter(([,h])=>h.length).map(([r,h])=>`<h2>${r.title}</h2>${h.map(e=>`<div class="card hit">${e.html}</div>`).join('')}`).join('');
}

// Mark scheme shown one mark at a time. R[key] = {n: how many are open, on: which ones you had}
const R={};
const scheme=(key,marks)=>{const r=R[key]||(R[key]={n:0,on:{}});return `<div class="scheme" data-key="${key}">${r.n?`<div class="marks">${marks.slice(0,r.n).map((m,i)=>`<button type="button" class="mark" data-act="had" data-i="${i}" aria-pressed="${!!r.on[i]}"><span class="tick${r.on[i]?' on':''}" aria-hidden="true">${r.on[i]?'✓':''}</span><span>${fmt(m)}</span></button>`).join('')}</div>`:''}
  ${r.n<marks.length?`<button type="button" class="btn soft" data-act="reveal" style="margin-top:${r.n?10:0}px">${r.n?'Show the next step':'Show the first step'}</button>`:''}</div>`};
const had=(key,marks)=>marks.filter((m,i)=>(R[key]?.on||{})[i]).length;

const examPage=x=>`<a class="back" href="#exam">Exam</a>${x.name?`<p class="src">Based on Bac ${x.name.replace(' · ',', question ')}</p>`:''}<h1 tabindex="-1">${fmt(x.title)}</h1><div class="card"><p>${fmt(x.intro)}</p></div>
  <p class="note">Write each answer on paper first. Then open the steps one by one and tick the ones you had.</p>
  ${x.p.map((p,i)=>`${p[2]?`<div class="card"><p>${fmt(p[2])}</p></div>`:''}<div class="card"><p class="kick">${'abcdefghijklmn'[i]}) ${plural(p[1].length,'mark')}</p><h3>${fmt(p[0])}</h3>${p[3]?`<details><summary>How to start</summary><p>${fmt(p[3])}</p></details>`:''}${scheme(x.id+'.'+i,p[1])}</div>`).join('')}
  <div class="card" id="score" role="status"></div>`;
const scoreBox=x=>{const n=x.p.reduce((s,p,i)=>s+had(x.id+'.'+i,p[1]),0),open=x.p.every((p,i)=>R[x.id+'.'+i].n===p[1].length);if(open){S.x[x.id]=n;save()}
  $('#score').innerHTML=`<h2>${n} of ${total(x)} marks</h2><p class="sec">${open?(n===total(x)?'Full marks.':'Read the marks you missed again, then try it once more another day.'):'Open every mark to save your score.'}</p>`};

// Player: runs a lesson or a set of questions, one card at a time.
let P=null;
function start(o){
  P={i:0,first:{},...o};P.n=P.items.length;
  if(o.lesson&&S.at&&S.at.l===o.lesson.id&&S.at.i<P.n)P.i=S.at.i;
  document.body.classList.add('playing');card();
}
function card(){
  const it=P.items[P.i];
  if(!it)return finish();
  P.now={};
  if(P.lesson&&P.i<P.n){S.at={l:P.lesson.id,i:P.i};save()}
  view.className='player';
  view.innerHTML=`<div class="ptop"><button class="x" data-act="close" aria-label="Close">✕</button><div class="pbar" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="${P.items.length}" aria-valuenow="${P.i}"><i style="width:${P.i/P.items.length*100}%"></i></div></div>
  <div class="pbody" tabindex="-1"><div class="pin">${body(it)}</div></div><div class="pfoot">${foot(it)}</div>`;
  const f=it.f&&FIG[it.f]();if(f&&f.mount)f.mount(view.querySelector('.fig'));
  view.querySelector('.pbody').focus({preventScroll:true});
}
const body=it=>{
  const again=P.i>=P.n?'<p class="kick">Once more</p>':P.lesson||!it.l?'':`<p class="kick">${it.kind?it.kind+' · ':''}${it.l.u.name}</p>`;
  if(it.t==='t'){const f=it.f&&FIG[it.f]();return `<h2>${fmt(it.h)}</h2><div class="md">${blocks(it.b)}</div>${f?`<div class="fig">${f.html||f}</div>`:''}${P.lesson&&!P.i&&VIDEOS[P.lesson.id]?`<a class="btn soft" href="#v-${P.lesson.id}">Watch the video · ${VIDEOS[P.lesson.id]}</a>`:''}`}
  const q=`${again}<p class="qtext" id="q">${fmt(it.q)}</p>`;
  if(it.t==='q'){P.now.o=shuffle(it.o.map((x,i)=>i));return `${q}<div class="opts" role="group" aria-labelledby="q">${P.now.o.map(i=>`<button type="button" class="opt" data-act="opt" data-i="${i}"><span>${fmt(it.o[i])}</span></button>`).join('')}</div><div id="fb" role="status"></div>`}
  if(it.t==='n')return `${q}<form class="num"><input id="ans" inputmode="decimal" autocomplete="off" aria-labelledby="q" placeholder="Answer"><span>${fmt(it.u)}</span><button class="btn">Check</button></form><div id="fb" role="status"></div>`;
  if(it.t==='c')return `${q}<p class="sec">Say it or write it down, then check.</p><div id="fb" role="status"></div>`;
  R[it.id]=null;return `${q}<p class="sec">Write it on paper or say it out loud. Then open the marks and tick the ones you had.</p>${scheme(it.id,it.m)}`;
};
const foot=it=>it.t==='t'?'<button class="btn" data-act="next">Continue</button>':it.t==='c'?'<button class="btn" data-act="flip">Show the answer</button>':`<button class="btn" data-act="next" disabled>${{q:'Choose an answer',n:'Type your answer',w:'Open every mark first'}[it.t]}</button>`;

function answered(it,ok){
  if(!(it.id in P.first)){P.first[it.id]=ok;S.q[it.id]=grade(S.q[it.id],ok,today());save()}
  if(!ok)P.items.push(it);   // it comes back at the end until you get it right
}
function feedback(it,ok,extra=''){
  $('#fb').innerHTML=`<div class="fb${ok?'':' no'}"><b>${ok?'Correct':'Not quite'}</b>${extra}${fmt(it.w)}</div>`;
  view.querySelector('.pfoot').innerHTML='<button class="btn" data-act="next">Next</button>';
  $('#fb').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  view.querySelector('.pfoot .btn').focus({preventScroll:true});
}
function check(){
  const it=P.items[P.i],inp=$('#ans'),x=parseNum(inp.value);
  if(isNaN(x)){$('#fb').innerHTML='<p class="note">Type a number, such as 2.87.</p>';inp.focus();return}
  const ok=near(x,it);inp.disabled=true;view.querySelector('.num .btn').remove();answered(it,ok);
  feedback(it,ok,ok?'':`You wrote ${esc(inp.value.trim())}. The answer is ${fmt(`${it.a} ${it.u}`.trim())}.<br>`);
}
function finish(){
  const ids=Object.keys(P.first),right=ids.filter(id=>P.first[id]).length,l=P.lesson;
  if(l){S.done[l.id]=1;S.at=null;save()}
  const nx=l&&nextLesson();
  view.innerHTML=`<div class="ptop"><button class="x" data-act="close" aria-label="Close">✕</button></div>
  <div class="pbody"><div class="pin end"><h1 tabindex="-1">${l?'Lesson done':'Set done'}</h1>${l?`<div class="hero">${strip()}</div>`:''}
  ${ids.length?`<div><p class="big">${right} of ${ids.length}</p><p class="sec">right the first time</p></div>`:''}
  <p>${right===ids.length?'You will see these again in a few days, to keep them fresh.':'The ones you missed come back tomorrow in Practise.'}</p></div></div>
  <div class="pfoot">${nx?`<button class="btn" data-act="go" data-to="l-${nx.id}">Next: ${fmt(nx.title)}</button>`:'<button class="btn" data-act="close">Done</button>'}</div>`;
  view.querySelector('h1').focus({preventScroll:true});
}

function route(){
  const h=location.hash.slice(1)||'learn',[k,...r]=h.split('-'),id=r.join('-');
  P=null;document.body.classList.remove('playing');view.className='';
  const lesson=k==='l'&&LESSONS.find(l=>l.id===id),u=(k==='u'||k==='t')&&UNITS.find(u=>u.id===id),x=EXAM.find(x=>x.id===h),ref=REF.find(r=>r.id===h);
  if(lesson)return start({lesson,items:[...lesson.items],from:'u-'+lesson.u.id});
  if(k==='t'&&u)return start({items:pick(idsOf(id),S.q,today(),10).map(i=>ASK[i]),from:'practise'});
  const d=DECKS.find(d=>d[0]===h);if(d)return start({items:pick(deck(d[1]),S.q,today(),10).map(i=>ASK[i]),from:'practise'});
  if(h==='mix'&&dueIds().length)return start({items:dueIds().slice(0,10).map(i=>ASK[i]),from:'practise'});
  if(h==='missed'&&missedIds().length)return start({items:shuffle(missedIds()).slice(0,10).map(i=>ASK[i]),from:'practise'});
  if(x)x.p.forEach((p,i)=>R[x.id+'.'+i]=null);
  const vid=k==='v'&&VIDEOS[id]&&LESSONS.find(l=>l.id===id);
  if(!vid)route.back=h;
  view.innerHTML=vid?videoPage(vid):k==='u'&&u?unitPage(u):x?examPage(x):ref?refPage(ref):(PAGES[h]||(h==='mix'||h==='missed'?PAGES.practise:PAGES.learn))();
  if(x)scoreBox(x);
  if(vid){const v=view.querySelector('video');
    v.ontimeupdate=()=>{if(!S.v[id]&&v.currentTime>v.duration*.9){S.v[id]=1;save()}}}
  const tab=vid||h==='videos'?'videos':ref||h==='lookup'?'lookup':x||h==='exam'?'exam':/^(practise|mix|missed)$/.test(h)?'practise':'learn';
  document.querySelectorAll('#tabs a').forEach(a=>a.hash==='#'+tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  scrollTo(0,0);
  if(route.ran)view.querySelector('h1').focus({preventScroll:true});route.ran=true;
}
const go=to=>location.hash==='#'+to?route():location.replace('#'+to);

const ACT={
  close(){go(P.from)},
  go(b){go(b.dataset.to)},
  next(){P.i++;card()},
  opt(b){
    const it=P.items[P.i],ok=b.dataset.i==='0';
    view.querySelectorAll('.opt').forEach(o=>{o.disabled=true;const r=o.dataset.i==='0';if(r||o===b){o.classList.add(r?'ok':'bad');o.insertAdjacentHTML('beforeend',`<b class="mk" role="img" aria-label="${r?'Right answer':'Your answer, wrong'}">${r?'✓':'✕'}</b>`)}});
    answered(it,ok);feedback(it,ok);
  },
  flip(){
    $('#fb').innerHTML=`<div class="card md">${blocks(P.items[P.i].a)}</div>`;
    const f=view.querySelector('.pfoot');f.innerHTML='<div class="pair"><button class="btn soft" data-act="knew" data-ok="">Not yet</button><button class="btn" data-act="knew" data-ok="1">I knew it</button></div>';
    f.querySelector('.btn').focus({preventScroll:true});
  },
  knew(b){answered(P.items[P.i],!!b.dataset.ok);P.i++;card()},
  reveal(b){marking(b,r=>{r.n++})},
  had(b){marking(b,r=>{r.on[b.dataset.i]=!r.on[b.dataset.i]},b.dataset.i)},
  async install(){await askInstall.prompt();askInstall=null;route()}
};
function marking(b,change,i){
  const el=b.closest('.scheme'),key=el.dataset.key,x=EXAM.find(x=>key.startsWith(x.id+'.')),marks=x?x.p[+key.slice(x.id.length+1)][1]:ASK[key].m;
  change(R[key]);el.outerHTML=scheme(key,marks);
  const now=view.querySelector(`.scheme[data-key="${key}"]`);
  (i!=null?now.querySelector(`.mark[data-i="${i}"]`):now.querySelector('.mark:last-child')).focus({preventScroll:true});
  if(x)return scoreBox(x);
  if(R[key].n===marks.length)view.querySelector('.pfoot').innerHTML=`<button class="btn" data-act="marked">${had(key,marks)===marks.length?'Next':'Next · I missed some'}</button>`;
}
ACT.marked=()=>{const it=P.items[P.i];answered(it,had(it.id,it.m)===it.m.length);P.i++;card()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled)ACT[b.dataset.act](b)});
document.addEventListener('submit',e=>{e.preventDefault();check()});
document.addEventListener('input',e=>{if(e.target.id==='find')search(e.target.value)});
addEventListener('hashchange',route);
route();
offlineVideos('chemistry',FILMS);

if('serviceWorker' in navigator&&window.top===window&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
