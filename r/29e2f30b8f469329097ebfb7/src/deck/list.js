const { C, HF, BF } = require('./helpers');
const out = [];
let cur = null;
const pres = { shapes:{ROUNDED_RECTANGLE:1,RECTANGLE:1,OVAL:1,LINE:1}, charts:{BAR:1},
  addSlide(){ cur={}; out.push(cur); return { set background(v){}, addText(){}, addShape(){}, addChart(){}, addTable(){}, addNotes(){} }; } };
let n=0;
const h = {
  base:(sec,o={})=>{const s=pres.addSlide(); n++; cur.n=n; cur.sec=sec; return s;},
  title:(s,t,sub)=>{cur.title=t;},
  table:()=>{}, card:()=>{}, stat:()=>{}, text:()=>{}, tag:()=>{}, barChart:()=>{}, sourceLine:()=>{},
  divider:(num,t)=>{const s=h.base(null,{}); cur.div=num; cur.title=t; return {};},
  C, HF, BF, W:13.333, H:7.5, count:()=>n,
};
require('./part1')(pres,h); require('./part2')(pres,h); require('./part3')(pres,h); require('./part4')(pres,h);
out.forEach((s,i)=>console.log(String(i+1).padStart(2)+(s.div?`  [DIV ${s.div}] `:'  ')+(s.title||'(title slide)').slice(0,95)));
