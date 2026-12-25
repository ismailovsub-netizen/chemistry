// Diagrams and graphs. FIG[name] returns markup, or {html, mount(el)} when it needs the page.
// Colours come from app.css, so every figure follows light and dark mode.
const MECH={
  sn1:`<text x="112" y="70" text-anchor="end">(CH<tspan dy="5" font-size="13">3</tspan><tspan dy="-5">)</tspan><tspan dy="5" font-size="13">3</tspan><tspan dy="-5">C</tspan></text>
    <line class="b" x1="116" y1="70" x2="140" y2="70"></line>
    <text x="152" y="70" text-anchor="middle">O</text>
    <circle class="lp" cx="147" cy="55" r="1.9"></circle><circle class="lp" cx="157" cy="55" r="1.9"></circle><circle class="lp" cx="147" cy="85" r="1.9"></circle><circle class="lp" cx="157" cy="85" r="1.9"></circle>
    <line class="b" x1="164" y1="70" x2="184" y2="70"></line>
    <text x="193" y="70" text-anchor="middle">H</text>
    <text x="226" y="70" text-anchor="middle">+</text>
    <text x="258" y="70" text-anchor="middle">H</text>
    <line class="b" x1="268" y1="70" x2="290" y2="70"></line>
    <text x="306" y="70" text-anchor="middle">Br</text>
    <path class="cu" d="M152,50 C168,14 238,14 255,55"></path>
    <path class="cu" d="M279,76 C281,100 300,102 305,85"></path>
    <text x="366" y="70" text-anchor="middle" style="font-size:26px">⇌</text>
    <text x="500" y="70" text-anchor="end">(CH<tspan dy="5" font-size="13">3</tspan><tspan dy="-5">)</tspan><tspan dy="5" font-size="13">3</tspan><tspan dy="-5">C</tspan></text>
    <line class="b" x1="504" y1="70" x2="528" y2="70"></line>
    <text x="540" y="70" text-anchor="middle">O</text>
    <text class="q" x="554" y="55" text-anchor="middle">+</text>
    <circle class="lp" cx="535" cy="85" r="1.9"></circle><circle class="lp" cx="545" cy="85" r="1.9"></circle>
    <line class="b" x1="540" y1="61" x2="540" y2="44"></line>
    <text x="540" y="34" text-anchor="middle">H</text>
    <line class="b" x1="552" y1="70" x2="572" y2="70"></line>
    <text x="581" y="70" text-anchor="middle">H</text>
    <text x="600" y="70">+ Br<tspan dy="-7" font-size="13">−</tspan></text>
    <text x="112" y="190" text-anchor="end">(CH<tspan dy="5" font-size="13">3</tspan><tspan dy="-5">)</tspan><tspan dy="5" font-size="13">3</tspan><tspan dy="-5">C</tspan></text>
    <line class="b" x1="116" y1="190" x2="140" y2="190"></line>
    <text x="152" y="190" text-anchor="middle">O</text>
    <text class="q" x="166" y="175" text-anchor="middle">+</text>
    <line class="b" x1="152" y1="181" x2="152" y2="164"></line>
    <text x="152" y="154" text-anchor="middle">H</text>
    <line class="b" x1="164" y1="190" x2="184" y2="190"></line>
    <text x="193" y="190" text-anchor="middle">H</text>
    <path class="cu" d="M127,196 C129,222 149,224 151,206"></path>
    <line class="ar" x1="222" y1="190" x2="280" y2="190"></line>
    <text class="s" x="251" y="176" text-anchor="middle">slow</text>
    <text x="360" y="190" text-anchor="middle">C</text>
    <text class="q" x="373" y="177" text-anchor="middle">+</text>
    <line class="b" x1="360" y1="181" x2="360" y2="160"></line>
    <text x="360" y="148" text-anchor="middle">CH<tspan dy="5" font-size="13">3</tspan></text>
    <line class="b" x1="352" y1="197" x2="332" y2="213"></line>
    <text x="314" y="224" text-anchor="middle">H<tspan dy="5" font-size="13">3</tspan><tspan dy="-5">C</tspan></text>
    <line class="b" x1="368" y1="197" x2="388" y2="213"></line>
    <text x="408" y="224" text-anchor="middle">CH<tspan dy="5" font-size="13">3</tspan></text>
    <text x="450" y="190">+ H<tspan dy="5" font-size="13">2</tspan><tspan dy="-5">O</tspan></text>
    <text class="s" x="530" y="190">flat C<tspan dy="-5" font-size="10">+</tspan><tspan dy="5">: sp</tspan><tspan dy="-5" font-size="10">2</tspan><tspan dy="5">, 120°</tspan></text>
    <text x="40" y="314" text-anchor="middle">Br</text>
    <text class="q" x="40" y="296" text-anchor="middle">−</text>
    <circle class="lp" cx="58" cy="309" r="1.9"></circle><circle class="lp" cx="58" cy="319" r="1.9"></circle>
    <path class="cu" d="M64,310 C82,286 118,286 138,308"></path>
    <text x="150" y="314" text-anchor="middle">C</text>
    <text class="q" x="163" y="301" text-anchor="middle">+</text>
    <line class="b" x1="150" y1="305" x2="150" y2="286"></line>
    <text x="150" y="276" text-anchor="middle">CH<tspan dy="5" font-size="13">3</tspan></text>
    <line class="b" x1="142" y1="321" x2="124" y2="335"></line>
    <text x="104" y="344" text-anchor="middle">H<tspan dy="5" font-size="13">3</tspan><tspan dy="-5">C</tspan></text>
    <line class="b" x1="158" y1="321" x2="176" y2="335"></line>
    <text x="196" y="344" text-anchor="middle">CH<tspan dy="5" font-size="13">3</tspan></text>
    <line class="ar" x1="236" y1="314" x2="294" y2="314"></line>
    <text class="s" x="265" y="300" text-anchor="middle">fast</text>
    <text x="404" y="314" text-anchor="end">(CH<tspan dy="5" font-size="13">3</tspan><tspan dy="-5">)</tspan><tspan dy="5" font-size="13">3</tspan><tspan dy="-5">C</tspan></text>
    <line class="b" x1="408" y1="314" x2="432" y2="314"></line>
    <text x="448" y="314" text-anchor="middle">Br</text>
    <text class="s" x="330" y="344">2-bromo-2-methylpropane</text>`,
  sn2:`<text x="36" y="100" text-anchor="middle">Br</text>
    <text class="q" x="36" y="82" text-anchor="middle">−</text>
    <circle class="lp" cx="55" cy="95" r="1.9"></circle><circle class="lp" cx="55" cy="105" r="1.9"></circle>
    <path class="cu" d="M60,96 C82,70 118,70 138,92"></path>
    <text x="150" y="100" text-anchor="middle">C</text>
    <line class="b" x1="144" y1="89" x2="131" y2="72"></line><text x="124" y="62" text-anchor="middle">H</text>
    <line class="b" x1="142" y1="110" x2="127" y2="128"></line><text x="118" y="140" text-anchor="middle">H</text>
    <line class="b" x1="151" y1="112" x2="154" y2="134"></line><text x="158" y="150" text-anchor="middle">CH<tspan dy="5" font-size="13">3</tspan></text>
    <line class="b" x1="162" y1="100" x2="190" y2="100"></line>
    <text x="202" y="100" text-anchor="middle">O</text>
    <text class="q" x="216" y="86" text-anchor="middle">+</text>
    <line class="b" x1="208" y1="89" x2="220" y2="73"></line><text x="226" y="64" text-anchor="middle">H</text>
    <line class="b" x1="208" y1="111" x2="220" y2="127"></line><text x="226" y="136" text-anchor="middle">H</text>
    <path class="cu" d="M176,106 C180,130 198,130 201,113"></path>
    <line class="ar" x1="250" y1="100" x2="300" y2="100"></line>
    <path class="br" d="M322,40 L314,40 L314,162 L322,162"></path>
    <text x="346" y="100" text-anchor="middle">Br</text>
    <text class="q" x="346" y="78" text-anchor="middle">δ−</text>
    <line class="d" x1="360" y1="100" x2="394" y2="100"></line>
    <text x="406" y="100" text-anchor="middle">C</text>
    <line class="b" x1="406" y1="89" x2="406" y2="70"></line><text x="406" y="58" text-anchor="middle">H</text>
    <line class="b" x1="400" y1="111" x2="388" y2="129"></line><text x="382" y="141" text-anchor="middle">H</text>
    <line class="b" x1="412" y1="111" x2="424" y2="129"></line><text x="434" y="143" text-anchor="middle">CH<tspan dy="5" font-size="13">3</tspan></text>
    <line class="d" x1="418" y1="100" x2="452" y2="100"></line>
    <text x="456" y="100">OH<tspan dy="5" font-size="13">2</tspan></text>
    <text class="q" x="472" y="78" text-anchor="middle">δ+</text>
    <path class="br" d="M500,40 L508,40 L508,162 L500,162"></path>
    <text x="520" y="44" style="font-size:16px">‡</text>
    <line class="ar" x1="540" y1="100" x2="590" y2="100"></line>
    <text x="614" y="100" text-anchor="middle">Br</text>
    <line class="b" x1="628" y1="100" x2="652" y2="100"></line>
    <text x="664" y="100" text-anchor="middle">C</text>
    <line class="b" x1="670" y1="89" x2="683" y2="72"></line><text x="690" y="62" text-anchor="middle">H</text>
    <line class="b" x1="672" y1="110" x2="687" y2="128"></line><text x="696" y="140" text-anchor="middle">H</text>
    <line class="b" x1="663" y1="112" x2="660" y2="134"></line><text x="656" y="150" text-anchor="middle">CH<tspan dy="5" font-size="13">3</tspan></text>
    <text x="730" y="100">+ H<tspan dy="5" font-size="13">2</tspan><tspan dy="-5">O</tspan></text>
    <text class="s" x="406" y="186" text-anchor="middle">transition state (trigonal bipyramid)</text>
    <text class="s" x="664" y="186" text-anchor="middle">inverted</text>`,
  e2:`<text x="86" y="52" text-anchor="end">HSO<tspan dy="5" font-size="13">4</tspan></text>
    <text class="q" x="92" y="38" text-anchor="middle">−</text>
    <circle class="lp" cx="96" cy="49" r="1.9"></circle><circle class="lp" cx="96" cy="59" r="1.9"></circle>
    <path class="cu" d="M101,54 C122,44 146,48 161,68"></path>
    <text x="170" y="120" text-anchor="middle">C</text>
    <line class="b" x1="170" y1="109" x2="170" y2="84"></line><text x="170" y="74" text-anchor="middle">H</text>
    <line class="b" x1="158" y1="120" x2="138" y2="120"></line><text x="128" y="120" text-anchor="middle">H</text>
    <line class="b" x1="170" y1="131" x2="170" y2="154"></line><text x="170" y="166" text-anchor="middle">H</text>
    <line class="b" x1="182" y1="120" x2="238" y2="120"></line>
    <text x="250" y="120" text-anchor="middle">C</text>
    <line class="b" x1="250" y1="109" x2="250" y2="84"></line><text x="250" y="74" text-anchor="middle">H</text>
    <line class="b" x1="250" y1="131" x2="250" y2="154"></line><text x="250" y="166" text-anchor="middle">H</text>
    <line class="b" x1="262" y1="120" x2="298" y2="120"></line>
    <text x="310" y="120" text-anchor="middle">O</text>
    <text class="q" x="324" y="105" text-anchor="middle">+</text>
    <line class="b" x1="316" y1="109" x2="328" y2="93"></line><text x="334" y="84" text-anchor="middle">H</text>
    <line class="b" x1="316" y1="131" x2="328" y2="147"></line><text x="334" y="156" text-anchor="middle">H</text>
    <path class="cu" d="M176,96 C196,92 208,100 210,114"></path>
    <path class="cu" d="M280,126 C283,150 303,150 307,133"></path>
    <text class="s" x="170" y="190" text-anchor="middle">β-carbon</text>
    <text class="s" x="250" y="190" text-anchor="middle">α-carbon</text>
    <line class="ar" x1="380" y1="120" x2="440" y2="120"></line>
    <text class="s" x="410" y="104" text-anchor="middle">170 °C</text>
    <text x="456" y="120">H<tspan dy="5" font-size="13">2</tspan><tspan dy="-5">C=CH</tspan><tspan dy="5" font-size="13">2</tspan><tspan dy="-5"> + H</tspan><tspan dy="5" font-size="13">2</tspan><tspan dy="-5">O + H</tspan><tspan dy="5" font-size="13">2</tspan><tspan dy="-5">SO</tspan><tspan dy="5" font-size="13">4</tspan></text>`,
  hcn:`<text x="80" y="90" text-anchor="end">N≡C</text>
    <text class="q" x="82" y="72" text-anchor="middle">−</text>
    <circle class="lp" cx="86" cy="85" r="1.9"></circle><circle class="lp" cx="86" cy="95" r="1.9"></circle>
    <path class="cu" d="M90,86 C108,58 146,58 161,82"></path>
    <text x="172" y="90" text-anchor="middle">C</text>
    <text class="q" x="186" y="72" text-anchor="middle">δ+</text>
    <line class="b" x1="166" y1="80" x2="154" y2="64"></line><text x="148" y="54" text-anchor="middle">H</text>
    <line class="b" x1="166" y1="100" x2="154" y2="116"></line><text x="144" y="128" text-anchor="middle">H<tspan dy="5" font-size="13">3</tspan><tspan dy="-5">C</tspan></text>
    <line class="b" x1="184" y1="86" x2="220" y2="86"></line><line class="b" x1="184" y1="94" x2="220" y2="94"></line>
    <text x="232" y="90" text-anchor="middle">O</text>
    <text class="q" x="252" y="70" text-anchor="middle">δ−</text>
    <circle class="lp" cx="246" cy="85" r="1.9"></circle><circle class="lp" cx="246" cy="95" r="1.9"></circle>
    <path class="cu" d="M202,84 C204,62 226,60 230,76"></path>
    <line class="ar" x1="290" y1="90" x2="340" y2="90"></line>
    <text x="420" y="90" text-anchor="end">N≡C</text>
    <line class="b" x1="424" y1="90" x2="438" y2="90"></line>
    <text x="450" y="90" text-anchor="middle">C</text>
    <line class="b" x1="450" y1="79" x2="450" y2="60"></line><text x="450" y="48" text-anchor="middle">H</text>
    <line class="b" x1="450" y1="101" x2="450" y2="120"></line><text x="450" y="132" text-anchor="middle">CH<tspan dy="5" font-size="13">3</tspan></text>
    <line class="b" x1="462" y1="90" x2="486" y2="90"></line>
    <text x="498" y="90" text-anchor="middle">O</text>
    <text class="q" x="511" y="74" text-anchor="middle">−</text>
    <text class="s" x="540" y="90">tetrahedral, sp<tspan dy="-5" font-size="10">3</tspan></text>
    <text x="200" y="230" text-anchor="end">NC–CH(CH<tspan dy="5" font-size="13">3</tspan><tspan dy="-5">)–O</tspan></text>
    <text class="q" x="205" y="213" text-anchor="middle">−</text>
    <circle class="lp" cx="208" cy="225" r="1.9"></circle><circle class="lp" cx="208" cy="235" r="1.9"></circle>
    <text x="232" y="230" text-anchor="middle">+</text>
    <text x="262" y="230" text-anchor="middle">H</text>
    <line class="b" x1="272" y1="230" x2="296" y2="230"></line>
    <text x="318" y="230" text-anchor="middle">CN</text>
    <path class="cu" d="M212,222 C224,194 250,194 258,216"></path>
    <path class="cu" d="M284,236 C287,260 310,260 315,244"></path>
    <line class="ar" x1="352" y1="230" x2="402" y2="230"></line>
    <text x="416" y="230">CH<tspan dy="5" font-size="13">3</tspan><tspan dy="-5">CH(OH)CN + CN</tspan><tspan dy="-7" font-size="13">−</tspan></text>
    <text class="s" x="416" y="262">2-hydroxypropanenitrile</text>`,
};
// Each card shows one step, cut out of the full mechanism drawing with its viewBox.
const step=(m,...cuts)=>`<div class="mech">${cuts.map(([box,label])=>`<svg viewBox="${box}" role="img" aria-label="${label}" style="aspect-ratio:${box.split(' ')[2]}/${box.split(' ')[3]};max-width:${Math.round(box.split(' ')[2]*1.15)}px">${MECH[m]}</svg>`).join('<div class="down" aria-hidden="true">↓</div>')}</div>`;

const bars=(rows,max,unit)=>`<div class="bars">${rows.map(([n,v,s])=>`<div><span>${fmt(n)}</span><i><b style="width:${Math.max(1,v/max*100)}%"></b></i><span>${s??v}${unit||''}</span></div>`).join('')}</div>`;

// Universal indicator colours, pH 0 to 14.
const UI=['#e8202a','#ee3b24','#f47a20','#fbb316','#f6e517','#c4d82e','#8bc53f','#3ba74a','#1e9c74','#1d8fb1','#2867b2','#3a4aa0','#4b3a94','#5d2a87','#6b1f7a'];

// Line graph. o: {xmax, ymax, ymin, yt, xt, xl, yl, h, lines:[{f, c, lab, at, dy, dash}], bg(x,y), fg(x,y)}
function graph(o){
  const W=340,H=o.h||230,L=o.yt.length?50:28,R=12,T=14,B=o.xt?48:32,y0=o.ymin||0;
  const x=t=>L+t/o.xmax*(W-L-R),y=v=>T+(o.ymax-v)/(o.ymax-y0)*(H-T-B);
  let s=o.bg?o.bg(x,y,H-B,T):'';
  for(const v of o.yt)s+=`<line class="g" x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${String(v).replace('-','−')}</text>`;
  for(const v of o.xt||[])s+=`<text x="${x(v)}" y="${H-B+18}" text-anchor="middle">${v}</text>`;
  s+=`<path class="ax" d="M${L} ${T}V${H-B}H${W-R}"/><text x="${(L+W-R)/2}" y="${H-8}" text-anchor="middle">${o.xl}</text><text transform="translate(13 ${(T+H-B)/2}) rotate(-90)" text-anchor="middle">${o.yl}</text>`;
  for(const l of o.lines){
    let d='';for(let i=0;i<=240;i++){const t=i/240*o.xmax;d+=(i?'L':'M')+x(t).toFixed(1)+' '+y(l.f(t)).toFixed(1)}
    s+=`<path d="${d}" class="ln" style="stroke:${l.c}"${l.dash?' stroke-dasharray="6 5"':''}/>`;
    if(l.lab){const at=l.at??o.xmax;s+=`<text class="lb" x="${x(at)+(l.at==null?-2:6)}" y="${y(l.f(at))+(l.dy??-8)}" text-anchor="${l.at==null?'end':'start'}" style="fill:${l.c}">${l.lab}</text>`}
  }
  s+=o.fg?o.fg(x,y,H-B,T):'';
  return `<svg class="graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.alt}">${s}</svg>`;
}
const INK='var(--label)',C2='var(--fig2)',AC='var(--accent-text)';

// N2O4 <=> 2NO2. a=[N2O4], b=[NO2]. Moving s forward solves (b+2s)^2 = K(a-s).
const settle=(a,b,K)=>{const s=(-(4*b+K)+Math.sqrt(K*K+8*K*b+16*K*a))/8;return[a-s,b+2*s]};
const CHANGES=[
  ['Halve the volume',[.8,.4,.2],[1.6,.8,.2],'Every concentration doubles at once. Then it shifts **left**, to fewer moles of gas.'],
  ['Heat to 142 °C',[.8,.4,.2],[.8,.4,3.4],'Heating favours the endothermic direction, so it shifts **right**. K_c rises from 0.2 to 3.4.'],
  ['Cool to 100 °C',[.41,1.18,3.4],[.41,1.18,.2],'Cooling favours the exothermic direction, so it shifts **left**. K_c falls from 3.4 to 0.2.'],
  ['Add N₂O₄',[.8,.4,.2],[1.2,.4,.2],'A reactant was added, so it shifts **right** to use some of it up.'],
  ['Remove NO₂',[.8,.4,.2],[.8,.2,.2],'A product was removed, so it shifts **right** to replace it.'],
  ['Add a catalyst',[.8,.4,.2],[.8,.4,.2],'Both directions speed up equally. **Nothing shifts.**']];
function changeView(i){
  const [n,[a0,b0],[a1,b1,K1],why]=CHANGES[i],[a2,b2]=settle(a1,b1,K1),R=t=>Math.exp(-(t-3)/.7),tube=b=>`color-mix(in srgb, #a0521d ${Math.round(b/1.3*100)}%, transparent)`;
  return graph({alt:`Concentrations before and after this change: ${n}`,xmax:10,ymax:2,yt:[0,.5,1,1.5,2],xl:'time',yl:'mol dm⁻³',
    lines:[{f:t=>t<3?a0:a2+(a1-a2)*R(t),c:INK,lab:'[N₂O₄]',dy:a2>b2?-8:18},{f:t=>t<3?b0:b2+(b1-b2)*R(t),c:C2,lab:'[NO₂]',dy:b2>a2?-8:18}],
    fg:(x,y,b,t)=>`<line class="mk" x1="${x(3)}" x2="${x(3)}" y1="${t}" y2="${b}"/>`})
    +`<div class="tubes"><span><i style="background:${tube(b0)}"></i>before</span><span><i style="background:${tube(b2)}"></i>after</span></div><p>${fmt(why)}</p>`;
}

// Titration of 20.0 cm3 of 0.100 M with 0.100 M. Exact pH from the charge balance, by bisection on log[H3O+].
const solvePH=(na,cl,a,Ka,b,KaB)=>{let lo=-15.5,hi=1.5;for(let i=0;i<50;i++){const m=(lo+hi)/2,h=10**m;(h+na+b*h/(h+KaB)-1e-14/h-cl-a*Ka/(Ka+h))>0?hi=m:lo=m}return -(lo+hi)/2};
const TITR=[
  ['Strong acid',v=>solvePH(.1*v/(20+v),2/(20+v),0,1,0,1),null,'HCl with NaOH. Almost flat, then a very big jump. At E the flask holds only spectator ions: pH 7.'],
  ['Weak acid',v=>solvePH(.1*v/(20+v),0,2/(20+v),1.8e-5,0,1),4.74,'CH_3COOH with NaOH. Starts higher, has a buffer zone, and E is above 7 because CH_3COO^- is a weak base.'],
  ['Weak base',v=>solvePH(0,.1*v/(20+v),0,1,2/(20+v),5.6e-10),9.25,'NH_3 with HCl. The curve goes down, and E is below 7 because NH_4^+ is a weak acid.']];
function titrView(i){
  const [n,f,pKa,why]=TITR[i],pe=f(20),up=i<2;
  return graph({alt:`Titration curve: ${n}. pH at equivalence ${pe.toFixed(1)}`,xmax:40,ymax:14,yt:[0,2,4,6,8,10,12,14],xt:[0,10,20,30,40],xl:'volume added (cm³)',yl:'pH',h:270,
    bg:(x,y,b,t)=>pKa?`<rect class="zone" x="${x(20/11)}" width="${x(200/11)-x(20/11)}" y="${t}" height="${b-t}"/><text class="lb" x="${x(10)}" y="${up?t+14:b-8}" text-anchor="middle" style="fill:${AC}">buffer zone</text>`:'',
    lines:[{f,c:INK}],
    fg:(x,y,b)=>`<line class="mk" x1="${x(20)}" x2="${x(20)}" y1="${y(pe)}" y2="${b}"/><circle class="pt" cx="${x(20)}" cy="${y(pe)}" r="5"/><text class="lb" x="${x(20)+9}" y="${y(pe)+(up?14:-6)}">E: pH ${pe.toFixed(1)}</text>`
      +(pKa?`<circle class="pt" cx="${x(10)}" cy="${y(pKa)}" r="5"/><text class="lb" x="${x(10)}" y="${y(pKa)+(up?22:-12)}" text-anchor="middle">½E: pH = pK<tspan dy="3" font-size="10">a</tspan></text>`:'')})+`<p>${fmt(why)}</p>`;
}

function energyView(i){
  const r=.5,p=i?.78:.18,e=pk=>t=>{if(t<.15)return r;if(t>.85)return p;const u=(t-.15)/.7;return u<.5?r+(pk-r)*(1-Math.cos(2*Math.PI*u))/2:p+(pk-p)*(1+Math.cos(Math.PI*(2*u-1)))/2};
  return graph({alt:i?'Endothermic energy profile: products higher than reactants':'Exothermic energy profile: products lower than reactants',xmax:1,ymax:1.05,yt:[],xl:'reaction progress',yl:'energy',lines:[{f:e(.96),c:INK},{f:e(i?.86:.72),c:AC,dash:1}],
    fg:(x,y)=>`<text x="${x(.02)}" y="${y(r)-8}">reactants</text><text x="${x(.99)}" y="${y(p)+(i?-8:16)}" text-anchor="end">products</text><line class="mk" x1="${x(.15)}" x2="${x(.94)}" y1="${y(r)}" y2="${y(r)}"/><path class="ar" d="M${x(.94)} ${y(r)}V${y(p)+(i?5:-5)}"/><text class="lb" x="${x(.92)}" y="${y((r+p)/2)+4}" text-anchor="end">ΔH ${i?'&gt;':'&lt;'} 0</text>`})
    +'<p class="note">Dashed: the same reaction with a catalyst. The height from the reactants to the top is the activation energy.</p>';
}

// A row of choices above a view that redraws.
const pickView=(names,view)=>({html:`<div class="chips" role="group" aria-label="Choose">${names.map((n,i)=>`<button type="button" class="chip" data-i="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="view" aria-live="polite">${view(0)}</div>`,
  mount(el){el.querySelector('.chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;el.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));el.querySelector('.view').innerHTML=view(+b.dataset.i)})}});

const IND=[['Methyl orange',3.1,4.4,'#e53935','#f9c02a','red to yellow'],['Methyl red',4.4,6.2,'#e53935','#f2d43a','red to yellow'],['Bromothymol blue',6,7.6,'#e8c50e','#1e63d6','yellow to blue'],['Phenolphthalein',8.2,9.8,'#f4f4f4','#e0218a','colourless to pink']];
const BP=[['Alkanes','--s1',[[1,-161],[2,-88],[3,-42],[4,0]]],['Aldehydes','--s2',[[1,-19],[2,21],[3,48],[4,75]]],['Alcohols','--s4',[[1,65],[2,78],[3,97],[4,118]]],['Carboxylic acids','--s5',[[1,101],[2,118],[3,141],[4,164]]]];
const E=t=>Math.exp(-t/1.2);

const FIG={
  en:()=>bars([['F',3.98],['O',3.44],['Cl',3.16],['N',3.04],['Br',2.96],['I',2.66],['C',2.55],['H',2.2]].map(([n,v])=>[n,v,v.toFixed(2)]),4),
  bp3:()=>bars([['Butane: London only',0],['Propanone: + dipole–dipole',56],['Propan-1-ol: + hydrogen bonds',97]],100,' °C'),
  energy:()=>pickView(['Exothermic','Endothermic'],energyView),
  butanol:()=>`<div class="two"><figure><svg class="mol" viewBox="0 0 350 130" role="img" aria-label="Displayed formula of butan-1-ol, showing every bond"><g class="b"><line x1="34" y1="65" x2="56" y2="65"></line><line x1="84" y1="65" x2="116" y2="65"></line><line x1="144" y1="65" x2="176" y2="65"></line><line x1="204" y1="65" x2="236" y2="65"></line><line x1="264" y1="65" x2="286" y2="65"></line><line x1="314" y1="65" x2="326" y2="65"></line>
    <line x1="70" y1="51" x2="70" y2="31"></line><line x1="70" y1="79" x2="70" y2="99"></line><line x1="130" y1="51" x2="130" y2="31"></line><line x1="130" y1="79" x2="130" y2="99"></line><line x1="190" y1="51" x2="190" y2="31"></line><line x1="190" y1="79" x2="190" y2="99"></line><line x1="250" y1="51" x2="250" y2="31"></line><line x1="250" y1="79" x2="250" y2="99"></line></g>
    <text x="24" y="65">H</text><text x="70" y="65">C</text><text x="130" y="65">C</text><text x="190" y="65">C</text><text x="250" y="65">C</text><text x="300" y="65">O</text><text x="338" y="65">H</text>
    <text x="70" y="20">H</text><text x="70" y="112">H</text><text x="130" y="20">H</text><text x="130" y="112">H</text><text x="190" y="20">H</text><text x="190" y="112">H</text><text x="250" y="20">H</text><text x="250" y="112">H</text></svg><figcaption>Displayed: every bond</figcaption></figure><figure><svg class="mol" viewBox="0 0 240 100" role="img" aria-label="Skeletal formula of butan-1-ol: a zigzag of four carbons ending in OH"><polyline class="b" fill="none" points="20,72 66,42 112,72 158,42 196,66"></polyline><text x="214" y="70">OH</text></svg><figcaption>Skeletal</figcaption></figure></div>`,
  rates:()=>graph({alt:'Forward rate falls and reverse rate rises until they are equal',xmax:10,ymax:1.1,yt:[],xl:'time',yl:'rate',lines:[{f:t=>.35+.65*E(t),c:INK,lab:'forward',at:.9,dy:-8},{f:t=>.35*(1-E(t)),c:C2,lab:'reverse',at:1,dy:20}],bg:(x,y,b,t)=>`<rect class="zone" x="${x(5)}" width="${x(10)-x(5)}" y="${t}" height="${b-t}"/><text class="lb" x="${x(7.5)}" y="${y(.72)}" text-anchor="middle">equal rates:</text><text class="lb" x="${x(7.5)}" y="${y(.72)+16}" text-anchor="middle">equilibrium</text>`}),
  conc:()=>pickView(['Start with N₂O₄','Start with NO₂'],i=>graph({alt:`Starting with ${i?'NO2':'N2O4'}, the mixture ends at 0.8 N2O4 and 0.4 NO2`,xmax:10,ymax:2.2,yt:[0,.4,.8,1.2,1.6,2],xl:'time',yl:'mol dm⁻³',lines:[{f:t=>i?.8*(1-E(t)):.8+.2*E(t),c:INK,lab:'[N₂O₄] = 0.8'},{f:t=>i?.4+1.6*E(t):.4*(1-E(t)),c:C2,lab:'[NO₂] = 0.4',dy:18}]})),
  explore:()=>pickView(CHANGES.map(c=>c[0]),changeView),
  phscale:()=>`<div class="phs" role="img" aria-label="pH scale from 0, red and acidic, through 7, green and neutral, to 14, violet and basic">${UI.map((c,i)=>`<i style="background:${c};color:${i>1&&i<7?'#000':'#fff'}">${i}</i>`).join('')}</div><div class="phl"><span>acidic</span><span>neutral</span><span>basic</span></div>${bars([['Lemon juice',2],['Vinegar',3],['Pure water',7],['Baking soda',8.3],['Bleach',12]].map(([n,v])=>[n,v,'pH '+v]),14)}`,
  ladder:()=>`<p class="note">pK_a at 25 °C. Shorter bar, stronger acid.</p>`.replace('K_a','K<sub>a</sub>')+bars([['HSO_4^-',1.92],['HF',3.17],['HCOOH',3.75],['CH_3COOH',4.74],['H_2CO_3',6.37],['NH_4^+',9.25],['HCN',9.31]].map(([n,v])=>[n,v,v.toFixed(2)]),10),
  bufzone:()=>`<div class="bz" role="img" aria-label="Below pH 3.74 ethanoic acid dominates, above 5.74 ethanoate dominates, between them the mixture is a buffer"><div><b>${fmt('CH_3COOH')}</b><b class="mid">buffer</b><b>${fmt('CH_3COO^-')}</b></div><p><span>3.74</span><span>${fmt('pK_a 4.74')}</span><span>5.74</span></p></div>`,
  apparatus:()=>`<svg class="app" viewBox="0 0 360 262" role="img" aria-label="Titration apparatus: a burette above a conical flask on a magnetic stirrer, with a pH probe"><rect x="112" y="50" width="16" height="114" fill="var(--accent)" opacity=".35"></rect>
    <path d="M96 228h48l5 8H91z" fill="var(--accent)" opacity=".4"></path>
    <g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <path d="M16 254h190M40 254V14M40 40h72"></path>
    <rect x="112" y="14" width="16" height="152" rx="3"></rect>
    <path d="M120 166v18M113 174h14"></path>
    <path d="M112 190v12l-22 34h60l-22-34v-12"></path>
    <rect x="80" y="236" width="80" height="12" rx="2"></rect>
    <path d="M156 112l-14 118" stroke-width="3"></path>
    </g>
    <g fill="currentColor" font-size="13" >
    <text x="48" y="34">clamp</text>
    <text x="136" y="30">burette: titrant of known c</text>
    <text x="136" y="46">read to ±0.05 cm³</text>
    <text x="162" y="118">pH probe</text>
    <text x="162" y="134">(or 2–3 drops of indicator)</text>
    <text x="160" y="206">conical flask: analyte,</text>
    <text x="160" y="222">volume V<tspan dy="3" font-size="10">A</tspan><tspan dy="-3"> by pipette</tspan></text>
    <text x="166" y="246">magnetic stirrer</text>
    </g></svg>`,
  titr:()=>pickView(TITR.map(t=>t[0]),titrView),
  indbars:()=>`<div class="ind">${IND.map(([n,a,b,c,d,w])=>`<div><span><b>${n}</b> ${a.toFixed(1)}–${b.toFixed(1)}</span><i><b style="left:${a/14*100}%;width:${(b-a)/14*100}%;background:linear-gradient(90deg,${c},${d})"></b></i><span class="note">${w}</span></div>`).join('')}<p class="phl"><span>pH 0</span><span>7</span><span>14</span></p></div>`,
  bpchart:()=>graph({alt:'Boiling point against number of carbons for alkanes, aldehydes, alcohols and carboxylic acids',xmax:5.4,ymax:180,ymin:-180,yt:[-180,-120,-60,0,60,120,180],xt:[1,2,3,4],xl:'number of carbon atoms',yl:'boiling point (°C)',h:290,lines:[],
    fg:(x,y)=>BP.map(([n,c,d])=>`<path class="ln" style="stroke:var(${c})" d="${d.map((p,i)=>(i?'L':'M')+x(p[0])+' '+y(p[1])).join('')}"/>${d.map(p=>`<circle cx="${x(p[0])}" cy="${y(p[1])}" r="4" style="fill:var(${c})"/>`).join('')}<text class="lb" x="${x(4)+8}" y="${y(d[3][1])+4}" style="fill:var(${c})">${n.replace('Carboxylic a','A')}</text>`).join('')}),
  sn1a:()=>step('sn1',['34 14 300 90','The oxygen lone pair of 2-methylpropan-2-ol attacks the H of HBr and the H–Br electrons move onto Br'],['398 20 250 82','Protonated alcohol and bromide ion']),
  sn1b:()=>step('sn1',['34 140 180 92','The C–O bond electrons move onto oxygen'],['285 134 236 106','A flat tertiary carbocation and water']),
  sn1c:()=>step('sn1',['18 262 212 98','A lone pair on bromide attacks the positive carbon'],['306 296 180 36','2-bromo-2-methylpropane']),
  sn2a:()=>step('sn2',['14 46 225 118','A lone pair on bromide attacks carbon from the back while the C–O electrons move onto oxygen']),
  sn2b:()=>step('sn2',['306 32 224 136','Transition state: Br and OH2 both partly bonded to carbon, in square brackets with a double dagger']),
  sn2c:()=>step('sn2',['598 46 196 118','Bromoethane with the other three groups flipped over, and water']),
  e2:()=>step('e2',['30 28 330 172','A base takes a hydrogen from the beta carbon, the C–H electrons form the double bond and water leaves'],['450 98 256 44','Ethene, water and sulfuric acid']),
  hcna:()=>step('hcn',['28 38 246 104','A lone pair on the carbon of cyanide attacks the delta plus carbon; the pi electrons move onto oxygen'],['366 36 156 112','Intermediate with a negative oxygen']),
  hcnb:()=>step('hcn',['44 192 300 72','The negative oxygen takes a proton from HCN'],['408 212 200 38','2-hydroxypropanenitrile and cyanide']),
  oxmap:()=>`<div class="ox"><div><b>1°</b><span>R–CH${'<sub>2</sub>'}OH</span><em>→</em><span>aldehyde<br>R–CHO</span><em>→</em><span>acid<br>R–COOH</span></div><div><b>2°</b><span>R${'<sub>2</sub>'}CH–OH</span><em>→</em><span>ketone<br>R–CO–R</span><em></em><span class="note">stops</span></div><div><b>3°</b><span>R${'<sub>3</sub>'}C–OH</span><em>✕</em><span class="note">no H to remove: no reaction</span></div></div>`
};

// Small drawings. sv() writes chemistry inside SVG text: H_3O^+ or C_{10}.
const sv=s=>{let o='',back=0;for(const m of s.matchAll(/([_^])(\{[^}]*\}|.)|[^_^]+/g)){const t=esc((m[2]||m[0]).replace(/[{}]/g,'')).replace(/-/g,m[1]?'−':'-');const d=m[1]==='_'?5:m[1]?-7:0;o+=`<tspan${d-back?` dy="${d-back}"`:''}${m[1]?' font-size=".72em"':''}>${t}</tspan>`;back=d}return o};
// atoms: {name:[x, y, text, anchor, class]}. bonds: [from, to, 1 | 2 | 'd' dashed | 'w' wedge | 'h' hashed].
function draw(w,h,alt,atoms,bonds=[],extra=''){
  const box=a=>a[2]?[a[3]?10:a[2].replace(/[_^{}]/g,'').length*5+4,12]:[0,0];
  const cut=(a,b)=>{const [hw,hh]=box(a),dx=b[0]-a[0],dy=b[1]-a[1],t=Math.min(hw/Math.abs(dx||1e-9),hh/Math.abs(dy||1e-9),.45);return[a[0]+dx*t,a[1]+dy*t]};
  const L=(x1,y1,x2,y2,c='b')=>`<line class="${c}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  const b=bonds.map(([p,q,k=1])=>{const [x1,y1]=cut(atoms[p],atoms[q]),[x2,y2]=cut(atoms[q],atoms[p]),l=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/l,ny=(x2-x1)/l;
    if(k===2)return L(x1+nx*3,y1+ny*3,x2+nx*3,y2+ny*3)+L(x1-nx*3,y1-ny*3,x2-nx*3,y2-ny*3);
    if(k==='w')return `<path class="wd" d="M${x1} ${y1}L${x2+nx*5} ${y2+ny*5}L${x2-nx*5} ${y2-ny*5}z"/>`;
    if(k==='h')return [.15,.32,.49,.66,.83,1].map(t=>{const x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;return L(x+nx*5*t,y+ny*5*t,x-nx*5*t,y-ny*5*t)}).join('');
    return L(x1,y1,x2,y2,k==='d'?'d':'b')}).join('');
  const t=Object.values(atoms).map(([x,y,s,an,c])=>s?`<text x="${x+(an==='start'?-7:an==='end'?7:0)}" y="${y}" text-anchor="${an||'middle'}"${c?` class="${c}"`:''}>${sv(s)}</text>`:'').join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}" style="aspect-ratio:${w}/${h};max-width:${Math.round(w*1.3)}px">${b}${t}${extra}</svg>`;
}
const mech=s=>`<div class="mech">${s}</div>`;
const cap=(s,c)=>`<figure class="mech">${s}<figcaption>${fmt(c)}</figcaption></figure>`;
// Boxes joined by arrows: [box, 'label on the arrow', box, ...]; a box is [text, small text, colour class].
const flow=(...rows)=>`<div class="flows">${rows.map(r=>`<div class="flow">${r.map(x=>Array.isArray(x)?`<div class="fb0 ${x[2]||''}"><b>${fmt(x[0])}</b>${x[1]?`<small>${fmt(x[1])}</small>`:''}</div>`:`<i><small>${fmt(x)}</small>→</i>`).join('')}</div>`).join('')}</div>`;
const beaker=(x,w,top,inside,label)=>`<g><rect x="${x+2}" y="${top}" width="${w-4}" height="${128-top}" class="wat"/><path class="b" fill="none" d="M${x} 20V130H${x+w}V20"/>${inside}<text class="s" x="${x+w/2}" y="150" text-anchor="middle">${sv(label)}</text></g>`;
const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="6" class="${c}"/>`;
const slopeAt=(f,v)=>(f(v+.05)-f(v-.05))/.1;

Object.assign(FIG,{
  ion:()=>flow([['Na','11 p^+, 11 e^-'],'loses 1 e^-',['Na^+','11 p^+, 10 e^-','c5']],[['Cl','17 p^+, 17 e^-'],'gains 1 e^-',['Cl^-','17 p^+, 18 e^-','c4']]),
  molemap:()=>flow([['mass m','g'],'÷ M',['n','mol','on']],[['solution','c and V in dm^3'],'c × V',['n','mol','on']],[['gas V','dm^3'],'÷ V_m',['n','mol','on']]),
  dilute:()=>mech(`<svg viewBox="0 0 320 160" role="img" aria-label="The same five particles in a small volume and in a larger volume">${beaker(10,110,90,[[30,105],[52,117],[72,102],[92,118],[104,103]].map(p=>dot(...p,'dA')).join(''),'c_1, V_1')}${beaker(200,110,40,[[220,60],[285,75],[245,95],[295,115],[222,118]].map(p=>dot(...p,'dA')).join(''),'c_2, V_2')}<line class="ar" x1="132" y1="80" x2="186" y2="80"/><text class="s" x="159" y="64" text-anchor="middle">+ water</text></svg>`)+`<p class="note">Same number of particles, larger volume: c is lower.</p>`,
  chain:()=>`<div class="col">${[['known: g, cm^3 or dm^3','÷ M, × c or ÷ V_m'],['n known (mol)','ratio of the coefficients'],['n wanted (mol)','× M, ÷ c or × V_m'],['answer: g, cm^3 or dm^3']].map(([a,b],i)=>`<div class="fb0${i===1||i===2?' on':''}"><b>${fmt(a)}</b></div>${b?`<i>↓ <small>${fmt(b)}</small></i>`:''}`).join('')}</div>`,
  limiting:()=>bars([['N_2: 2.0 ÷ 1',2,'2.0'],['H_2: 3.0 ÷ 3',1,'1.0']],2.2)+`<p>${fmt('H_2 has the smallest result, so **H_2 is limiting**. It gives 1.0 × 2 = 2.0 mol NH_3.')}</p>`,
  logline:()=>mech(`<svg viewBox="0 0 330 92" role="img" aria-label="x from 0.001 to 1000 with log x from minus 3 to 3 below"><line class="b" x1="18" y1="42" x2="312" y2="42"/>${['0.001','0.01','0.1','1','10','100','1000'].map((v,i)=>{const x=24+i*47;return `<line class="b" x1="${x}" x2="${x}" y1="36" y2="48"/><text class="s" x="${x}" y="22" text-anchor="middle">${v}</text><text x="${x}" y="66" text-anchor="middle">${String(i-3).replace('-','−')}</text>`}).join('')}</svg>`)+`<p class="note">Top: x. Bottom: log x. Each step is × 10 above and + 1 below.</p>`,
  dipoles:()=>`<div class="two half">${cap(draw(150,110,'Carbon dioxide is linear, its dipoles cancel',{a:[22,55,'O'],b:[75,55,'C'],c:[128,55,'O'],p:[22,32,'δ−','','q'],q:[75,32,'δ+','','q'],r:[128,32,'δ−','','q']},[['a','b',2],['b','c',2]],'<line class="ar" x1="62" y1="82" x2="28" y2="82"/><line class="ar" x1="88" y1="82" x2="122" y2="82"/>'),'CO_2: cancel')}${cap(draw(150,110,'Water is bent, its dipoles do not cancel',{o:[75,38,'O'],a:[32,80,'H'],b:[118,80,'H'],p:[75,14,'δ−','','q'],q:[14,96,'δ+','','q'],r:[138,96,'δ+','','q']},[['o','a'],['o','b']],'<line class="ar" x1="75" y1="96" x2="75" y2="62"/>'),'H_2O: do not cancel')}</div>`,
  hbond:()=>mech(draw(330,150,'Hydrogen bond between two water molecules',{o:[60,80,'O'],a:[30,34,'H'],h:[118,80,'H'],o2:[226,80,'O'],b:[262,36,'H'],c:[262,124,'H'],p:[60,106,'δ−','','q'],q:[118,106,'δ+','','q'],r:[226,106,'δ−','','q'],t:[168,58,'hydrogen bond','','s']},[['o','a'],['o','h'],['h','o2','d'],['o2','b'],['o2','c']],'<circle class="lp" cx="210" cy="75" r="2"/><circle class="lp" cx="210" cy="85" r="2"/>')),
  hybrid:()=>`<div class="three">${cap(draw(100,110,'sp3 tetrahedral carbon',{c:[50,52,'C'],a:[50,16,''],b:[16,74,''],d:[84,74,''],e:[62,96,'']},[['c','a'],['c','b'],['c','d','h'],['c','e','w']]),'sp^3, 109.5°')}${cap(draw(100,110,'sp2 flat carbon with a double bond to O',{c:[50,58,'C'],o:[50,18,'O'],a:[16,90,''],b:[84,90,'']},[['c','o',2],['c','a'],['c','b']]),'sp^2, 120°')}${cap(draw(100,110,'sp linear carbon',{a:[14,55,'O'],c:[50,55,'C'],b:[86,55,'O']},[['a','c',2],['c','b',2]]),'sp, 180°')}</div>`,
  cistrans:()=>`<div class="two half">${cap(draw(150,110,'cis-but-2-ene',{a:[52,60,'C'],b:[98,60,'C'],m:[22,22,'H_3C'],n:[128,22,'CH_3'],h:[24,96,'H'],k:[126,96,'H']},[['a','b',2],['a','m'],['b','n'],['a','h'],['b','k']]),'cis')}${cap(draw(150,110,'trans-but-2-ene',{a:[52,60,'C'],b:[98,60,'C'],m:[22,22,'H_3C'],n:[128,96,'CH_3'],h:[24,96,'H'],k:[126,22,'H']},[['a','b',2],['a','m'],['b','n'],['a','h'],['b','k']]),'trans')}</div>`,
  transfer:()=>flow([['HA','acid','c5'],'loses H^+',['A^-','conjugate base','c4']],[['B','base','c4'],'gains H^+',['BH^+','conjugate acid','c5']]),
  kwbars:()=>`<div class="bars">${[[3,'acidic'],[7,'neutral'],[11,'basic']].map(([p,n])=>`<p><b>pH ${p}</b>, ${n}</p>`+[['[H_3O^+]',p,'var(--s5)'],['[OH^-]',14-p,'var(--s4)']].map(([l,e,c])=>`<div><span>${fmt(l)}</span><i><b style="width:${(14-e)/14*100}%;background:${c}"></b></i><span>${fmt(`10^{-${e}}`)}</span></div>`).join('')).join('')}</div><p class="note">Each bar grows by one step for each factor of 10.</p>`,
  beakers:()=>mech(`<svg viewBox="0 0 320 160" role="img" aria-label="In a strong acid all molecules are split into ions; in a weak acid most molecules stay whole">${beaker(8,140,34,[[30,50],[60,70],[95,48],[125,75],[40,100]].map(p=>dot(...p,'dH')).join('')+[[75,100],[110,108],[30,75],[78,46],[128,50]].map(p=>dot(...p,'dA')).join(''),'strong')}${beaker(172,140,34,[[195,52],[232,75],[280,60],[205,110]].map(([x,y])=>dot(x,y,'dH')+dot(x+11,y,'dA')).join('')+dot(255,108,'dH')+dot(290,102,'dA'),'weak')}</svg>`)+`<p class="key"><span><i class="kH"></i>${fmt('H^+ (in H_3O^+)')}</span><span><i class="kA"></i>${fmt('A^-')}</span><span><i class="kH"></i><i class="kA"></i>HA, not ionised</span></p>`,
  choose:()=>`<div class="pick">${[['Strong acid','pH = −log c'],['Strong base','pOH = −log[OH^-], pH = 14 − pOH'],['Weak acid','[H_3O^+] = √{K_a × c}'],['Weak base','[OH^-] = √{K_b × c}, pH = 14 − pOH'],['Weak acid and its conjugate base','pH = pK_a + log {[A^-]//[HA]}']].map(([a,b])=>`<div><b>${a}</b><span>${fmt(b)}</span></div>`).join('')}</div>`,
  buffer:()=>flow([['+ H_3O^+','acid added','c5'],'reacts with A^-',['HA','a little more','on']],[['+ OH^-','base added','c4'],'reacts with HA',['A^-','a little more','on']]),
  tangent:()=>{const f=TITR[1][1],v1=14,s=slopeAt(f,v1);let v2=21;while(slopeAt(f,v2)>s)v2+=.05;const l=v=>x=>f(v)+s*(x-v),a=l(v1),b=l(v2),m=x=>(a(x)+b(x))/2;
    return graph({alt:'Method of tangents on the titration curve of a weak acid',xmax:40,ymax:14,yt:[0,2,4,6,8,10,12,14],xt:[0,10,20,30,40],xl:'volume of NaOH (cm³)',yl:'pH',h:290,lines:[{f,c:INK},{f:x=>a(x),c:C2,dash:1},{f:x=>b(x),c:C2,dash:1},{f:x=>m(x),c:AC}],
      fg:(x,y,bt)=>`<line class="mk" x1="${x(20)}" x2="${x(20)}" y1="${y(f(20))}" y2="${bt}"/><circle class="pt" cx="${x(20)}" cy="${y(f(20))}" r="5"/><text class="lb" x="${x(20)+9}" y="${bt-8}">V<tspan dy="4" font-size=".75em">E</tspan></text>`})+'<p class="note">Dashed: the two tangents. Solid colour: the line halfway between them.</p>'},
  indcurve:()=>graph({alt:'Weak acid titration curve with the ranges of methyl orange and phenolphthalein',xmax:40,ymax:14,yt:[0,2,4,6,8,10,12,14],xt:[0,10,20,30,40],xl:'volume of NaOH (cm³)',yl:'pH',h:290,
    bg:(x,y)=>[[3.1,4.4,'#f47a20','methyl orange'],[8.2,9.8,'#e0218a','phenolphthalein']].map(([a,b,c,n],i)=>`<rect x="${x(0)}" width="${x(40)-x(0)}" y="${y(b)}" height="${y(a)-y(b)}" fill="${c}" opacity=".25"/><text class="lb" x="${i?x(1):x(39)}" y="${y((a+b)/2)+4}" text-anchor="${i?'start':'end'}">${n}</text>`).join(''),
    lines:[{f:TITR[1][1],c:INK}],fg:(x,y)=>`<circle class="pt" cx="${x(20)}" cy="${y(TITR[1][1](20))}" r="5"/><text class="lb" x="${x(20)+10}" y="${y(TITR[1][1](20))+18}">E</text>`})+`<p>${fmt('Phenolphthalein changes at E, in the steep part. Methyl orange changes long before E.')}</p>`,
  kscale:()=>`<div class="ks" role="img" aria-label="K small: mostly reactants. K about 1: both. K large: mostly products."><div><span>mostly reactants</span><span>both</span><span>mostly products</span></div><p><span>${fmt('10^{-3}')}</span><span>1</span><span>${fmt('10^3')}</span></p></div>`,
  qaxis:()=>mech(`<svg viewBox="0 0 330 130" role="img" aria-label="If Q is below K the reaction goes forward, if Q is above K it goes in reverse"><line class="b" x1="14" y1="64" x2="316" y2="64"/><line class="b" x1="165" y1="48" x2="165" y2="80"/><text x="165" y="34" text-anchor="middle">${sv('Q = K_c')}</text><circle class="dH" cx="50" cy="64" r="7"/><circle class="dA" cx="280" cy="64" r="7"/><line class="ar" x1="62" y1="64" x2="152" y2="64"/><line class="ar" x1="268" y1="64" x2="178" y2="64"/><text x="80" y="96" text-anchor="middle">${sv('Q < K_c')}</text><text class="s" x="80" y="118" text-anchor="middle">forward</text><text x="250" y="96" text-anchor="middle">${sv('Q > K_c')}</text><text class="s" x="250" y="118" text-anchor="middle">reverse</text></svg>`),
  gasmoles:()=>mech(`<svg viewBox="0 0 330 158" role="img" aria-label="Four moles of gas on the left, two on the right"><rect class="b" fill="none" x="8" y="12" width="120" height="90" rx="8"/><rect class="b" fill="none" x="202" y="12" width="120" height="90" rx="8"/>${dot(34,38,'dA')+[[70,34],[100,62],[44,78]].map(p=>dot(...p,'dH')).join('')}${dot(238,42,'dB')+dot(284,74,'dB')}<line class="ar" x1="138" y1="48" x2="192" y2="48"/><line class="ar" x1="192" y1="72" x2="138" y2="72"/><text class="s" x="165" y="32" text-anchor="middle">high p</text><text class="s" x="165" y="92" text-anchor="middle">low p</text><text x="68" y="126" text-anchor="middle">${sv('N_2 + 3H_2')}</text><text x="262" y="126" text-anchor="middle">${sv('2NH_3')}</text><text class="s" x="68" y="145" text-anchor="middle">4 mol gas</text><text class="s" x="262" y="145" text-anchor="middle">2 mol gas</text></svg>`),
  tubes:()=>mech(`<svg viewBox="0 0 330 170" role="img" aria-label="A dark solution of small height and a pale solution of larger height look the same from above">${[[70,60,.85,'c_1, h_1','reference'],[220,100,.5,'c_2, h_2','tube']].map(([x,h,o,l,n])=>`<rect x="${x}" y="${134-h}" width="40" height="${h}" fill="#c0261c" opacity="${o}"/><path class="b" fill="none" d="M${x} 20V134H${x+40}V20"/><line class="ar" x1="${x+54}" y1="134" x2="${x+54}" y2="${136-h}"/><text x="${x+64}" y="${134-h/2}">${sv(l.split(', ')[1])}</text><text class="s" x="${x+20}" y="154" text-anchor="middle">${n}, ${sv(l.split(', ')[0])}</text>`).join('')}</svg>`),
  groups:()=>`<div class="two half">${[
    ['alcohol: hydroxyl',{r:[20,50,'R'],o:[70,50,'O'],h:[115,50,'H']},[['r','o'],['o','h']]],
    ['ether',{r:[20,50,'R'],o:[70,50,'O'],h:[118,50,"R'"]},[['r','o'],['o','h']]],
    ['aldehyde: carbonyl',{r:[20,68,'R'],c:[70,58,'C'],o:[70,18,'O'],h:[118,68,'H']},[['r','c'],['c','o',2],['c','h']]],
    ['ketone: carbonyl',{r:[20,68,'R'],c:[70,58,'C'],o:[70,18,'O'],h:[118,68,"R'"]},[['r','c'],['c','o',2],['c','h']]],
    ['carboxylic acid: carboxyl',{r:[14,68,'R'],c:[58,58,'C'],o:[58,18,'O'],p:[100,68,'O'],h:[136,68,'H']},[['r','c'],['c','o',2],['c','p'],['p','h']]],
    ['ester',{r:[14,68,'R'],c:[58,58,'C'],o:[58,18,'O'],p:[100,68,'O'],h:[136,68,"R'"]},[['r','c'],['c','o',2],['c','p'],['p','h']]]].map(([n,a,b])=>cap(draw(150,86,n,a,b),n)).join('')}</div><p class="note">R and R' are carbon chains.</p>`,
  classes:()=>`<div class="three">${[['1°',['H','H']],['2°',['R','H']],['3°',['R','R']]].map(([n,[u,d]])=>cap(draw(110,120,n+' alcohol',{r:[14,60,'R','','q'],c:[52,60,'C'],o:[96,60,'OH'],u:[52,18,u,'',u==='R'?'q':''],d:[52,102,d,'',d==='R'?'q':'']},[['r','c'],['c','o'],['c','u'],['c','d']]),n)).join('')}</div>`,
  dimer:()=>mech(draw(330,130,'Two carboxylic acid molecules joined by two hydrogen bonds',{r:[18,65,'R'],c:[62,65,'C'],o:[96,28,'O'],p:[96,102,'O'],h:[136,102,'H'],q:[234,102,'O'],k:[194,28,'H'],s:[234,28,'O'],e:[268,65,'C'],t:[312,65,'R']},[['r','c'],['c','o',2],['c','p'],['p','h'],['h','q','d'],['q','e',2],['e','s'],['s','k'],['k','o','d'],['e','t']]))+'<p class="note">Dashed lines: hydrogen bonds.</p>',
  sites:()=>mech(draw(320,150,'The three reactive places in an alcohol',{r:[40,80,'R'],c:[95,80,'C'],o:[165,80,'O'],h:[230,80,'H'],a:[108,122,'C–O breaks','','s'],b:[222,122,'O–H breaks','','s'],d:[165,28,'lone pair takes H^+','','s']},[['r','c'],['c','o'],['o','h']],'<circle class="lp" cx="160" cy="62" r="2"/><circle class="lp" cx="170" cy="62" r="2"/><line class="ar" x1="130" y1="110" x2="130" y2="90"/><line class="ar" x1="198" y1="110" x2="198" y2="90"/><line class="ar" x1="165" y1="38" x2="165" y2="54"/>')),
  mirror:()=>mech(draw(330,160,'The two enantiomers of butan-2-ol, mirror images of each other',{c:[84,72,'C'],a:[84,22,'H'],o:[34,104,'HO'],m:[100,126,'CH_3'],e:[134,92,'C_2H_5'],C:[246,72,'C'],A:[246,22,'H'],O:[296,104,'OH'],M:[230,126,'CH_3'],E:[196,92,'C_2H_5']},[['c','a'],['c','o'],['c','m','w'],['c','e','h'],['C','A'],['C','O'],['C','M','w'],['C','E','h']],'<line class="d" x1="165" y1="8" x2="165" y2="152"/>'))+'<p class="note">Wedge: towards you. Dashed bond: away from you.</p>',
  faces:()=>mech(draw(320,190,'A nucleophile can attack a flat carbocation from above or from below',{c:[160,95,'C^+'],a:[90,95,'R_1'],b:[215,70,'R_2'],d:[215,122,'R_3'],n:[160,18,'Nu^-','','q'],m:[160,174,'Nu^-','','q'],t:[268,96,'flat','','s']},[['c','a'],['c','b','h'],['c','d','w']],'<line class="ar" x1="160" y1="34" x2="160" y2="78"/><line class="ar" x1="160" y1="158" x2="160" y2="112"/>'))+'<p class="note">Above and below are equally likely: 50 : 50.</p>',
  temps:()=>flow([['ethanol','in excess'],'140 °C',['ether','ethoxyethane','on']],[['ethanol','acid in excess'],'170 °C',['alkene','ethene','on']]),
  colours:()=>`<div class="flows">${[['K_2Cr_2O_7','#e8801a','orange','#2f8f4e','green'],['KMnO_4','#7b2a8c','purple','transparent','colourless']].map(([n,a,x,b,y])=>`<div class="flow"><div class="fb0"><b>${fmt(n)}</b></div><div class="sw"><u style="background:${a}"></u>${x}</div><i>→</i><div class="sw"><u style="background:${b}"></u>${y}</div></div>`).join('')}</div>`,
  carboxylate:()=>mech(draw(330,120,'The negative charge of a carboxylate ion is shared by both oxygen atoms',{r:[16,60,'R'],c:[56,60,'C'],o:[92,24,'O'],p:[92,96,'O^-'],R:[206,60,'R'],C:[246,60,'C'],O:[282,24,'O^-'],P:[282,96,'O'],t:[150,60,'↔']},[['r','c'],['c','o',2],['c','p'],['R','C'],['C','O'],['C','P',2]]))+'<p class="note">The real ion is between these two drawings: each O carries half of the charge.</p>',
  acidbars:()=>`<p class="note">${fmt('pK_a. Shorter bar, stronger acid.')}</p>`+bars([['Cl_3CCOOH',.7],['ClCH_2COOH',2.86],['HCOOH',3.75],['CH_3COOH',4.74],['C_2H_5COOH',4.87]].map(([n,v])=>[n,v,v.toFixed(2)]),5),
  ester:()=>`<div class="est"><p><span class="c4">R–CO</span>–<s>OH</s> + <s>H</s>–<span class="c5">O–R'</span></p><p>⇌</p><p><span class="c4">R–CO</span>–<span class="c5">O–R'</span> + ${fmt('H_2O')}</p></div><p class="note">Crossed out: the atoms that leave as water.</p>`,
  pet:()=>`<div class="est"><p><span class="c4">HOOC–▭–COOH</span> + <span class="c5">HO–○–OH</span></p><p>↓ ${fmt('loses H_2O at each bond')}</p><p>…–<span class="c4">CO–▭–CO</span>–<span class="c5">O–○–O</span>–<span class="c4">CO–▭–CO</span>–…</p></div><p class="note">${fmt('PET: ▭ is a benzene ring, ○ is CH_2CH_2. Used for bottles and fibres.')}</p>`,
  sn2oh:()=>mech(draw(290,150,'Hydroxide attacks the carbon bonded to bromine while the C–Br electrons move onto bromine',{o:[34,78,'HO^-'],c:[150,78,'C'],a:[128,34,'H'],b:[126,122,'H'],e:[162,132,'C_2H_5','start'],x:[232,78,'Br'],p:[168,60,'δ+','','q'],q:[256,60,'δ−','','q']},[['c','a'],['c','b','h'],['c','e','w'],['c','x']],'<circle class="lp" cx="28" cy="62" r="2"/><circle class="lp" cx="37" cy="62" r="2"/><path class="cu" d="M42 58C70 34 112 40 136 70"/><path class="cu" d="M192 84C196 110 222 112 230 94"/>')
    +'<div class="down" aria-hidden="true">↓</div>'+draw(290,150,'Transition state in square brackets',{o:[62,78,'HO'],c:[145,78,'C'],a:[145,28,'H'],b:[124,124,'H'],e:[160,128,'C_2H_5','start'],x:[224,78,'Br'],m:[272,22,'−','','q'],t:[284,40,'‡']},[['o','c','d'],['c','x','d'],['c','a'],['c','b','h'],['c','e','w']],'<path class="br" d="M36 12H28V142H36M250 12H258V142H250"/>')
    +'<div class="down" aria-hidden="true">↓</div>'+draw(290,150,'Propan-1-ol with the groups inverted, and a bromide ion',{o:[42,78,'HO'],c:[112,78,'C'],a:[134,34,'H'],b:[136,122,'H'],e:[98,132,'H_5C_2'],x:[220,78,'+ Br^-']},[['o','c'],['c','a'],['c','b','h'],['c','e','w']]))
});
