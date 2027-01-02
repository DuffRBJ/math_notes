// Atwood machine: m1 and m2 hang over an ideal pulley; a > 0 means m2 moves down; T is the string tension.
// parse() turns a typed formula in m1, m2, g into a function. Only these tokens are accepted.
function parse(src){
  const t=src.match(/m1|m2|g|\d+(?:\.\d+)?|[-+*/^()]|\S/g)||[];
  if(!t.length)throw Error('Type a formula first.');
  const atom=x=>/^(m1|m2|g|\d.*)$/.test(x),out=[];
  t.forEach((x,i)=>{if(!atom(x)&&!/^[-+*/^()]$/.test(x))throw Error('I do not know "'+x+'". Use only m1, m2, g, numbers, + - * / ^ and parentheses.');
    if(i&&(atom(x)||x==='(')&&(atom(t[i-1])||t[i-1]===')'))out.push('*');
    out.push(x==='^'?'**':x)});
  let f;try{f=Function('m1','m2','g','return '+out.join(' '))}catch(e){throw Error('That formula does not parse. Check the parentheses.')}
  return f;
}
const near=(x,y)=>Number.isFinite(x)&&Math.abs(x-y)<1e-6*(1+Math.abs(y));
const S=[[1,2,10],[3,2,9.8],[0.5,4,1.6]];
const all=p=>S.every(s=>p(...s));
const CHECKS={
 a:[['Equal masses balance',f=>near(f(2,2,10),0)],
    ['With m1 = 0, m2 falls freely',f=>near(f(0,3,9.8),9.8)],
    ['Swapping the masses reverses the motion',f=>all((m,n,g)=>near(f(m,n,g),-f(n,m,g)))],
    ['Doubling both masses changes nothing',f=>all((m,n,g)=>near(f(2*m,2*n,g),f(m,n,g)))],
    ['Doubling g doubles the acceleration',f=>all((m,n,g)=>near(f(m,n,2*g),2*f(m,n,g)))]],
 T:[['With m1 = 0, the string is slack',f=>near(f(0,3,9.8),0)],
    ['With equal masses, the string holds one weight',f=>near(f(2,2,10),20)],
    ['Swapping the masses does not change the tension',f=>all((m,n,g)=>near(f(m,n,g),f(n,m,g)))],
    ['Tension lies between the two weights',f=>all((m,n,g)=>f(m,n,g)>Math.min(m,n)*g&&f(m,n,g)<Math.max(m,n)*g)]]};
const newton=(a,T)=>[['Net force on m1 equals m1 times its acceleration',all((m,n,g)=>near(T(m,n,g)-m*g,m*a(m,n,g)))],
                     ['Net force on m2 equals m2 times its acceleration',all((m,n,g)=>near(n*g-T(m,n,g),n*a(m,n,g)))]];
if(typeof module!=='undefined')module.exports={parse,CHECKS,newton};
