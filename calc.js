// 순수 계산 함수
const Calc={
  ing:i=>{const d=i.size*i.yield/100;return d>0?i.buy/d*i.use:0},
  net:(p,vat)=>vat?p/1.1:p,
  goal:o=>{const m=Calc.net(o.price,o.vat)-o.cost-o.price*o.fee/100,need=o.rent+o.pay+o.etc+o.me;return{m,need,n:m>0&&o.days>0?Math.ceil(need/m/o.days-1e-9):null}},
  pay:o=>{const wk=o.days*o.h,ok=wk>=15&&o.full,hh=ok?Math.min(wk,40)/40*8:0;return{wk,ok,hh,hol:Math.round(hh*o.wage),week:Math.round((wk+hh)*o.wage),month:Math.round((wk+hh)*o.wage*365/84)}},
  // 1년 부가세 어림값. sales, buy는 부가세 포함, card는 %
  vat:o=>{const sup=o.sales/1.1,cr=o.sales*Math.min(100,o.card)/100*.013,free=o.free*(sup<=4e8?9/109:8/108),pre=o.sales/11-o.buy/11-free,cc=sup<=1e9?Math.min(cr,1e7,Math.max(0,pre)):0;
    return{free,cc,gen:pre-cc,simple:o.sales>=104e6?null:o.sales<48e6?0:Math.max(0,o.sales*.015-o.buy*.005-Math.min(cr,1e7))}}
};
if(typeof module!=='undefined')module.exports=Calc;
