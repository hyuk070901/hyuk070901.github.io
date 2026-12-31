// 순수 계산 함수
const Calc={
  ing:i=>{const d=i.size*i.yield/100;return d>0?i.buy/d*i.use:0},
  net:(p,vat)=>vat?p/1.1:p,
  goal:o=>{const m=Calc.net(o.price,o.vat)-o.cost-o.price*o.fee/100,need=o.rent+o.pay+o.etc+o.me;return{m,need,n:m>0&&o.days>0?Math.ceil(need/m/o.days-1e-9):null}},
  pay:o=>{const wk=o.days*o.h,ok=wk>=15&&o.full,hh=ok?Math.min(wk,40)/40*8:0;return{wk,ok,hh,hol:Math.round(hh*o.wage),week:Math.round((wk+hh)*o.wage),month:Math.round((wk+hh)*o.wage*365/84)}}
};
if(typeof module!=='undefined')module.exports=Calc;
