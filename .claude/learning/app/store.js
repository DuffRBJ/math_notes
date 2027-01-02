// Saved data, shared by every page. One localStorage key holds everything, so one export is a full backup.
// Every change goes through update(), which rereads first: two open tabs then do not erase each other's work.
const STORE_KEY='math-workshop';
// items: reviews. notes: current attempt per theorem. attempts: earlier ones. checks: last-line reasons.
// docs: notebook. units: map status. labs: data lab rounds. Files from before 2027 have only items, notes, maybe checks.
const PARTS={items:{},notes:{},checks:[],attempts:{},docs:{},units:{},labs:[]};
const plain=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const sameKind=(x,k)=>Array.isArray(PARTS[k])?Array.isArray(x):plain(x);
function fill(d){const o={...(plain(d)?d:{})};for(const k in PARTS)if(!sameKind(o[k],k))o[k]=Array.isArray(PARTS[k])?[]:{};return o}

let unsaved=null;                         // used only while the browser refuses to save
function load(){
  if(unsaved)return unsaved;
  let raw=null;
  try{raw=localStorage.getItem(STORE_KEY);const d=JSON.parse(raw);if(raw!==null&&!plain(d))throw 0;return fill(d)}
  catch(e){if(raw)try{if(!localStorage.getItem(STORE_KEY+'-damaged'))localStorage.setItem(STORE_KEY+'-damaged',raw)}catch(x){}
    return fill({})}
}
function update(change){
  const d=load();change(d);
  try{localStorage.setItem(STORE_KEY,JSON.stringify(d));unsaved=null}catch(e){unsaved=d}
  if(typeof document!=='undefined')warn(!!unsaved);
  return d;
}
function warn(on){let w=document.getElementById('unsaved');
  if(on&&!w){w=document.createElement('p');w.id='unsaved';w.className='alert';w.setAttribute('role','alert');
    w.textContent='Your browser is not saving (storage is full or blocked). Your work is kept only while this page stays open. Copy it somewhere safe.';document.body.prepend(w)}
  else if(!on&&w)w.remove()}

// Reads an export. Throws if it is not one. Returns only the parts that the file contains.
const CHECK={
  items:s=>plain(s)&&Array.isArray(s.history)&&['interval','solid','level','due'].every(k=>Number.isFinite(s[k])),
  notes:s=>typeof s==='string',
  docs:n=>plain(n)&&typeof n.title==='string'&&typeof n.text==='string',
  units:u=>plain(u)&&(u.s==='learning'||u.s==='can'),
  attempts:a=>Array.isArray(a)&&a.every(x=>plain(x)&&typeof x.text==='string'),
  labs:plain,checks:plain};
function readExport(text){
  const d=JSON.parse(text);
  if(!plain(d)||!d.items||!d.notes)throw Error('not an export');
  for(const k in PARTS)if(k in d&&!(sameKind(d[k],k)&&Object.values(d[k]).every(CHECK[k])))throw Error('bad '+k);
  return d;
}
// Parts missing from an old file stay as they are, so importing one cannot erase the notebook.
const mergeExport=(now,file)=>fill({...now,...file});
if(typeof module!=='undefined')module.exports={STORE_KEY,PARTS,fill,load,update,readExport,mergeExport};
