// node check.mjs            checks content: every old id still exists, figures exist, markup is clean, equations balance.
// node check.mjs --stamp    does the same, then gives the offline cache a new name, so that phones fetch the new version.
import fs from 'fs';import vm from 'vm';import {createHash} from 'crypto';
const dir=new URL('.',import.meta.url).pathname,read=f=>fs.readFileSync(dir+f,'utf8'),bad=[];
const c=vm.createContext({});
vm.runInContext(['core','fig','content-foundations','content-equilibrium','content-acids','content-oxygen','cards','exam'].map(f=>read(f+'.js')).join('\n')+';this.o={UNITS,CARDS,EXAM,REF,FIG,fmt,blocks,near}',c);
const {UNITS,CARDS,EXAM,REF,FIG,fmt,blocks,near}=c.o,L=UNITS.flatMap(u=>u.lessons),I=L.flatMap(l=>l.items);
const ids=[...L.map(l=>l.id),...I.map(i=>i.id).filter(Boolean),...CARDS.map(x=>x.id),...EXAM.map(x=>x.id),...REF.map(x=>x.id)];
for(const [,id] of /const VIDEOS=\{(.*?)\}/s.exec(read('app.js'))[1].matchAll(/'([\w-]+)':/g)){if(!L.some(l=>l.id===id))bad.push('video without lesson '+id);for(const e of ['mp4','vtt','jpg'])if(!fs.existsSync(`${dir}v/${id}.${e}`))bad.push(`missing v/${id}.${e}`)}
if(new Set(ids).size!==ids.length)bad.push('double id');
for(const id of JSON.parse(read('ids.json')))if(!ids.includes(id))bad.push('lost id '+id);
const texts=[...I.flatMap(i=>[i.h,i.b,i.q,...(i.o||[]),i.w,...(i.m||[])]),...CARDS.flatMap(x=>[x.q,x.a]),...EXAM.flatMap(x=>[x.title,x.intro,...x.p.flatMap(p=>[p[0],...p[1],p[2],p[3]])]),...REF.map(r=>r.b)].filter(Boolean);
for(const t of texts){const h=blocks(t);if(/\{|\}|\*\*|undefined|NaN(?!O)|::|\/\//.test(h.replace(/<[^>]+>/g,'')))bad.push('markup: '+t.slice(0,80))}
for(const i of I){if(i.f){if(!FIG[i.f])bad.push('no figure '+i.f);else{const f=FIG[i.f]();if(/undefined|NaN(?!O)/.test(f.html||f))bad.push('figure '+i.f)}}if(i.t==='q'&&new Set(i.o).size!==i.o.length)bad.push('same options '+i.id)}
// Atoms and charge on both sides of every equation written with full formulae.
const side=s=>{const n={};let q=0;for(let t of s.split(/ \+ /)){t=t.trim().replace(/\((s|l|g|aq)\)/g,'').replace(/ .*/,'').replace(/[–=≡*]/g,'');let k=1;const m=/^(\d+)/.exec(t);if(m){k=+m[1];t=t.slice(m[1].length)}
  const lead=/^\^-(?=[A-Z])/.exec(t);if(lead){q-=k;t=t.slice(2)}
  if(t==='e^-'){q-=k;continue}
  t=t.replace(/\^\{?(\d*)([+-])\}?/g,(_,d,g)=>{q+=k*(+d||1)*(g==='+'?1:-1);return ''});
  const st=[{}];if(!/^([A-Z][a-z]?|\(|\)|_\{\d+\}|_\d)+$/.test(t)||/R|X/.test(t.replace(/Rb|Ra|Ru|Rh/g,'')))return null;
  for(const x of t.matchAll(/([A-Z][a-z]?)(?:_\{?(\d+)\}?)?|(\()|\)(?:_\{?(\d+)\}?)?/g)){if(x[3])st.push({});else if(x[1])st.at(-1)[x[1]]=(st.at(-1)[x[1]]||0)+(+x[2]||1);else{const g=st.pop();for(const e in g)st.at(-1)[e]=(st.at(-1)[e]||0)+g[e]*(+x[4]||1)}}
  for(const e in st[0])n[e]=(n[e]||0)+k*st[0][e]}
  return JSON.stringify([Object.entries(n).filter(x=>x[1]).sort(),q])};
const joined=m=>m.reduce((a,x)=>/^(\+|<=>) /.test(x)?[...a.slice(0,-1),a.at(-1).replace(/ on the left$/,'')+' '+x.replace(/ on the right$/,'')]:[...a,x],[]);
const right=[...I.flatMap(i=>[i.b,i.t==='q'?i.o[0]:'',i.w,...joined(i.m||[])]),...CARDS.map(x=>x.a),...EXAM.flatMap(x=>[x.intro,...x.p.flatMap(p=>[...joined(p[1]),p[2]])]),...REF.map(r=>r.b)].filter(Boolean);
let eq=0;for(const t of right)for(let l of t.split('\n')){l=l.replace(/^(= |\d+\. |- )/,'');for(const part of l.split(/ {3,}|, |: |\. /)){const m=/^([^=<>]+?|.*?[A-Z=]+.*?) (?:<=>|->) (.+?)[.)]?$/.exec(part);if(!m||/\b(orange|purple|blue)\b/.test(part))continue;const a=side(m[1]),b=side(m[2]);if(!a||!b||/^A( |$)/.test(m[1]))continue;eq++;if(a!==b)bad.push('not balanced: '+part)}}
if(!near(2.5,{a:2.5,tol:.02})||near(3,{a:2.5,tol:.02}))bad.push('near');
console.log(`${L.length} lessons, ${I.filter(i=>i.id).length} questions, ${CARDS.length} cards, ${EXAM.length} exam sets, ${eq} equations balanced or listed below`);
if(bad.length){console.log(bad.join('\n'));process.exit(1)}
if(process.argv.includes('--stamp')){
  const ids=[.../const VIDEOS=\{(.*?)\}/s.exec(read('app.js'))[1].matchAll(/'([\w-]+)':/g)].map(m=>m[1]),films=ids.map(id=>{const b=fs.readFileSync(`${dir}v/${id}.mp4`);return `'${id}':[${b.length},'${createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex').slice(0,8)}']`});
  fs.writeFileSync(dir+'app.js',read('app.js').replace(/^const FILMS=.*$/m,`const FILMS={${films}};`));
  const sw=read('sw.js'),h=createHash('sha256');for(const f of /FILES=\[(.*?)\]/.exec(sw)[1].match(/'[^']+'/g).map(s=>s.slice(1,-1)).filter(f=>f!=='./'))h.update(fs.readFileSync(dir+f));
  fs.writeFileSync(dir+'sw.js',sw.replace(/chemistry-[0-9a-f]{10}/,'chemistry-'+h.digest('hex').slice(0,10)));console.log('stamped')}
