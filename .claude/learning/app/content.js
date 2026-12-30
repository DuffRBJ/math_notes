// Course content. TeX goes in \( \). Each proof step: text, why (the justification), key (hidden first when fading).
const r = String.raw;
const ITEMS = [
 {id:'contraction', area:'Analysis', needs:[], title:'Contraction Lemma',
  statement:r`Let \(X\) be a nonempty complete metric space and \(f:X\to X\) satisfy \(d(f(x),f(y))\le c\,d(x,y)\) for all \(x,y\), with a fixed \(c\in[0,1)\). Then \(f\) has exactly one fixed point.`,
  steps:[
   {text:r`Pick \(x_0\) and set \(x_{n+1}=f(x_n)\). Then \(d(x_{n+1},x_n)\le c^n d(x_1,x_0)\).`, why:'Apply the contraction inequality n times.'},
   {text:r`For \(m>n\), \(d(x_m,x_n)\le \frac{c^n}{1-c}d(x_1,x_0)\), so \((x_n)\) is Cauchy.`, why:'Triangle inequality, then a geometric series. This needs c < 1.', key:true},
   {text:r`So \(x_n\to x\) for some \(x\in X\).`, why:'X is complete.'},
   {text:r`\(f(x)=\lim f(x_n)=\lim x_{n+1}=x\).`, why:'A contraction is Lipschitz, hence continuous.'},
   {text:r`If \(f(x)=x\) and \(f(y)=y\), then \(d(x,y)\le c\,d(x,y)\), so \(x=y\).`, why:'Since c < 1, the inequality forces d(x,y) = 0.', key:true}]},
 {id:'uc-compact', area:'Analysis', needs:[], title:'Continuous on compact implies uniformly continuous',
  statement:r`If \(K\) is a compact metric space and \(f:K\to Y\) is continuous (\(Y\) a metric space), then \(f\) is uniformly continuous.`,
  steps:[
   {text:r`Suppose not. Then there are \(\varepsilon>0\) and \(x_n,y_n\in K\) with \(d(x_n,y_n)<1/n\) but \(d(f(x_n),f(y_n))\ge\varepsilon\).`, why:'Negate the definition and take delta = 1/n.'},
   {text:r`Some subsequence \(x_{n_k}\to x\in K\).`, why:'Compact metric spaces are sequentially compact.'},
   {text:r`Along the same indices, \(y_{n_k}\to x\) too.`, why:'d(y,x) is at most d(y,x_n) + d(x_n,x), and both terms tend to 0.', key:true},
   {text:r`So \(f(x_{n_k})\to f(x)\) and \(f(y_{n_k})\to f(x)\), giving \(d(f(x_{n_k}),f(y_{n_k}))\to0\), a contradiction.`, why:'f is continuous at x, and both sequences have the same limit.', key:true}]},
 {id:'eigen-indep', area:'Linear algebra', needs:[], title:'Eigenvectors for distinct eigenvalues are independent',
  statement:r`If \(Tv_i=\lambda_i v_i\) with \(v_i\ne0\) and the \(\lambda_i\) distinct, then \(v_1,\dots,v_k\) are linearly independent.`,
  steps:[
   {text:r`Suppose they are dependent. Among nontrivial relations, take one with the fewest nonzero coefficients. After relabeling, \(a_1v_1+\dots+a_mv_m=0\) with every \(a_i\ne0\).`, why:'A nonempty set of positive integers has a least element.'},
   {text:r`Here \(m\ge2\).`, why:'If m = 1 then a_1 v_1 = 0 with a_1 nonzero, which contradicts v_1 being nonzero.', key:true},
   {text:r`Apply \(T\), then subtract \(\lambda_1\) times the relation: \(\sum_{i\ge2}a_i(\lambda_i-\lambda_1)v_i=0\).`, why:'T is linear, and the i = 1 term cancels.'},
   {text:r`This relation is shorter and still nontrivial, a contradiction.`, why:'For i at least 2, a_i is nonzero and the eigenvalues are distinct, so each coefficient is nonzero.', key:true}]},
];
if (typeof module!=='undefined') module.exports={ITEMS};
