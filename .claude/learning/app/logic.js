// Simple expanding-interval scheduler. NOT FSRS; replace once there is enough review data to fit.
const DAY=864e5;
// score: 0 missed, 1 partial, 2 solid. how: what was on the page (level, steps opened, attempt skipped), kept for later analysis.
function review(s,score,now,how){
  s=s||{interval:0,solid:0,level:0,history:[]};
  const interval = score===0?1 : score===1?Math.max(2,Math.round(s.interval*1.2)) : Math.max(3,Math.round(s.interval*2.2));
  const level = score===2?Math.min(3,s.level+1) : score===0?Math.max(0,s.level-1) : s.level;
  return {interval,level,solid:s.solid+(score===2?1:0),due:now+interval*DAY,history:[...s.history,{t:now,score,...how}]};
}
// Fading: level 0 full proof, 1 hides key steps, 2 hides all but the first step, 3 statement only.
function hidden(steps,level){return steps.map((x,i)=>level>=3||(level===2&&i>0)||(level===1&&!!x.key));}
function tutorPrompt(it,attempt){return `Be my math tutor. Theorem: ${it.title}. ${it.statement}
My attempt:
${attempt||'(nothing yet)'}

Rules: do not give me the full proof. Find the first line that is wrong or unjustified, ask me one question about it, and wait. If my second try does not fix it, show me that one correction and explain it, then move on. Once my proof is complete, ask where each hypothesis is used.`;}
// The tutor comments on the learner's own attempt, so there must be one (at least 8 words).
function attempted(t){return (t||'').trim().split(/\s+/).filter(Boolean).length>=8;}
// When a review is rated, its attempt is filed away, so the next review starts from an empty box.
function fileAttempt(db,id,now){const text=db.notes[id];if(text&&text.trim())(db.attempts[id]=db.attempts[id]||[]).push({t:now,text});delete db.notes[id];}
// Data from before this rule: a theorem was reviewed, and its old proof is still in the box. File that once.
function fileOld(db,id){const h=db.items[id]?.history,last=h&&h[h.length-1];if(last&&last.lvl===undefined&&!db.attempts[id])fileAttempt(db,id,last.t);}
if (typeof module!=='undefined') module.exports={attempted,fileAttempt,fileOld,review,hidden,tutorPrompt,DAY};
