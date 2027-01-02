// Opens each page in a small imitation of a browser and clicks through the main paths. Run: node page-test.js
// It checks behavior only. Layout, colors and real browser quirks still need a person to look.
const a=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const VOID=/^(meta|link|input|br|img|hr)$/;
class Node{
  constructor(doc,tag,text=''){Object.assign(this,{doc,tag,data:text,kids:[],attrs:{},style:{},on:{},parent:null,className:'',hidden:false,disabled:false,readOnly:false,open:false,_v:undefined})}
  get id(){return this.attrs.id||''}set id(v){this.attrs.id=v}
  get textContent(){return this.tag?this.kids.map(k=>k.textContent).join(''):this.data}
  set textContent(v){this.kids.forEach(k=>k.parent=null);this.kids=[];if(v!=='')this.append(String(v))}
  get children(){return this.kids.filter(k=>k.tag)}
  get dataset(){return Object.fromEntries(Object.entries(this.attrs).filter(([k])=>k.startsWith('data-')).map(([k,v])=>[k.slice(5),v]))}
  get content(){return this.attrs.content}
  get value(){if(this.tag==='select'){const o=this.all(x=>x.tag==='option');return (o.find(x=>x.value===this._v)||(this._v===undefined&&o[0])||{value:''}).value}
    return this._v!==undefined?this._v:this.tag==='option'?('value' in this.attrs?this.attrs.value:this.textContent):this.attrs.value||''}
  set value(v){this._v=String(v)}
  insert(at,xs){for(let x of xs){if(!(x instanceof Node))x=new Node(this.doc,null,String(x));x.remove();x.parent=this;this.kids.splice(at++,0,x)}}
  append(...x){x.forEach(y=>this.insert(this.kids.length,[y]))}prepend(...x){this.insert(0,x)}
  remove(){if(this.parent){this.parent.kids=this.parent.kids.filter(k=>k!==this);this.parent=null}}
  replaceChildren(...x){this.textContent='';this.append(...x)}
  setAttribute(k,v){this.attrs[k]=String(v);if(k==='class')this.className=String(v)}getAttribute(k){return this.attrs[k]??null}
  get href(){return this.attrs.href||''}set href(v){this.attrs.href=v}
  addEventListener(k,f){(this.on[k]=this.on[k]||[]).push(f)}
  focus(){a(!this.hidden&&this.attached(),'focus on something that is not on the page: '+(this.id||this.textContent));this.doc.activeElement=this}
  attached(){let n=this;while(n.parent){if(n.parent.hidden)return false;n=n.parent}return n===this.doc.root}
  select(){}scrollIntoView(){}setSelectionRange(x,y){this.selectionStart=x;this.selectionEnd=y}
  setRangeText(s,x,y){this.value=this.value.slice(0,x)+s+this.value.slice(y);this.selectionStart=this.selectionEnd=x+s.length}
  all(f,out=[]){for(const k of this.kids){if(k.tag&&f(k))out.push(k);k.all(f,out)}return out}
  click(){if(this.tag==='a'&&this.download){this.doc.downloads.push(this);return}
    a(!this.disabled&&!this.hidden&&this.attached(),'cannot click: '+this.textContent);return this.onclick&&this.onclick({target:this})}
}
function parse(doc,html,root){const stack=[root],scripts=[];const re=/<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<(script|style)([^>]*)>([\s\S]*?)<\/\1>|<\/([a-z0-9]+)>|<([a-z0-9]+)((?:\s+[a-z:-]+(?:="[^"]*")?)*)\s*>|[^<]+/gi;
  const decode=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');let m;
  while((m=re.exec(html))){const top=stack[stack.length-1];
    if(m[1]){const src=m[2].match(/src="([^"]+)"/);if(m[1]==='script')scripts.push(src?{src:src[1]}:{code:m[3]})}
    else if(m[4]){while(stack.length>1&&stack.pop().tag!==m[4]);}
    else if(m[5]){const e=new Node(doc,m[5]);for(const [,k,v] of m[6].matchAll(/([a-z:-]+)(?:="([^"]*)")?/gi))e.setAttribute(k,decode(v||''));e.hidden='hidden' in e.attrs;top.append(e);if(!VOID.test(m[5]))stack.push(e)}
    else if(!m[0].startsWith('<'))top.append(decode(m[0]))}
  return scripts}

// katex: undefined (did not load) or a stand-in that accepts everything except \fracc.
function open(page,{store={},katex,search='',hash='',answer=true}={}){
  const doc={downloads:[],activeElement:null},root=new Node(doc,'root');doc.root=root;const timers=[],wins={},alerts=[];
  Object.assign(doc,{createElement:t=>new Node(doc,t),createElementNS:(n,t)=>new Node(doc,t),createTextNode:s=>new Node(doc,null,s),
    getElementById:id=>root.all(x=>x.id===id)[0]||null,querySelector:s=>s==='meta[name=tutor-key]'?null:a.fail(s),
    querySelectorAll:s=>{const k=s.match(/^\[([a-z-]+)\]$/)[1];return root.all(x=>k in x.attrs)}});
  const scripts=parse(doc,fs.readFileSync(path.join(__dirname,page),'utf8'),root);
  Object.defineProperty(doc,'body',{get:()=>root.all(x=>x.tag==='body')[0]});
  let h=hash;const location={search,get hash(){return h},set hash(v){v=v&&!v.startsWith('#')?'#'+v:v;if(v!==h){h=v;(wins.hashchange||[]).forEach(f=>f({}))}}};
  const w={document:doc,location,history:{replaceState(){}},localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)}},
    addEventListener:(k,f)=>(wins[k]=wins[k]||[]).push(f),setTimeout:f=>timers.push(f),clearTimeout:i=>{if(i)timers[i-1]=null},
    confirm:q=>{alerts.push(q);return answer},prompt(){},navigator:{clipboard:{writeText:async()=>{}}},URL:{createObjectURL:b=>b},URLSearchParams,
    Blob:class{constructor(p){this.text=p.join('')}},console,katex,fetch:()=>a.fail('no network in tests')};
  w.window=w;vm.createContext(w);
  for(const s of scripts)if(s.src){if(!/^https:/.test(s.src))vm.runInContext(fs.readFileSync(path.join(__dirname,s.src),'utf8'),w,{filename:s.src})}else vm.runInContext(s.code,w,{filename:page});
  const fire=(k,e={})=>(wins[k]||[]).forEach(f=>f(e));fire('load');
  const $=id=>doc.getElementById(id)||a.fail(page+' has no #'+id);
  return {$,doc,store,alerts,fire,location,text:()=>doc.body.textContent,db:()=>JSON.parse(store['math-workshop']),run:()=>timers.splice(0).forEach(f=>f&&f()),
    btn:t=>root.all(x=>x.tag==='button'&&x.textContent.startsWith(t)&&x.attached())[0]||a.fail('no button '+t),find:(tag,t)=>root.all(x=>x.tag===tag&&x.textContent.includes(t))[0],
    set:(e,v)=>{if(typeof e==='string')e=$(e);e.value=v;e.oninput&&e.oninput({target:e});e.onchange&&e.onchange({target:e})}}}
const katex={renderToString(s){if(s.includes('\\fracc'))throw Error('KaTeX parse error: Undefined control sequence: \\fracc at position 1: x')},render(s,e){this.renderToString(s);e.textContent='<'+s+'>'}};
const see=(p,s)=>a(p.text().includes(s),'not shown: '+s),not=(p,s)=>a(!p.text().includes(s),'should not be shown: '+s);

(async()=>{
// Theorems: attempt first, easy way out, rating, filing of the attempt
{const old={items:{contraction:{interval:3,level:1,solid:1,due:5,history:[{t:1,score:2}]}},notes:{contraction:'My old proof'}},store={'math-workshop':JSON.stringify(old)};
 const p=open('index.html',{store});see(p,'solid 1 of 1');p.btn('Contraction Lemma').click();a.equal(p.location.hash,'#contraction');
 const ta=()=>p.doc.body.all(x=>x.tag==='textarea')[0];a.equal(ta().value,'');see(p,'Earlier attempts (1)');not(p,'2. Compare with the proof');
 p.btn('Compare with the proof').click();see(p,'8 words');not(p,'2. Compare');p.set(ta(),'Iterate the map from any point and show it is Cauchy');a.ok(p.db().notes.contraction);
 p.btn('Compare with the proof').click();see(p,'2. Compare with the proof');a.equal(ta().value,'Iterate the map from any point and show it is Cauchy');
 p.btn('Show this step').click();p.btn('Compare with the answer').click();see(p,'Write your reason first');
 const why=p.doc.body.all(x=>x.tag==='textarea')[1];p.set(why,'because c<1');p.btn('Compare with the answer').click();a.equal(p.db().checks.length,1);
 p.btn('Solid').click();a.equal(p.location.hash,'');const d=p.db();a.deepEqual(d.items.contraction.history[1],{...d.items.contraction.history[1],score:2,lvl:1,opened:1,skipped:false});
 a.equal(d.attempts.contraction.length,2);a.equal(d.notes.contraction,undefined);
 const q=open('index.html',{store,hash:'#uc-compact'});q.btn("I'm tired").click();see(q,'2. Compare');q.btn('Missed').click();a.equal(q.db().items['uc-compact'].history[0].skipped,true);
 // import an old export: reviews replaced, notebook kept
 q.db();const keep=q.db();keep.docs={n:{title:'Keep',text:'me'}};store['math-workshop']=JSON.stringify(keep);
 const f=q.doc.body.all(x=>x.tag==='input')[0];f.files=[{text:async()=>'{"bad":1}'}];await f.onchange();see(q,'Nothing was changed');
 f.files=[{text:async()=>JSON.stringify(old)}];await f.onchange();a.equal(q.db().docs.n.text,'me');a.equal(q.db().items['uc-compact'],undefined);a.match(q.alerts[0],/older export/);
 q.btn('Export my data').click();a(JSON.parse(q.doc.downloads[0].href.text).docs.n)}
console.log('theorems page ok');

// Notebook
{const store={'math-workshop':JSON.stringify({items:{},notes:{contraction:'My attempt'}})};const p=open('notes.html',{store,katex,search:'?item=contraction'});
 a.equal(p.$('text').value,'My attempt');a.equal(p.$('item').value,'contraction');a(!p.$('given').hidden);a.equal(p.$('golink').href,'index.html#contraction');
 p.set('text','<img src=x onerror=alert(1)> <script>\n\nThen $x^2$ and $\\fracc{1}{2}$');p.run();const v=p.$('preview');
 a.equal(v.all(x=>['img','script'].includes(x.tag)).length,0);a(v.textContent.includes('<img src=x onerror=alert(1)>'));a(v.textContent.includes('<x^2>'));a(v.textContent.includes('do not know the command \\fracc'));
 p.run();a.equal(p.$('tally').textContent,'1 thing to check. Select it to go to the line.');p.btn('Line 3').click();a.equal(p.$('text').selectionStart,p.$('text').value.indexOf('Then'));
 p.$('down').click();const file=p.doc.downloads[0];a.equal(file.download,'proof-contraction-lemma.tex');for(const s of ['\\documentclass','\\end{document}','% CHECK','Contraction Lemma','$x^2$'])a(file.href.text.includes(s),s);see(p,'1 formula with errors');
 p.$('new').click();p.set('title','Second');p.btn('Theorem and proof').click();a.match(p.$('text').value,/begin\{proof\}/);p.run();a(p.$('preview').textContent.includes('Proof'));
 a.equal(Object.keys(p.db().docs).length,2);a.equal(p.$('pick').all(x=>x.tag==='option').length,2);
 const again=open('notes.html',{store,katex,search:'?item=contraction'});a.equal(Object.keys(again.db().docs).length,2);a.match(again.$('text').value,/fracc/);
 again.$('del').click();a.equal(Object.keys(again.db().docs).length,1);a.equal(again.$('title').value,'Second');
 // a change made in another tab arrives here
 const d=p.db(),k=Object.keys(d.docs)[0];d.docs[k].text='from the other tab';store['math-workshop']=JSON.stringify(d);p.fire('storage',{key:'math-workshop'});a.equal(p.$('text').value,'from the other tab');
 const off=open('notes.html',{store:{}});a(!off.$('plain').hidden);off.set('text','See $x^2$');off.run();a(off.$('preview').textContent.includes('x^2'));off.$('down').click();see(off,'not fully checked')}
console.log('notebook page ok');

// Map
{const p=open('map.html');see(p,'5 of the 55 units link');see(p,'No app content yet.');a(p.find('a','Theorem: Contraction Lemma').href==='index.html#contraction');
 p.set('s-functions','can');see(p,'Newly unlocked:');a.equal(p.doc.activeElement.id,'s-functions');a.equal(p.db().units.functions.s,'can');
 p.set('s-metric','can');p.btn('Also mark the').click();a.match(p.alerts[0],/Real analysis/);a.equal(p.db().units.calc1.s,'can');
 p.set('field','physics');p.set('show','next');a.equal(p.doc.getElementById('u-metric'),null);p.find('a','Topology').click();a(p.doc.getElementById('u-topology'));
 p.set('s-topology','learning');see(p,'Learning now');p.set('s-topology','new');a.equal(p.db().units.topology,undefined)}
console.log('map page ok');

// Data lab
{const p=open('ds-lab.html');p.$('go').click();see(p,'Please enter a number');a.equal(p.doc.activeElement.id,'guess');p.set('guess','95');p.$('go').click();see(p,'choose where');p.set('side','same');p.$('go').click();see(p,'one sentence');
 p.set('why','The label says so');p.set('n','1');p.$('go').click();see(p,'from 2 to 500');p.set('n','5');p.set('pop','exp');p.set('method','t');p.$('go').click();
 a(!p.$('res').hidden);see(p,'points too high');see(p,'side of the misses is different');a(p.$('pop').disabled&&p.$('ans').hidden);a.equal(p.$('plot').all(x=>x.tag==='title').length,50);
 p.$('check').click();a(p.$('ans').hidden);p.set('reply','Look at the shape');p.$('check').click();a(!p.$('ans').hidden);a.equal(p.db().labs[0].reply,'Look at the shape');a.equal(p.db().labs[0].guess,95);
 p.$('again').click();a(p.$('res').hidden&&!p.$('pop').disabled);p.$('tired').click();a(!p.$('ans').hidden);see(p,'no guess');a.equal(p.db().labs.length,2)}
console.log('data lab page ok');

// Atwood lab still works after the shared styles and navigation
{const p=open('lab.html');p.$('go').click();see(p,'answer every question');[['p1','Stay at rest'],['p2','g'],['p3','stays the same'],['p','equal weights']].forEach(([i,v])=>p.set(i,v));p.$('go').click();
 p.set('a','g(m2-m1)/(m1+m2)');p.set('T','2 m1 m2 g/(m1+m2)');p.$('test').click();see(p,'Everything holds.')}
console.log('physics lab page ok');
})().catch(e=>{console.error(e);process.exit(1)});
