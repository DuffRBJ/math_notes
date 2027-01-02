// Logic of the notebook, map, data lab and storage. Run: node new-test.js   (KATEX=/path/katex.min.js also checks formulas with the real KaTeX)
const a=require('assert'),fs=require('fs'),path=require('path');
const at=f=>path.join(__dirname,f),has=(s,x)=>a(s.includes(x),`missing ${x} in\n${s}`);
const {ITEMS}=require('./content.js'),L=require('./logic.js'),C=require('./curriculum.js'),D=require('./ds-logic.js'),N=require('./notes-logic.js');
const K=process.env.KATEX?require(process.env.KATEX):null;

// Storage
const box={};let full=false;
global.localStorage={getItem:k=>k in box?box[k]:null,setItem:(k,v)=>{if(full)throw Error('quota');box[k]=String(v)}};
const S=require('./store.js'),KEY=S.STORE_KEY;a.equal(KEY,'math-workshop');
const old={items:{contraction:{interval:3,level:1,solid:1,due:5,history:[{t:1,score:2}]}},notes:{contraction:'Old proof text'}};
box[KEY]=JSON.stringify(old);let d=S.load();
a.deepEqual(d.items,old.items);a.deepEqual(d.notes,old.notes);for(const k in S.PARTS)a(k in d);
d.notes.x='lost';S.update(x=>{x.units.proof={s:'can',t:1}});a.equal(S.load().notes.x,undefined);a.equal(S.load().units.proof.s,'can');   // rereads before writing
S.update(x=>{x.docs.n1={title:'T',text:'mine'}});
const file=S.readExport(JSON.stringify(old)),merged=S.mergeExport(S.load(),file);
a.deepEqual(merged.items,old.items);a.equal(merged.docs.n1.text,'mine');a.equal(merged.units.proof.s,'can');       // an old export keeps the notebook
a.deepEqual(S.mergeExport(S.fill({}),S.readExport(JSON.stringify(S.load()))),S.load());                             // a new export round-trips
for(const bad of ['','null','[]','{}','{"items":{}}','{"items":{"x":1},"notes":{}}','{"items":{},"notes":{"x":5}}','{"items":{},"notes":{},"docs":[]}'])a.throws(()=>S.readExport(bad),bad);
box[KEY]='{broken';a.deepEqual(S.load().items,{});a.equal(box[KEY+'-damaged'],'{broken');
full=true;S.update(x=>{x.notes.q='kept'});a.equal(S.load().notes.q,'kept');full=false;S.update(()=>{});a(box[KEY].includes('kept'));
console.log('store ok');

// Reviews file the attempt away, and data from the old version is filed once
d=S.fill(JSON.parse(JSON.stringify(old)));L.fileOld(d,'contraction');a.equal(d.attempts.contraction[0].text,'Old proof text');a.equal(d.notes.contraction,undefined);
d.notes.contraction='New try';L.fileOld(d,'contraction');a.equal(d.notes.contraction,'New try');
d.items.contraction=L.review(d.items.contraction,2,9,{lvl:1,opened:2,skipped:false});L.fileAttempt(d,'contraction',9);a.equal(d.attempts.contraction.length,2);
a.deepEqual(d.items.contraction.history[1],{t:9,score:2,lvl:1,opened:2,skipped:false});
console.log('attempts ok');

// Curriculum
const ids=C.UNITS.map(u=>u.id);a.equal(new Set(ids).size,ids.length);
const seen={};const visit=u=>{if(seen[u.id]===2)return;a(seen[u.id]!==1,'cycle at '+u.id);seen[u.id]=1;u.needs.forEach(n=>{const v=C.unitById(n);a(v,`${u.id} needs unknown ${n}`);a(v.stage<=u.stage,`${u.id} needs the later ${n}`);visit(v)});seen[u.id]=2};C.UNITS.forEach(visit);
for(const u of C.UNITS){a(u.field in C.FIELDS&&C.STAGES[u.stage]&&u.title&&u.can.endsWith('.'));
  for(const l of u.links)l.startsWith('item:')?a(ITEMS.some(i=>i.id===l.slice(5)),l):a(fs.existsSync(at(l)),l)}
for(const it of ITEMS)a(C.UNITS.some(u=>u.links.includes('item:'+it.id)),it.id+' is not on the map');
for(const f in C.FIELDS)for(const s of [0,1,2])a(C.UNITS.some(u=>u.field===f&&u.stage===s));
const units={};a(C.unlocked(units).every(u=>!u.needs.length)&&C.unlocked(units).length);
C.setStatus(units,'functions','can',1);a(C.unlocked(units).some(u=>u.id==='proof'));a(!C.unlocked(units).some(u=>u.id==='functions'||u.id==='linalg2'));
a(C.behind(units,C.unitById('metric')).includes('calc1')&&!C.behind(units,C.unitById('metric')).includes('functions'));C.setStatus(units,'functions','new');a.deepEqual(units,{});
console.log(`curriculum ok: ${ids.length} units, ${C.UNITS.filter(u=>u.links.length).length} with app content`);

// Pages: local links and scripts exist, the server lists them, the navigation is the same everywhere
const pages=['index.html','notes.html','map.html','lab.html','ds-lab.html'],server=fs.readFileSync(at('tutor.py'),'utf8');let nav;
for(const p of pages){const h=fs.readFileSync(at(p),'utf8');has(server,`"/${p}": "text/html"`);a(!/innerHTML|insertAdjacentHTML|document\.write|outerHTML/.test(h),p);
  for(const [,x] of h.matchAll(/(?:src|href)="([^"#]+)"/g))if(!/^https:/.test(x)){a(fs.existsSync(at(x)),x);has(server,`"/${x}"`)}
  const n=h.match(/<nav[\s\S]*?<\/nav>/)[0];has(n,`href="${p}" aria-current="page"`);const same=n.replace(' aria-current="page"','');nav=nav||same;a.equal(same,nav);
  for(const [,code] of h.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(code);
  for(const [,x] of h.matchAll(/<label for="([^"]+)"/g))has(h,`id="${x}"`)}
console.log('pages ok');

// Coverage
const near=(x,y,e)=>a(Math.abs(x-y)<e,`${x} is not within ${e} of ${y}`);
near(D.zCrit(.95),1.959964,1e-5);near(D.zCrit(.99),2.575829,1e-5);near(D.tCrit(.95,4),2.776445,1e-5);near(D.tCrit(.95,1),12.7062,1e-3);near(D.tCrit(.99,10),3.169273,1e-5);
for(const k in D.POPS){const u=D.rng(7),P=D.POPS[k];let m=0,q=0,n=400000;for(let i=0;i<n;i++){const x=P.draw(u);m+=x/n;q+=(x-P.mean)**2/n}near(m/P.mean,1,.01);near(Math.sqrt(q)/P.sd,1,.05)}
const run=(pop,method,n,level=.95,seed=1)=>D.coverage({pop,method,n,level,seed,trials:20000});
for(const n of [2,5,40])for(const m of ['z','t'])near(run('normal',m,n).coverage,.95,.007);near(run('normal','z',10,.8).coverage,.8,.012);
a(run('normal','zs',5).coverage<.9);a(run('lognormal','t',10).coverage<.9);a(run('exp','t',200).coverage>run('exp','t',5).coverage+.03);
a.deepEqual(run('exp','t',5),run('exp','t',5));a.notEqual(run('exp','t',5).hits,run('exp','t',5,.95,2).hits);
a.equal(D.sideOf(run('exp','t',5)),'below');a.equal(D.sideOf(run('exp','z',5)),'above');a.equal(D.sideOf(run('normal','z',5)),'same');
const r=run('normal','z',5);a.equal(r.hits+r.below+r.above,r.trials);a.equal(r.sample.length,50);
a(D.badConfig({n:1,level:.95})&&D.badConfig({n:2.5,level:.95})&&D.badConfig({n:5,level:1})&&D.badConfig({n:NaN,level:.9}));a.equal(D.badConfig({n:5,level:.999}),null);
for(const pop in D.POPS)for(const method in D.METHODS){const l=D.lesson({pop,method});a(l.nudge&&l.why&&l.ask&&l.ans)}
console.log(`coverage ok: normal, sigma known, n = 5, level 95%: ${(100*r.coverage).toFixed(2)}%`);

// Notebook
const tex=(text,title='T',k=K)=>N.toTex({title,text,date:'2027-01-01'},k).tex,main=t=>tex(t).split('\\maketitle\n')[1].replace('\n\\end{document}\n',''),msgs=t=>{const p=N.parseNote(t);return [...p.issues,...N.mathIssues(p,K)].map(x=>`${x.line}: ${x.msg}`)};
a.equal(N.escapeTex('50% & #1 _x_ {y} $5 ~ ^ \\'),'50\\% \\& \\#1 \\_x\\_ \\{y\\} \\$5 \\textasciitilde{} \\textasciicircum{} \\textbackslash{}');
has(tex('','A & B_1 100%'),'\\title{A \\& B\\_1 100\\%}');
a.equal(main('50% of A&B, $x_1$ \\& \\textbf{b $y$}'),'50\\% of A\\&B, $x_1$ \\& \\textbf{b $y$}');
a.equal(main('a_1'),'a\\_1');a.equal(main('\\input{/etc/passwd}'),'\\textbackslash{}input{/etc/passwd}');a.equal(main('costs $5'),'costs \\$5');
has(main('% only for me\ntext'),'% only for me\ntext');
a.equal(main('\\[\\begin{align}a&=b\\end{align}\\]'),'\\begin{align}a&=b\\end{align}');
has(main('$x^{2$'),'% CHECK');has(main('$50% x$'),'\\texttt{50\\% x}');has(main('$\\infin$'),'% CHECK');
has(tex('\\newcommand{\\foo}[1]{f(#1)} $\\foo{x}$'),'\\renewcommand{\\foo}[1]{f(#1)}');has(tex('$α≤β$'),'\\DeclareUnicodeCharacter{03B1}{\\ensuremath{\\alpha}}');
has(main('\\begin{thm}[Name]\nA\n\\end{thm}\n\\begin{proof}B'),'\\begin{theorem}[{Name}]\nA\n\\end{theorem}\n\n\\begin{proof}\nB\n\\end{proof}');
const P=N.parseNote('\\begin{enumerate}\n\\item a\n\\item b\n\\end{enumerate}');a.equal(P.tree[0].items.length,2);a.equal(P.issues.length,0);
a.match(msgs('ok\n\n$x^{2$')[0],/^3: A \{/);a.match(msgs('\\begin{proof} x')[0],/no matching \\end\{proof\}/);a.match(msgs('\\alpha')[0],/between \$ signs/);a.equal(msgs('Let $x\\in\\R$. \\[x=1\\]').length,0);
a.equal(N.fileName('My Proof: é & co!'),'my-proof-e-co.tex');a.equal(N.fileName('***'),'note.tex');
for(const it of ITEMS)for(const s of [it.statement,...it.steps.flatMap(x=>[x.text,x.more])])a.deepEqual(msgs(s),[],s);
// Random input must never hang, throw, or leave unbalanced braces in the exported text
const bits=['$','$$','\\[','\\]','\\(','\\)','{','}','%','\n','\n\n','\\','\\\\','\\item ','[',']','a','&','\\textbf{','\\emph','\\begin{proof}','\\end{proof}','\\begin{itemize}','\\end{itemize}','\\begin{align}','\\end{align}','\\begin{zzz}','\\section{','^','é','\\def\\q{','\\label{x}'],u=D.rng(5);
for(let i=0;i<20000;i++){let s='';for(let j=0;j<1+u()*12;j++)s+=bits[Math.floor(u()*bits.length)];
  const body=main(s).replace(/\\begin\{verbatim\}[\s\S]*?\\end\{verbatim\}/g,'').replace(/\\[\\{}%$]/g,'').replace(/%.*$/gm,'');
  let depth=0;for(const c of body){if(c==='{')depth++;if(c==='}'&&--depth<0)break}a.equal(depth,0,JSON.stringify(s)+'\n'+body)}
console.log('notebook ok'+(K?' (with the real KaTeX)':' (structure only; set KATEX to check formulas too)'));
