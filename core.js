// Text markup, answer checking and the repetition schedule. No page access here, so it runs in the tests too.
//
// Markup inside a line:  H_2O  10^{-5}  {top//bottom}  √{x}  **bold**  ->  <=>
// Markup by line:        "- " bullet, "1. " step, "= " equation (three spaces between two equations), "! " common mistake, "> Term :: meaning" definition, "~ Bac 2025, A1 a)" source of a worked solution, "| a | b |" table (first row = header)
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

function inline(s){
  let i=0,o='',bold=false;
  const group=()=>{let d=0,j=i;do{if(s[j]==='{')d++;if(s[j]==='}')d--;j++}while(d&&j<s.length);const g=s.slice(i+1,j-1);i=j;return g};
  while(i<s.length){
    const c=s[i];
    if((c==='_'||c==='^')&&i+1<s.length){
      i++;const g=(s[i]==='{'?group():s[i++]).replace(/-/g,'−'),t=c==='_'?'sub':'sup';
      o+=`<${t}>${inline(g)}</${t}>`;
    }else if(c==='√'&&s[i+1]==='{'){i++;o+=`<span class="rad">√<span>${inline(group())}</span></span>`}
    else if(c==='{'){
      const g=group();let d=0,k=-1;
      for(let j=0;j<g.length&&k<0;j++){if(g[j]==='{')d++;else if(g[j]==='}')d--;else if(!d&&g.startsWith('//',j))k=j}
      o+=k<0?inline(g):`<span class="fr"><span>${inline(g.slice(0,k).trim())}</span><span>${inline(g.slice(k+2).trim())}</span></span>`;
    }
    else if(s.startsWith('**',i)){o+=bold?'</b>':'<b>';bold=!bold;i+=2}
    else if(s.startsWith('<=>',i)){o+='⇌';i+=3}
    else if(s.startsWith('->',i)){o+='→';i+=2}
    else{o+=esc(c);i++}
  }
  return o+(bold?'</b>':'');
}
// Keeps units with their number, and bonds such as O–H on one line.
const fmt=s=>inline(s.replace(/([A-Z])–(?=[A-Z])/g,'$1\u2060–\u2060').replace(/ × 10\^/g,'\u00a0×\u00a010^').replace(/mol dm/g,'mol\u00a0dm').replace(/ (cm\^3|dm\^3|mol|g|°C|%)(?![a-z])/g,'\u00a0$1').replace(/ ≈ /g,'\u00a0≈\u00a0'));

function blocks(text){
  const L=text.trim().split('\n').map(x=>x.trim());let o='';
  const run=(re,open,close,item)=>{o+=open;while(L.length&&re.test(L[0]))o+=item(L.shift().replace(re,''));o+=close};
  while(L.length){
    const l=L[0];
    if(!l)L.shift();
    else if(/^- /.test(l))run(/^- /,'<ul>','</ul>',x=>`<li>${fmt(x)}</li>`);
    else if(/^\d+\. /.test(l))run(/^\d+\. /,`<ol start="${parseInt(l)}">`,'</ol>',x=>`<li>${fmt(x)}</li>`);
    else if(/^= /.test(l))o+=`<div class="eq">${L.shift().slice(2).split(/ {3,}/).map(x=>`<span>${fmt(x)}</span>`).join('')}</div>`;
    else if(/^> /.test(l))run(/^> /,'<dl>','</dl>',x=>{const [a,b]=x.split(' :: ');return `<div><dt>${fmt(a)}</dt><dd>${fmt(b)}</dd></div>`});
    else if(/^~ /.test(l))o+=`<p class="src">Based on ${fmt(L.shift().slice(2))}</p>`;
    else if(/^! /.test(l))o+=`<div class="tip"><b>Common mistake</b> ${fmt(L.shift().slice(2))}</div>`;
    else if(l[0]==='|'){let n=0;run(/^\|/,'<div class="tbl"><table>','</table></div>',x=>{const t=n++?'td':'th';return `<tr>${x.replace(/\|$/,'').split('|').map(c=>`<${t}>${fmt(c.trim())}</${t}>`).join('')}</tr>`})}
    else o+=`<p>${fmt(L.shift())}</p>`;
  }
  return o;
}

// A phone set to French or Dutch types a comma for the decimal point.
const parseNum=s=>{const t=s.trim().replace(',','.').replace('−','-');return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(t)?+t:NaN};
// If the unit shows a power of ten (× 10^{-3} mol), the plain number 0.0025 counts as well as 2.5.
const near=(x,q)=>{const m=/^× 10\^\{(-?\d+)\}/.exec(q.u||'');return Math.abs(x-q.a)<=q.tol+1e-9||!!m&&Math.abs(x/10**m[1]-q.a)<=q.tol+1e-9};

// Repetition: a question sits in box 0 (missed) to 4 (known). The box sets how many days until it returns.
const GAP=[1,3,7,14,30];
const today=(d=new Date)=>Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5);
const grade=(old,ok,day)=>{const box=ok?Math.min((old?old[0]:0)+1,4):0;return[box,day+GAP[box]]};
const isDue=(s,day)=>!!s&&s[1]<=day;
// Topic sets: missed or due first, then new questions, then the least well known.
const rank=(s,day)=>!s?1:s[0]===0||isDue(s,day)?0:1+s[0];
const pick=(ids,state,day,n,rnd=Math.random)=>ids.map(id=>[rank(state[id],day)+rnd()*.9,id]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);
const shuffle=(a,rnd=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

// Content helpers. In Q the first option is always the right one; the app shuffles them.
const UNITS=[];
const T=(h,b,f)=>({t:'t',h,b,f});
const Q=(k,q,o,w,f)=>({t:'q',k,q,o,w,f});
const N=(k,q,a,tol,u,w)=>({t:'n',k,q,a,tol,u,w});
const W=(k,q,m)=>({t:'w',k,q,m});
const lesson=(id,title,items)=>({id,title,items:items.map(x=>x.k?{...x,id:id+'.'+x.k}:x)});
const unit=(id,name,about,lessons)=>UNITS.push({id,name,about,lessons});
