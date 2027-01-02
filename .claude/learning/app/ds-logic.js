// Confidence interval coverage. Everything random comes from a seed, so a round can be repeated exactly.
function rng(seed){let a=seed>>>0;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}   // mulberry32
const gauss=u=>Math.sqrt(-2*Math.log(1-u()))*Math.cos(2*Math.PI*u());
const POPS={
  normal:{name:'Normal (bell curve)',mean:10,sd:2,draw:u=>10+2*gauss(u)},
  exp:{name:'Skewed (exponential, like waiting times)',mean:10,sd:10,draw:u=>-10*Math.log(1-u())},
  lognormal:{name:'Very skewed (lognormal, like incomes)',mean:10*Math.exp(.5),sd:10*Math.sqrt(Math.E*(Math.E-1)),draw:u=>10*Math.exp(gauss(u))}};
const METHODS={
  z:'The true sigma is known: mean ± z·σ/√n',
  t:'Sigma is estimated by s: mean ± t·s/√n',
  zs:'A shortcut: estimated s, but still z: mean ± z·s/√n'};

const bisect=(f,lo,hi)=>{for(let i=0;i<80;i++){const m=(lo+hi)/2;f(m)<0?lo=m:hi=m}return (lo+hi)/2};
function simpson(f,a,b,n=400){const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3}
// Critical value c with P(-c < Z < c) = level, for a standard normal Z.
const zCrit=level=>bisect(c=>2*simpson(x=>Math.exp(-x*x/2),0,c)/Math.sqrt(2*Math.PI)-level,0,10);
// The same for Student's t. With x = √df·tan θ the density becomes a constant times cos(θ)^(df-1).
// Its constant is Γ((df+1)/2)/(√π Γ(df/2)); the ratio r(df) obeys r(1) = 1/√π, r(k+1) = (k/2)/r(k).
function tCrit(level,df){let r=1/Math.sqrt(Math.PI);for(let k=1;k<df;k++)r=k/2/r;
  const c=r/Math.sqrt(Math.PI),inside=a=>2*c*simpson(x=>Math.cos(x)**(df-1),0,a);
  return Math.sqrt(df)*Math.tan(bisect(a=>inside(a)-level,0,Math.PI/2))}

// Many studies, each with n values and one interval. below/above: the whole interval lies below/above the true mean.
function coverage({pop,n,level,method,trials=10000,seed=1,keep=50}){
  const P=POPS[pop],u=rng(seed),c=method==='t'?tCrit(level,n-1):zCrit(level);let hits=0,below=0,above=0,width=0;const sample=[];
  for(let k=0;k<trials;k++){let m=0,q=0;for(let i=1;i<=n;i++){const x=P.draw(u),d=x-m;m+=d/i;q+=d*(x-m)}   // running mean and sum of squares
    const half=c*(method==='z'?P.sd:Math.sqrt(q/(n-1)))/Math.sqrt(n),lo=m-half,hi=m+half;
    if(hi<P.mean)below++;else if(lo>P.mean)above++;else hits++;
    width+=2*half;if(k<keep)sample.push([lo,hi])}
  const p=hits/trials;
  return {coverage:p,hits,below,above,trials,width:width/trials,mean:P.mean,sample,noise:1.96*Math.sqrt(Math.max(p*(1-p),1/trials)/trials)};
}
function badConfig({n,level}){
  if(!Number.isInteger(n)||n<2||n>500)return 'The sample size n must be a whole number from 2 to 500.';
  if(!(level>=.5&&level<=.999))return 'The level must be between 50 and 99.9 percent.';
  return null}
const sideOf=r=>{const m=r.below+r.above;return m<20||Math.abs(r.below-r.above)<3*Math.sqrt(m)?'same':r.below>r.above?'below':'above'};

// What to think about after the result: a nudge first, then the explanation, then one question with its answer.
function lesson({pop,method}){
  const skew=pop!=='normal';
  if(method==='zs')return {
    nudge:'With z and a known sigma the level is exact for normal data. What is different about the number that multiplies z here, from one sample to the next?',
    why:`The level of z·σ/√n relies on dividing by the true σ. Here σ is replaced by s, which changes from sample to sample. When s happens to be small, the interval is too short, and it misses more often. The number z knows nothing about this. The t value is larger than z to pay for it, and the two agree as n grows, because s then settles near σ.${skew?' On top of this, the population is skewed, so a small sample mean is not close to normal either. Both problems lower the coverage.':''}`,
    ask:'Keep everything else the same and raise n from 5 to 100. What happens to the gap between the coverage and the level, and which quantity in the formula is responsible?',
    ans:skew?'The gap shrinks. Two things improve: s gets closer to σ, and by the central limit theorem the standardized mean gets closer to normal. For a very skewed population the second is slow, so a gap can remain even at n = 100.':'The gap almost disappears. The estimate s gets closer to σ, so z·s/√n gets closer to z·σ/√n, which has exactly the stated level for normal data.'};
  if(!skew)return {
    nudge:method==='z'?'Which hypotheses does the formula use, and does this population satisfy all of them?':'The value t is larger than z. What uncertainty is it paying for?',
    why:method==='z'?'Independent normal values have a normal mean, with standard deviation σ/√n. So (mean − μ)/(σ/√n) is exactly standard normal, and it lies between −z and z with probability equal to the level. Normality is used for the word "exactly", independence for the √n, and the known σ for dividing by a fixed number. All three hold here, for every n, so the coverage equals the level apart from simulation noise.':'For independent normal values, (mean − μ)/(s/√n) follows Student\'s t distribution with n − 1 degrees of freedom exactly. Normality is used twice: it makes the mean normal, and it makes the mean independent of s. The larger t value pays for not knowing σ. So the coverage equals the level for every n, apart from simulation noise.',
    ask:'One study is finished and its interval is (9.1, 11.3). A colleague says: "The probability that the true mean is in (9.1, 11.3) is exactly the level." What did your simulation count, and what in it was random?',
    ans:'The simulation counted how many intervals, out of many repeated samples, contain a fixed true mean. The intervals were random and the mean was not. The level describes the method before the data are seen. Once the interval is (9.1, 11.3), the mean is in it or not. To give that interval a probability you need a prior distribution for the mean, which is the Bayesian approach.'};
  return {
    nudge:method==='z'?'The standard deviation σ/√n is right for any population. So which step of the argument can still fail?':'Suppose a small sample happens to contain no large value. What does that do to the mean, and what does it do to s?',
    why:method==='z'?'Independence and the known σ still give the mean the standard deviation σ/√n. What fails is normality: for a skewed population the mean of a small sample is skewed too, so z is not the exact cutoff. The central limit theorem repairs this only as n grows. The total coverage can still be near the level, because too few misses on one side can balance too many on the other. Look at the two sides separately.':'The t value is exact only for normal data. In a right-skewed population most samples contain few large values. Then the mean is too low and s is too small at the same time, so the interval is short and sits below the true mean. That is why most misses lie below. The central limit theorem helps as n grows, and the more skewed the population, the larger n must be.',
    ask:'A textbook says that n = 30 is large enough for these intervals. What would you look at before trusting that for a real data set, and why?',
    ans:'Look at the shape of the data: strong skewness or a few extreme values mean that n = 30 may be too small. The central limit theorem says what happens as n grows, but gives no number that works for every population. Useful steps are to plot the data, simulate from a similar population as you did here, or work with the logarithm if that question also makes sense.'};
}
if(typeof module!=='undefined')module.exports={rng,POPS,METHODS,zCrit,tCrit,coverage,badConfig,sideOf,lesson};
