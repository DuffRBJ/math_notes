const a=require('assert'),{ITEMS}=require('./content.js'),L=require('./logic.js');
for(const it of ITEMS){a(it.bug.text&&it.bug.nudge&&it.bug.fix);a(it.steps.some(s=>s.key));a(it.steps.every(s=>s.text&&s.why&&s.more));a(it.needs.every(n=>ITEMS.some(x=>x.id===n)));
 const n=l=>L.hidden(it.steps,l).filter(Boolean).length;a.equal(n(0),0);a.equal(n(3),it.steps.length);a(n(1)>0&&n(1)<=n(2)&&n(2)<n(3));
 for(const s of [it.statement,it.bug.nudge,...it.steps.flatMap(s=>[s.text,s.more])])a.equal(s.split('\\(').length,s.split('\\)').length)}
let s;for(let i=0;i<3;i++)s=L.review(s,2,0);a.equal(s.level,3);a.equal(s.interval,15);s=L.review(s,0,0);a.equal(s.interval,1);a.equal(s.level,2);
console.log('ok');
for(const it of ITEMS)for(const y of it.hyps){a(y.h&&y.nudge&&y.steps.length);a(y.steps.every(n=>n>=1&&n<=it.steps.length))}
a(!L.attempted('')&&!L.attempted('I do not know'));a(L.attempted('Suppose not and take delta equal to 1/n then'));
console.log('hyps ok');
for(const it of ITEMS){a(it.last.ask&&it.last.ans);for(const s of [it.last.ask,it.last.ans])a.equal(s.split('\\(').length,s.split('\\)').length)}
console.log('last ok');
