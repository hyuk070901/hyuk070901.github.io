{
const $=i=>document.getElementById(i),num=v=>Math.max(0,parseFloat(String(v).replace(/[^\d.]/g,''))||0),fmt=n=>Math.round(n).toLocaleString('ko-KR'),won=n=>(n<0?'−':'')+fmt(Math.abs(n))+'원';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const load=(k,d)=>{try{return{...d,...JSON.parse(localStorage.getItem('hanjan-'+k)||'{}')}}catch{return d}},save=(k,v)=>{try{localStorage.setItem('hanjan-'+k,JSON.stringify(v))}catch{}};
const warn=(id,t)=>{$(id).hidden=!t;$(id).textContent=t||''};
const bind=(p,s,keys,draw)=>{for(const k of keys){const e=$(p+k);if(e.type==='checkbox'){e.checked=s[k];e.onchange=()=>{s[k]=e.checked;draw()}}
  else{const big=e.inputMode==='numeric';e.value=big?fmt(s[k]):s[k];e.oninput=()=>{s[k]=num(e.value);draw()};e.onblur=()=>{e.value=big?fmt(s[k]):s[k]}}}};
const I=(name,buy,size,use,y=100)=>({name,buy,size,use,yield:y});
const pre={
 '딸기 스무디':{price:6500,items:[I('딸기',12000,1000,150,90),I('우유',2800,1000,150),I('시럽',9000,1000,20),I('컵·뚜껑·빨대',150,1,1)]},
 '아메리카노':{price:4000,items:[I('원두',24000,1000,18),I('컵·뚜껑·홀더',160,1,1)]},
 '카페라떼':{price:4800,items:[I('원두',24000,1000,18),I('우유',2800,1000,200),I('컵·뚜껑·홀더',160,1,1)]},
 '자몽에이드':{price:6000,items:[I('자몽',1800,300,120,65),I('탄산수',600,500,200),I('시럽',9000,1000,30),I('컵·뚜껑·빨대',150,1,1)]}};
const colors=['#c4221a','#ff8f2b','#2f7d5b','#7a2f5c','#2b5fa8','#a9651f','#e76f8c','#5b6b1f'];
let goalState,goalSync=()=>{};

if($('c-ing')){
 const s=load('cost',{pick:'딸기 스무디',price:6500,goal:30,vat:true,items:structuredClone(pre['딸기 스무디'].items)});
 const F=[['name','재료',''],['buy','구매 가격','원'],['size','구매 용량','g·ml·개'],['use','한 잔 사용량','g·ml·개'],['yield','쓰는 비율','%']];
 const rows=()=>{$('c-ing').innerHTML=s.items.map((it,r)=>`<div class="ing">${F.map(([k,l,u])=>`<label>${l}<div class="in"><input id="c-${r}-${k}" data-r="${r}" data-k="${k}" ${k==='name'?'class="t"':'inputmode="decimal"'} value="${esc(k==='name'?it[k]:k==='buy'?fmt(it[k]):it[k])}">${u==='원'||u==='%'?`<span>${u}</span>`:''}</div></label>`).join('')}<button class="x" type="button" data-del="${r}" aria-label="${esc(it.name||'재료')} 삭제">×</button></div>`).join('')};
 const chips=()=>{$('c-pre').innerHTML=Object.keys(pre).map(k=>`<button class="btn" type="button" data-p="${k}" aria-pressed="${s.pick===k}">${k}</button>`).join('')};
 const cup=(cs,net)=>{const T=20,B=310,H=B-T,tot=cs.reduce((a,c)=>a+c.v,0),base=Math.max(net,tot,1);let y=B,out='',lab=[];
  cs.forEach((c,i)=>{const h=c.v/base*H;if(h<=0)return;y-=h;out+=`<rect x="0" y="${y}" width="200" height="${h+.5}" fill="${colors[i%8]}"/>`;lab.push({y:y+h/2,t:c.name||'재료',v:c.v,c:colors[i%8]})});
  const left=net-tot;if(left>0)lab.push({y:(T+y)/2,t:'재료비 뺀 금액',v:left,c:'#1d1a12',b:1});
  let last=B+14;for(const l of lab){l.ly=Math.min(l.y,last-24);last=l.ly}
  if(lab.length&&last<14){let up=2;for(const l of [...lab].reverse()){l.ly=Math.max(l.ly,up+12);up=l.ly+12}}
  $('c-cup').innerHTML=`<defs><clipPath id="cc"><path d="M8 ${T}H192L170 ${B-10}Q169 ${B} 158 ${B}H42Q31 ${B} 30 ${B-10}Z"/></clipPath></defs><g clip-path="url(#cc)"><rect width="200" height="330" fill="#fff"/>${out}<path d="M150 0h16l-14 330h-12z" fill="#fff" opacity=".22"/></g><path d="M8 ${T}H192L170 ${B-10}Q169 ${B} 158 ${B}H42Q31 ${B} 30 ${B-10}Z" fill="none" stroke="#1d1a12" stroke-width="3"/><path d="M0 ${T}H200" stroke="#1d1a12" stroke-width="7" stroke-linecap="round"/>`+lab.map(l=>`<path d="M${192-(l.y-T)*.075} ${l.y}L214 ${l.ly}" stroke="#1d1a12" stroke-width="1.5"/><text x="220" y="${l.ly+5}" font-size="15" font-weight="${l.b?700:500}">${esc(l.t.length>9?l.t.slice(0,8)+'…':l.t)} ${fmt(l.v)}원</text>`).join('')};
 const draw=()=>{const cs=s.items.map(i=>({name:i.name,v:Calc.ing(i)})),cost=cs.reduce((a,c)=>a+c.v,0),net=Calc.net(s.price,s.vat),rate=net?cost/net*100:0;
  $('c-cost').textContent=won(cost);$('c-rate').textContent=net?rate.toFixed(1)+'%':'가격을 넣어 주세요';$('c-left').textContent=won(net-cost);
  const rec=s.goal>0?Math.ceil(cost/(s.goal/100)*(s.vat?1.1:1)/100-1e-9)*100:0;$('c-recl').textContent=`원가율 ${s.goal}%를 맞추는 가격`;$('c-rec').textContent=rec?won(rec)+' 이상':'목표를 넣어 주세요';
  warn('c-warn',net&&cost>net?'재료비가 판매 금액보다 많습니다. 팔수록 손해예요.':'');cup(cs,net);save('cost',s)};
 const fill=()=>{rows();chips();bind('c-',s,['price','goal','vat'],draw);draw()};
 $('c-ing').addEventListener('input',e=>{const{r,k}=e.target.dataset;if(k){s.items[r][k]=k==='name'?e.target.value:k==='yield'?Math.min(100,num(e.target.value)):num(e.target.value);draw()}});
 $('c-ing').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(b){s.items.splice(+b.dataset.del,1);rows();draw();$('c-add').focus()}});
 $('c-add').onclick=()=>{s.items.push(I('',0,1000,0));rows();draw();$(`c-${s.items.length-1}-name`).focus()};
 $('c-pre').onclick=e=>{const k=e.target.dataset.p;if(k){Object.assign(s,{pick:k,price:pre[k].price,items:structuredClone(pre[k].items)});fill();$('c-pre').querySelector('[aria-pressed=true]').focus()}};
 $('c-go').addEventListener('click',()=>{const g=load('goal',{}),v={price:s.price,cost:Math.round(s.items.reduce((a,i)=>a+Calc.ing(i),0)),vat:s.vat};save('goal',{...g,...v});goalSync(v)});
 fill();
}
if($('g-n')){
 const K=['price','cost','fee','days','vat','rent','pay','etc','me'];
 const s=goalState=load('goal',{price:5000,cost:1400,fee:1.5,days:26,vat:true,rent:1800000,pay:2200000,etc:600000,me:2500000});
 const svg=c=>`<svg viewBox="0 0 20 25"><path d="M2 5H18L16 24H4Z" fill="${c}"/><path d="M1 4H19M12 4L14 0" stroke="#1d1a12" stroke-width="2"/></svg>`;
 const draw=()=>{const r=Calc.goal(s),bad=r.n===null;$('g-n').textContent=bad?'계산 불가':fmt(r.n)+'잔';$('g-m').textContent=won(r.m);$('g-mon').textContent=bad?'-':fmt(r.n*s.days)+'잔';
  warn('g-warn',r.m<=0?'한 잔에 남는 돈이 없습니다. 가격을 올리거나 원가를 낮춰야 해요.':s.days?'':'영업일을 1일 이상 넣어 주세요.');
  const u=bad?1:r.n>1500?100:r.n>150?10:1,q=bad?0:Math.min(150,Math.ceil(r.n/u));$('g-cups').innerHTML=svg('#c4221a').repeat(q);$('g-key').textContent=q?`컵 하나가 ${u}잔입니다.`:'';
  $('g-tab').innerHTML=[-500,0,500,1000].filter(d=>s.price+d>0).map(d=>{const x=Calc.goal({...s,price:s.price+d});return`<tr${d?'':' class="on"'}><td>${won(s.price+d)}</td><td>${won(x.m)}</td><td>${x.n===null?'불가':fmt(x.n)+'잔'}</td></tr>`}).join('');save('goal',s)};
 bind('g-',s,K,draw);draw();goalSync=v=>{Object.assign(s,v);bind('g-',s,K,draw);draw()};
}
if($('p-out')){
 const min={2026:10320,2027:10700},y0=new Date().getFullYear()>=2027?2027:2026,D=['월','화','수','목','금','토','일'];
 const s=load('pay',{year:y0,wage:min[y0],days:[4,5,6],h:6,full:true});
 const days=()=>{$('p-days').innerHTML=D.map((d,i)=>`<button class="btn" type="button" data-d="${i}" aria-pressed="${s.days.includes(i)}">${d}</button>`).join('')};
 const draw=()=>{const r=Calc.pay({...s,days:s.days.length});$('p-out').textContent=won(r.hol);
  $('p-why').textContent=r.ok?`1주 ${+r.wk.toFixed(1)}시간 근무라 ${+r.hh.toFixed(2)}시간분을 더 줍니다.`:r.wk<15?`1주 ${+r.wk.toFixed(1)}시간 근무입니다. 15시간부터 주휴수당이 생깁니다.`:'결근이 있어 이번 주에는 주휴수당이 없습니다.';
  $('p-w').textContent=won(r.week);$('p-m').textContent=won(r.month);
  warn('p-warn',s.wage<min[s.year]?`${s.year}년 최저임금 ${fmt(min[s.year])}원보다 낮습니다.`:s.h>24?'하루 근무 시간을 확인해 주세요.':s.days.length===7?'일주일에 하루 이상은 쉬는 날이 있어야 합니다.':r.wk>40||s.h>8?'하루 8시간이나 1주 40시간을 넘긴 시간의 가산수당은 들어 있지 않습니다.':'');
  const mx=Math.max(8,s.h);$('p-week').innerHTML=D.map((d,i)=>s.days.includes(i)?`<div>${s.h}시간<i style="height:${s.h/mx*72}%"></i>${d}</div>`:`<div class="o"><i></i>${d}</div>`).join('');
  const off=D.findLastIndex((_,i)=>!s.days.includes(i));if(r.ok&&off>=0){const e=$('p-week').children[off];e.className='h';e.innerHTML=`주휴<i style="height:${r.hh/mx*72}%"></i>${D[off]}`}
  save('pay',s)};
 days();$('p-year').value=s.year;$('p-year').onchange=e=>{const old=min[s.year];s.year=+e.target.value;if(s.wage===old||s.wage<min[s.year]){s.wage=min[s.year];$('p-wage').value=fmt(s.wage)}draw()};
 $('p-days').onclick=e=>{const d=e.target.dataset.d;if(d){const i=+d;s.days=s.days.includes(i)?s.days.filter(x=>x!==i):[...s.days,i].sort();days();draw();$('p-days').children[i].focus()}};
 bind('p-',s,['wage','h','full'],draw);draw();
}
if($('v-g')){
 const s=load('vat',{sales:90000000,card:95,buy:28000000,free:5000000});
 const draw=()=>{const r=Calc.vat(s),g=Math.round(r.gen);$('v-l1').textContent=g<0?'일반과세자가 돌려받는 부가세':'일반과세자 1년 부가세';$('v-g').textContent=won(Math.abs(g));$('v-s').textContent=r.simple===null?'대상 아님':won(r.simple);$('v-cc').textContent=won(r.cc);$('v-fc').textContent=won(r.free);
  $('v-note').textContent=r.simple===null?'1년 매출이 1억 400만 원 이상이면 간이과세 대상이 아닙니다.':s.sales<48e6?'1년 매출이 4,800만 원보다 적은 간이과세자는 세금이 면제됩니다. 신고는 해야 합니다.':g<r.simple?'이 숫자에서는 일반과세자가 '+won(r.simple-g)+' 유리합니다.':'이 숫자에서는 간이과세자가 '+won(g-r.simple)+' 유리합니다.';save('vat',s)};
 bind('v-',s,['sales','card','buy','free'],draw);draw();
}
const views=[...document.querySelectorAll('[data-view]')];
if(views.length>1){const nv=document.querySelectorAll('nav a');const go=t=>{const h=location.hash.slice(1),v=views.some(x=>x.dataset.view===h)?h:'cost';views.forEach(x=>x.hidden=x.dataset.view!==v);document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+(v.startsWith('g-')?'guides':v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(t)scrollTo(0,0)};addEventListener('hashchange',()=>go(1));go()}
}
