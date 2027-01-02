const a=require('assert'),{parse,CHECKS,newton}=require('./lab-logic.js');
const pass=(k,f)=>CHECKS[k].every(c=>c[1](f)),nw=(x,y)=>newton(x,y).every(r=>r[1]);
const A=parse('g(m2-m1)/(m1+m2)'),T=parse('2 m1 m2 g/(m1+m2)');
a(pass('a',A)&&pass('T',T)&&nw(A,T));
const fake=parse('g(m2^2-m1^2)/(m1^2+m2^2)');a(pass('a',fake)&&!nw(fake,T)); // passes every limit, still wrong
a(!pass('a',parse('g(m1-m2)/(m1+m2)')));a(!pass('T',parse('m1 g')));
for(const s of ['','alert(1)','m1)(','m3','m1;g'])a.throws(()=>parse(s));
console.log('lab ok');
