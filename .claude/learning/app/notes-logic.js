// Notebook: one parser, two outputs. parseNote() reads a LaTeX subset into a tree; toDom() previews the tree and
// toTex() exports the same tree, so the .tex file says what the preview showed. User text only ever becomes text nodes.
const raw=String.raw;

// Shortcuts for both the preview and the exported preamble. Name: [definition, number of arguments].
const SHORT={R:[raw`\mathbb{R}`,0],N:[raw`\mathbb{N}`,0],Z:[raw`\mathbb{Z}`,0],Q:[raw`\mathbb{Q}`,0],
  ep:[raw`\varepsilon`,0],lam:[raw`\lambda`,0],inv:['^{-1}',0],
  abs:[raw`\left|#1\right|`,1],norm:[raw`\left\lVert#1\right\rVert`,1],inner:[raw`\langle#1\rangle`,1],
  bra:[raw`\langle#1|`,1],ket:[raw`|#1\rangle`,1],braket:[raw`\langle#1\rangle`,1],
  argmin:[raw`\operatorname*{arg\,min}`,0],argmax:[raw`\operatorname*{arg\,max}`,0],degree:[raw`^\circ`,0]};
// KaTeX knows these, LaTeX (with our preamble) does not. Found by testing every KaTeX command name with pdflatex.
const PREVIEW_ONLY=new Set(`hdashline url origof imageof omicron gt lt oiint oiiint varvdots widecheck Overrightarrow overgroup overlinesegment overleftharpoon overrightharpoon undergroup underlinesegment utilde xlongequal xtwoheadrightarrow xtwoheadleftarrow xtofrom xrightleftarrows xrightequilibrium xleftequilibrium phase sout angl href htmlClass htmlId htmlStyle htmlData includegraphics arctg arcctg ch cosec cotg ctg cth sh tg sixptsize notni dotsx KaTeX ratio coloncolon colonequals coloncolonequals equalscolon equalscoloncolon colonminus coloncolonminus minuscolon minuscoloncolon coloncolonapprox coloncolonsim simcoloncolon approxcoloncolon llbracket rrbracket lBrace rBrace minuso darr dArr Darr lang rang uarr uArr Uarr alef alefsym Alpha Beta bull Chi clubs cnums Complex Dagger diamonds Epsilon Eta exist harr hArr Harr hearts image infin Iota isin Kappa larr lArr Larr lrarr lrArr Lrarr Mu natnums Nu Omicron plusmn rarr rArr Rarr real reals Reals Rho sdot sect spades sub sube supe Tau thetasym weierp Zeta plim Bra Ket Braket Set set angln blue orange pink red green gray purple`.split(' '));

const THEOREMS={theorem:'Theorem',lemma:'Lemma',proposition:'Proposition',corollary:'Corollary',definition:'Definition',example:'Example',
  remark:'Remark',question:'Question',claim:'Claim',thm:'Theorem',lem:'Lemma',prop:'Proposition',cor:'Corollary',defn:'Definition',ex:'Example',rem:'Remark'};
const BOXES=['proof','quote','center'],LISTS=['itemize','enumerate'],MATH_ENV=/^(equation|align|gather|alignat|multline)\*?$/;
const STYLES={textbf:'strong',emph:'em',textit:'em',underline:'u',texttt:'code',textsc:'span',text:'span'};
const HEADS={section:3,subsection:4,subsubsection:5,paragraph:6};
const SYMBOLS={'%':'%','&':'&','#':'#','_':'_','{':'{','}':'}','$':'$',' ':' ',',':'\u2009',ldots:'…',dots:'…',quad:'\u2003',qquad:'\u2003\u2003',
  LaTeX:'LaTeX',TeX:'TeX',S:'§',textbackslash:'\\',noindent:'',smallskip:'',medskip:'',bigskip:'',newpage:'',hfill:'\u2003',qed:'∎',qedhere:''};
const ACCENTS={"'":'\u0301','`':'\u0300','^':'\u0302','"':'\u0308','~':'\u0303','=':'\u0304','.':'\u0307',c:'\u0327',v:'\u030c',H:'\u030b',u:'\u0306',k:'\u0328'};

// Characters pdflatex cannot print by itself, and the math command that can.
const UNICODE={};`α alpha β beta γ gamma δ delta ε varepsilon ϵ epsilon ζ zeta η eta θ theta ϑ vartheta ι iota κ kappa λ lambda μ mu µ mu ν nu ξ xi π pi ρ rho σ sigma ς varsigma τ tau υ upsilon φ varphi ϕ phi χ chi ψ psi ω omega Γ Gamma Δ Delta Θ Theta Λ Lambda Ξ Xi Π Pi Σ Sigma Υ Upsilon Φ Phi Ψ Psi Ω Omega ≤ le ≥ ge ≠ ne ≈ approx ≡ equiv ∼ sim ≅ cong ∝ propto → to ← leftarrow ↔ leftrightarrow ⇒ Rightarrow ⇐ Leftarrow ⇔ Leftrightarrow ↦ mapsto ∈ in ∉ notin ∋ ni ⊂ subset ⊆ subseteq ⊃ supset ⊇ supseteq ∪ cup ∩ cap ∅ emptyset ∀ forall ∃ exists ∞ infty ∂ partial ∇ nabla ∫ int ∑ sum ∏ prod ± pm × times ÷ div · cdot ∘ circ ⊕ oplus ⊗ otimes ⊥ perp ∥ parallel ⟨ langle ⟩ rangle ∧ wedge ∨ vee ¬ neg ħ hbar ℏ hbar ℓ ell □ square ∎ blacksquare ∖ setminus √ surd ⋯ cdots ∣ mid`.split(' ').forEach((x,i,a)=>{if(i%2===0)UNICODE[x]='\\'+a[i+1]});
Object.assign(UNICODE,{'ℝ':raw`\mathbb{R}`,'ℕ':raw`\mathbb{N}`,'ℤ':raw`\mathbb{Z}`,'ℚ':raw`\mathbb{Q}`,'ℂ':raw`\mathbb{C}`,'°':'{}^\\circ','¹':'{}^1','²':'{}^2','³':'{}^3','−':'-','′':"'"});
const PRINTS=/[\u0020-\u007e\n\t\u00a0-\u00ac\u00ae-\u0107\u010a-\u010f\u0111-\u0113\u0116-\u011f\u0143-\u0148\u0150-\u015b\u015e-\u0165\u016e-\u0171\u0178-\u017e\u2013\u2014\u2018-\u201a\u201c-\u201e\u2026\u20ac]/;

const escapeTex=s=>String(s).replace(/[\\{}$&#%_^~]/g,c=>({'\\':'\\textbackslash{}','^':'\\textasciicircum{}','~':'\\textasciitilde{}'}[c]||'\\'+c));
// A control word swallows the next space, so close it with {} in the output.
const count=(s,c)=>s.split(c).length-1;

function parseNote(text){
  const src=String(text).normalize('NFC').replace(/\r\n?/g,'\n').replace(/[\u0000-\u0008\u000b-\u001f\u007f\u200b\ufeff]/g,'');
  const issues=[],macros={},open=[];let i=0;
  const line=(at=i)=>count(src.slice(0,at),'\n')+1;
  const issue=(msg,at=i)=>issues.push({line:line(at),at,msg});
  const match=re=>{re.lastIndex=i;return re.exec(src)};     // re must be sticky
  // Index of the } that closes the { at position at, or -1 if the paragraph or the region ends first.
  const close=(at,end,blank=false)=>{let d=0;for(let j=at;j<end;j++){const c=src[j];if(c==='\\')j++;else if(c==='{')d++;else if(c==='}'&&--d===0)return j;
    else if(!blank&&c==='\n'&&/^\n[ \t]*\n/.test(src.slice(j,j+200)))return -1}return -1};
  const find=(s,end,brace)=>{let d=0;for(let j=i;j<end;j++){if(src.startsWith(s,j)&&d<=0)return j;const c=src[j];if(c==='\\')j++;else if(brace&&c==='{')d++;else if(brace&&c==='}')d--;
    else if(s==='$'&&c==='\n'&&/^\n[ \t]*\n/.test(src.slice(j,j+200)))return -1}return -1};
  const literal=s=>({t:'text',s,literal:true});
  const group=(from,to,fn)=>{const keep=i;i=from;const out=fn(to);i=Math.max(keep,to+1);return out};

  function math(opener,closer,display,end){
    const at=i;i+=opener.length;let j=find(closer,end,closer==='$');if(j<0&&closer==='$')j=find(closer,end,false);
    if(j<0){i=at+opener.length;issue(`This ${opener} has no matching ${closer}${closer==='$'?' in the same paragraph. For a dollar sign, write \\$':''}.`,at);return literal(opener)}
    const s=src.slice(i,j);i=j+closer.length;return {t:'math',s,display,line:line(at),at};
  }
  // One inline token ending before `end`. deep: inside braces, where LaTeX allows no displayed formulas.
  function inline(end,deep){
    const c=src[i],at=i;let m;
    if(c==='$'){const two=src[i+1]==='$';return two&&!deep?math('$$','$$',true,end):math('$','$',false,end)}
    if(c==='\\'){
      if(src[i+1]==='(')return math('\\(','\\)',false,end);
      if(src[i+1]==='[')return math('\\[','\\]',!deep,end);
      if((m=match(/\\\\\*?(\[[\d.]+(pt|em|ex|cm|mm|in)\])?/y))){i+=m[0].length;return {t:'break'}}
      if((m=match(/\\(?:(['`^"~=.])(?:\{([A-Za-z])\}|([A-Za-z]))|([cvHuk])\{([A-Za-z])\})/y))&&i+m[0].length<=end){i+=m[0].length;
        return {t:'raw',tex:m[0],show:((m[2]||m[3]||m[5])+ACCENTS[m[1]||m[4]]).normalize('NFC')}}
      if((m=match(/\\(label|ref|eqref|cite)\{([A-Za-z0-9:._, -]+)\}/y))){i+=m[0].length;return {t:'raw',tex:m[0],show:m[1]==='label'?'':`[${m[1]}: ${m[2]}]`}}
      if((m=match(/\\([A-Za-z]+)(\*?)/y))){const name=m[1];
        if(Object.hasOwn(STYLES,name)&&src[i+name.length+1]==='{'){const from=i+name.length+1,to=close(from,end);
          if(to<0){i=from;issue(`The { after \\${name} has no matching } in the same paragraph.`,at);return literal('\\'+name)}
          i=from;return {t:'style',name,kids:group(from+1,to,e=>inlines(e))}}
        if(Object.hasOwn(SYMBOLS,name)){i+=name.length+1;m=match(/\{\}|[ \t]*\n?(?![ \t]*\n)[ \t]*/y);i+=m?m[0].length:0;return {t:'raw',tex:`\\${name}{}`,show:SYMBOLS[name]}}
        i+=name.length+1;issue(`\\${name} does not work outside a formula here. If it is math, put it between $ signs. It is printed as typed.`,at);return literal('\\'+name)}
      const d=src[i+1];if(d!==undefined&&i+1<end&&Object.hasOwn(SYMBOLS,d)){i+=2;return {t:'raw',tex:'\\'+d,show:SYMBOLS[d]}}
      i++;issue('This backslash does not start a command I know. It is printed as typed.',at);return literal('\\')}
    if(c==='{'){const to=close(i,end);if(to<0){i++;issue('This { has no matching } in the same paragraph. For a printed brace, write \\{.',at);return literal('{')}
      return {t:'group',kids:group(i+1,to,e=>inlines(e))}}
    if(c==='}'){i++;issue('This } has no matching {. For a printed brace, write \\}.',at);return literal('}')}
    if(c==='%'&&(at===0||src[at-1]==='\n')&&!deep){m=match(/%([^\n]*)/y);i+=m[0].length;return {t:'comment',s:m[1]}}
    if(c==='~'){i++;return {t:'raw',tex:'~',show:'\u00a0'}}
    if(c==='^'||c==='_'){i++;issue(`${c} outside a formula is printed as a plain character. Put formulas between $ signs.`,at);return literal(c)}
    m=match(/[^\\${}%~^_\n]+|[\s\S]/y);const s=m[0].slice(0,end-i);i+=s.length;return {t:'text',s};
  }
  function inlines(end){const out=[];while(i<end)out.push(inline(end,true));return out}

  // Blocks until \end{name} or, inside a list, until \item.
  function blocks(inList){
    const out=[];let cur=[];
    const flush=()=>{if(cur.some(n=>n.t!=='text'||n.s.trim()))out.push({t:'p',kids:cur});cur=[]};
    while(i<src.length){
      const at=i;let m;
      if((m=match(/\n[ \t]*\n\s*/y))){i+=m[0].length;flush();continue}
      if((m=match(/\\(?:re)?newcommand\*?\s*\{?\\([A-Za-z]+)\}?\s*(?:\[([0-9])\])?\s*(?=\{)|\\def\s*\\([A-Za-z]+)((?:#[0-9])*)\s*(?=\{)/y))){
        const from=i+m[0].length,to=close(from,src.length,true);
        if(to>0){const name=m[1]||m[3];
          if(/^(begin|end.*|par|item|documentclass|usepackage|left|right|text|def|let|section|emph)$/.test(name))issue(`\\${name} is part of LaTeX itself, so it cannot be redefined here.`,at);
          else{const text=src.slice(from+1,to),args=m[1]?+(m[2]||0):m[4].length/2;
            if([...text.replace(/\\#/g,'').matchAll(/#(.?)/g)].some(x=>!(x[1]>=1&&x[1]<=args)))issue(`\\${name} uses an argument such as #1 that its definition does not declare. Write \\newcommand{\\${name}}[1]{...}.`,at);
            else macros[name]=[text,args]}
          i=to+1;continue}}
      if(inList&&match(/\\item(?![A-Za-z])/y)){flush();return out}
      if((m=match(/\\(section|subsection|subsubsection|paragraph)(\*?)(?=\{)/y))){const from=i+m[0].length,to=close(from,src.length);
        if(to>0){flush();i=from;out.push({t:'head',name:m[1],star:m[2],kids:group(from+1,to,e=>inlines(e))});continue}}
      if((m=match(/\\end\{([A-Za-z]+\*?)\}/y))){
        if(open.includes(m[1])){flush();return out}
        i+=m[0].length;issue(`\\end{${m[1]}} has no matching \\begin{${m[1]}}.`,at);cur.push(literal(m[0]));continue}
      if((m=match(/\\begin\{([A-Za-z]+\*?)\}/y))){const name=m[1],stop=`\\end{${name}}`;
        if(MATH_ENV.test(name)||name==='verbatim'||!(Object.hasOwn(THEOREMS,name)||BOXES.includes(name)||LISTS.includes(name))){
          const from=i+m[0].length,to=src.indexOf(stop,from);
          if(to<0){i=from;issue(`\\begin{${name}} has no matching ${stop}.`,at);cur.push(literal(m[0]));continue}
          i=to+stop.length;
          if(MATH_ENV.test(name))cur.push({t:'math',s:src.slice(from,to),display:true,env:name,line:line(at),at});
          else{flush();const known=name==='verbatim';if(!known)issue(`I cannot show \\begin{${name}} here. It is printed as typed.`,at);
            out.push({t:'verbatim',s:known?src.slice(from,to):src.slice(at,i)})}
          continue}
        flush();i+=m[0].length;let title=null;
        if((m=match(/\s*\[/y))){const from=i+m[0].length;let j=from,d=0;for(;j<src.length&&!(src[j]===']'&&d===0)&&src[j]!=='\n';j++)if(src[j]==='\\')j++;else if(src[j]==='{')d++;else if(src[j]==='}')d--;
          if(src[j]===']'){i=from;title=inlines(j);i=j+1}}
        open.push(name);let node;
        if(LISTS.includes(name)){node={t:'list',name,title,items:[]};
          const first=blocks(true);if(first.length){issue(`Text in ${name} must come after an \\item. It is shown as its own item.`,at);node.items.push({kids:first})}
          while(match(/\\item(?![A-Za-z])/y)){i+=5;const it={label:null};const l=match(/[ \t]*\[([^\]\n]*)\]/y);if(l){const s=i+l[0].indexOf('[')+1;i=s;it.label=inlines(s+l[1].length);i=s+l[1].length+1}
            else{const w=match(/[ \t]*/y);i+=w[0].length}
            it.kids=blocks(true);node.items.push(it)}
        }else node={t:'env',name,title,kids:blocks(false)};
        open.pop();out.push(node);
        if(src.startsWith(stop,i))i+=stop.length;else issue(`\\begin{${name}} has no matching ${stop}.`,at);
        continue}
      cur.push(inline(src.length,false));
    }
    flush();return out}
  const tree=[];while(i<src.length)tree.push(...blocks(false));
  return {tree,issues,macros};
}

// What KaTeX should see: no labels, no blank lines, and no comments (LaTeX would drop those as well).
function cleanMath(n){return n.s.replace(/\\[\s\S]|%[^\n]*\n/g,x=>x[0]==='%'?'':x).replace(/\n\s*\n/g,'\n').trim()}
// Why this formula cannot be exported as it is, or null. K is KaTeX, or null if it did not load (then only structure is checked).
function mathProblem(n,macros,K){
  const s=cleanMath(n),bare=s.replace(/\\[^A-Za-z]/g,'');
  if(!s)return 'This formula is empty.';
  if(bare.includes('%'))return 'A % starts a comment in LaTeX. Write \\% for a percent sign.';
  let d=0;for(const c of bare){if(c==='{')d++;if(c==='}'&&--d<0)break}
  if(d)return d>0?'A { in this formula has no matching }.':'A } in this formula has no matching {.';
  const inner=s.match(/\\begin\{(equation|align|gather|alignat|multline)\*?\}/);
  if(inner&&!(n.display&&!n.env&&soleEnv(s)))return `\\begin{${inner[1]}} cannot sit inside another formula. Use \\begin{aligned}, or remove the surrounding brackets.`;
  const odd=[...bare.matchAll(/\\([A-Za-z]+)/g)].map(x=>x[1]).find(x=>PREVIEW_ONLY.has(x)&&!Object.hasOwn(macros,x));
  if(odd)return `\\${odd} is not a standard LaTeX command, so the .tex file could not use it.`;
  if(K)try{K.renderToString(katexSource(n),katexOptions(n,macros))}catch(e){return readable(e.message)}
  return null;
}
// \[ \begin{align}..\end{align} \] is an error in LaTeX although KaTeX accepts it; export the environment alone.
const soleEnv=s=>{const m=s.match(/^\\begin\{((?:equation|align|gather|alignat|multline)\*?)\}[\s\S]*\\end\{\1\}$/);return !!m&&count(s,`\\begin{${m[1]}}`)===1};
const katexSource=n=>{const s=cleanMath(n).replace(/\\label\{[^}]*\}/g,'');return (n.env?`\\begin{${n.env}}${s}\\end{${n.env}}`:s).replace(/\{multline(\*?)\}/g,'{gather$1}')};
const katexOptions=(n,macros)=>{const m={};for(const k in SHORT)m['\\'+k]=SHORT[k][0];for(const k in macros)m['\\'+k]=macros[k][0];
  return {displayMode:n.display,throwOnError:true,strict:'ignore',trust:false,maxSize:40,maxExpand:1000,macros:m}};
function readable(msg){
  const u=msg.match(/Undefined control sequence: (\\[A-Za-z]+|\\.)/);if(u)return `I do not know the command ${u[1]}. Check the spelling.`;
  if(/Expected '}', got 'EOF'/.test(msg))return 'A { in this formula has no matching }.';
  if(/Expected 'EOF', got '}'/.test(msg))return 'A } in this formula has no matching {.';
  if(/got '&'/.test(msg))return 'An & needs an environment such as aligned, cases or pmatrix around it.';
  if(/Double (super|sub)script/.test(msg))return `Two ${/super/.test(msg)?'superscripts':'subscripts'} in a row. Use braces, as in x^{a^b}.`;
  if(/Expected group/.test(msg))return 'Something is missing after '+(msg.match(/after '([^']+)'/)?.[1]||'a command')+'.';
  if(/\\right|\\left/.test(msg))return 'Each \\left needs a matching \\right.';
  return 'This formula has an error: '+msg.replace(/^KaTeX parse error: /,'').replace(/ at position \d+:?[\s\S]*| at end of input:?[\s\S]*/,'')+'.';
}
// Every formula problem in the tree, in order.
function mathIssues(note,K){const out=[];walk(note.tree,n=>{if(n.t==='math'){const msg=mathProblem(n,note.macros,K);if(msg)out.push({line:n.line,at:n.at,msg})}});return out}
function walk(nodes,f){for(const n of nodes){f(n);for(const k of ['title','kids','label'])if(Array.isArray(n[k]))walk(n[k],f);if(n.items)walk(n.items,f)}}

// Preview. doc: the document; K: KaTeX or null.
function toDom(note,parent,doc,K){
  const mk=(tag,p,text,cls)=>{const e=doc.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;p.append(e);return e};
  const all=(ns,p)=>ns.forEach(n=>put(n,p)),prose=s=>s.replace(/---/g,'—').replace(/--/g,'–').replace(/``/g,'“').replace(/''/g,'”').replace(/`/g,'‘').replace(/'/g,'’');
  const numbers={};
  function put(n,p){
    if(n.t==='text')p.append(doc.createTextNode(n.literal?n.s:prose(n.s)));
    else if(n.t==='raw')p.append(doc.createTextNode(n.show));
    else if(n.t==='break')mk('br',p);
    else if(n.t==='style'||n.t==='group')all(n.kids,mk(n.t==='group'?'span':STYLES[n.name],p));
    else if(n.t==='p'){if(n.kids.some(k=>k.t!=='comment'&&(k.t!=='text'||k.s.trim())))all(n.kids,mk('div',p,'','par'))}
    else if(n.t==='head')all(n.kids,mk('h'+HEADS[n.name],p));
    else if(n.t==='verbatim')mk('pre',p,n.s);
    else if(n.t==='list'){const l=mk(n.name==='itemize'?'ul':'ol',p),k=(n.title||[]).map(x=>x.s||'').join('').match(/[aAiI]/);if(k&&n.name==='enumerate')l.setAttribute('type',k[0]);
      n.items.forEach(x=>{const li=mk('li',l);if(x.label){const b=mk('strong',li);all(x.label,b);mk('span',li,' ')}all(x.kids,li)})}
    else if(n.t==='env'){const d=mk('div',p,'','env '+n.name),name=THEOREMS[n.name];
      const h=mk(name?'strong':'em',d);
      if(name){numbers.n=(numbers.n||0)+1;mk('span',h,name+' '+numbers.n)}else if(n.name==='proof')mk('span',h,n.title?'':'Proof');
      if(n.title){if(name)mk('span',h,' (');all(n.title,h);if(name)mk('span',h,')')}
      if(name||n.name==='proof')mk('span',h,'. ');all(n.kids,d);if(n.name==='proof')mk('div',d,'∎','qed')}
    else if(n.t==='math'){const box=mk(n.display?'div':'span',p,'',n.display?'display':''),why=mathProblem(n,note.macros,K);
      if(why){mk('code',box,cleanMath(n)||'(empty)','bad');mk('span',box,' ['+why+']','badmsg');return}
      if(!K){mk('code',box,cleanMath(n));return}
      try{K.render(katexSource(n),box,katexOptions(n,note.macros))}catch(e){box.textContent=cleanMath(n)}}
  }
  all(note.tree,parent);
}

// Does this token put ink on the page? LaTeX refuses a line break before anything has been printed.
const printed=n=>n.t==='math'||(n.t==='text'&&!!n.s.trim())||(n.t==='raw'&&!!n.show.trim())||(!!n.kids&&n.kids.some(printed));
// Export. Broken formulas are printed as text, with the original in a comment, so that the file still compiles.
function toTex({title,text,date,statement},K){
  title=title.replace(/[\u0000-\u001f\u007f\u200b\ufeff]/g,' ').normalize('NFC');
  const note=parseNote(text),given=statement?parseNote(statement.text):null,used=new Set();let broken=0;
  const comment=s=>s.split('\n').map(x=>'% '+x).join('\n');
  const guard=s=>/^\s*\[/.test(s)?'{}'+s:s;           // a leading [ would be read as an option
  const join=ns=>{let out='',ink=false;for(const n of ns){if(n.t==='break'){if(ink)out+='\\\\{}'}else{ink=ink||printed(n);out+=one(n,out)}}return out};
  function one(n,before=''){
    if(n.t==='text')return escapeTex(n.s);
    if(n.t==='raw')return n.tex;
    if(n.t==='comment')return (before&&!before.endsWith('\n')?'\n':'')+'%'+n.s;
    if(n.t==='style')return n.name==='text'?`{${join(n.kids)}}`:`\\${n.name}{${join(n.kids)}}`;
    if(n.t==='group')return `{${join(n.kids)}}`;
    if(n.t==='p')return join(n.kids).trim();
    if(n.t==='head')return `\\${n.name}${n.star}{${join(n.kids)}}`;
    if(n.t==='verbatim')return n.s.includes('\\end{verbatim}')?`\\texttt{${escapeTex(n.s)}}`:`\\begin{verbatim}\n${n.s.replace(/^\n|\n$/g,'')}\n\\end{verbatim}`;
    if(n.t==='list'){if(!n.items.length)return '';const o=n.name==='enumerate'&&n.title?n.title.map(x=>x.s||'').join(''):'';
      return `\\begin{${n.name}}${/^[\w().: -]+$/.test(o)?`[${escapeTex(o)}]`:''}\n${n.items.map(x=>`\\item${x.label?`[{${join(x.label)}}]`:''} ${x.label?body(x.kids):guard(body(x.kids))}`).join('\n')}\n\\end{${n.name}}`}
    if(n.t==='env'){const name=THEOREMS[n.name]?THEOREMS[n.name].toLowerCase():n.name,opt=n.title&&(THEOREMS[n.name]||name==='proof')?`[{${join(n.title)}}]`:'';
      return `\\begin{${name}}${opt}\n${opt?body(n.kids):guard(body(n.kids))}\n\\end{${name}}`}
    if(n.t==='math'){const s=cleanMath(n),why=mathProblem(n,note.macros,K);
      if(why){broken++;return `${before&&!before.endsWith('\n')?'\n':''}% CHECK this formula (${why.replace(/\s+/g,' ')}) It was:\n${comment(n.s)}\n\\texttt{${escapeTex(s.replace(/\s+/g,' '))}}`}
      if(n.env)return `\\begin{${n.env}}\n${s}\n\\end{${n.env}}`;
      return n.display?(soleEnv(s)?s:`\\[\n${s}\n\\]`):`$${s}$`}
    return ''}
  const body=ns=>ns.map(n=>one(n)).filter(Boolean).join('\n\n');
  const main=body(note.tree),front=given?body([{t:'env',name:'theorem',title:[{t:'text',s:statement.title}],kids:given.tree}]):'';
  const own=note.macros,all=main+front+title+Object.values(own).map(x=>x[0]).join('');
  for(const c of all)if(c in UNICODE||!PRINTS.test(c))used.add(c);
  const lost=[...used].filter(c=>!(c in UNICODE)),hex=c=>c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0');
  const define=([k,[s,n]])=>`\\providecommand{\\${k}}{}\\renewcommand{\\${k}}${n?`[${n}]`:''}{${s}}`;
  const tex=raw`\documentclass[11pt]{article}
\usepackage[T1]{fontenc}
\usepackage[margin=1in]{geometry}
\usepackage{iftex,amsmath,amssymb,amsthm,mathtools,mathrsfs,amscd,bm,cancel,xcolor,enumerate}
\theoremstyle{definition}
`+[...new Set(Object.values(THEOREMS))].map((x,i)=>`\\newtheorem{${x.toLowerCase()}}${i?'[theorem]':''}{${x}}`).join('\n')+'\n'
   +Object.entries({...SHORT,...own}).map(define).join('\n')+'\n'
   +(used.size?'\\ifPDFTeX\n'+[...used].map(c=>`\\DeclareUnicodeCharacter{${hex(c)}}{${UNICODE[c]?`\\ensuremath{${UNICODE[c]}}`:`\\text{(U+${hex(c)})}`}}`).join('\n')+'\n\\fi\n':'')
   +`\\title{${escapeTex(title.replace(/\s+/g,' ').trim()||'Untitled note')}}\n\\author{}\n\\date{${escapeTex(date||'')}}\n\\begin{document}\n\\maketitle\n`
   +(front?front+'\n\n':'')+main+'\n\\end{document}\n';
  return {tex,broken,lost};
}
const fileName=t=>(t.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)||'note')+'.tex';
if(typeof module!=='undefined')module.exports={parseNote,toDom,toTex,mathIssues,mathProblem,escapeTex,fileName,SHORT,UNICODE,THEOREMS};
