// The map: units from foundations to master's level. Draft by Claude, meant to be argued with and edited.
// unit(id, stage, title, needs, can, books, links). stage: 0 foundations, 1 undergraduate, 2 master's.
// can: something to do on a blank page, so that the status is a fact and not a feeling.
// links: app items ('item:contraction') or pages ('lab.html'). No links means the app has no content for the unit.
const STAGES=['Foundations','Undergraduate','Master\'s'];
const FIELDS={math:'Mathematics',physics:'Physics',data:'Data science'};
const UNITS=[];
const inField=field=>(id,stage,title,needs,can,books=[],links=[])=>UNITS.push({id,field,stage,title,needs:needs?needs.split(' '):[],can,books,links});

let unit=inField('math');
unit('functions',0,'Algebra, functions and trigonometry','','Solve equations and inequalities, and sketch a function from its formula, including exponentials, logarithms, sine and cosine.');
unit('calc1',0,'Calculus in one variable','functions','Differentiate and integrate standard functions, and explain the fundamental theorem of calculus with a picture.',['Spivak, Calculus']);
unit('proof',0,'Logic, sets and proof','functions','Write a direct proof, a proof by contradiction and a proof by induction, with a reason for every line.',['Velleman, How to Prove It','Hammack, Book of Proof']);
unit('calc2',0,'Calculus in several variables','calc1','Compute gradients, Jacobians and multiple integrals, and use the divergence theorem and Stokes\' theorem on an example.');
unit('linalg',0,'Linear algebra: vectors and matrices','functions','Solve a linear system, find a basis for a kernel and an image, and compute eigenvalues of a 3 by 3 matrix.',['Strang, Introduction to Linear Algebra']);
unit('odes',1,'Ordinary differential equations','calc1 linalg','Solve linear systems with constant coefficients, and sketch the phase portrait of a system in the plane.',['Strogatz, Nonlinear Dynamics and Chaos']);
unit('linalg2',1,'Linear algebra with proofs','linalg proof','Prove that eigenvectors for distinct eigenvalues are independent, and state the spectral theorem with all its hypotheses.',['Axler, Linear Algebra Done Right'],['item:eigen-indep']);
unit('analysis',1,'Real analysis','calc1 proof','Prove the mean value theorem and that a uniform limit of continuous functions is continuous.',['Abbott, Understanding Analysis','Lay, Analysis with an Introduction to Proof','Rudin, Principles of Mathematical Analysis']);
unit('metric',1,'Metric spaces and compactness','analysis','Prove the contraction lemma, and that a continuous function on a compact metric space is uniformly continuous.',['Rudin, Principles of Mathematical Analysis'],['item:contraction','item:uc-compact']);
unit('analysis2',1,'Analysis in several variables','metric calc2 linalg2','State the inverse and implicit function theorems, and prove one of them from the contraction lemma.',['Duistermaat and Kolk, Multidimensional Real Analysis I']);
unit('algebra',1,'Groups, rings and fields','proof linalg2','Prove the first isomorphism theorem and use it to identify a quotient you have not seen before.',['Dummit and Foote, Abstract Algebra']);
unit('combin',1,'Combinatorics and graphs','proof','Count the same set in two ways, and solve a recurrence with a generating function.',['Stanley, Enumerative Combinatorics']);
unit('numbers',1,'Elementary number theory','proof','Solve a system of congruences, and explain why RSA decryption recovers the message.',['Hardy and Wright, An Introduction to the Theory of Numbers']);
unit('complex',1,'Complex analysis','analysis calc2','Evaluate a real integral with residues, and prove Liouville\'s theorem from Cauchy\'s formula.',['Stein and Shakarchi, Complex Analysis']);
unit('prob',1,'Probability','calc2 proof','Compute with conditional expectation, and say what the law of large numbers and the central limit theorem each claim.',['Blitzstein and Hwang, Introduction to Probability']);
unit('numerics',1,'Numerical analysis','analysis linalg odes','Estimate truncation and rounding error for a method, and check the predicted order on a computer.',['Trefethen and Bau, Numerical Linear Algebra']);
unit('topology',1,'Topology','metric','Prove that a continuous bijection from a compact space to a Hausdorff space is a homeomorphism.',['Munkres, Topology']);
unit('measure',2,'Measure and integration','metric','State monotone and dominated convergence, and give an example where the limit and the integral cannot be exchanged.',['Folland, Real Analysis']);
unit('functional',2,'Functional analysis','measure topology linalg2','Prove that a closed subspace of a Hilbert space has a nearest point to every vector, and say where completeness is used.',['Conway, A Course in Functional Analysis']);
unit('algebra2',2,'Graduate algebra: modules and Galois theory','algebra','Derive the Jordan form from the structure of modules over a principal ideal domain, and compute a Galois group.',['Dummit and Foote, Abstract Algebra']);
unit('algtop',2,'Algebraic topology','topology algebra','Compute the fundamental group and the homology of a surface from a gluing diagram.',['Hatcher, Algebraic Topology']);
unit('manifolds',2,'Smooth manifolds','analysis2 topology','Show that a level set is a manifold, and integrate a differential form over it.',['Lee, Introduction to Smooth Manifolds']);
unit('pde',2,'Partial differential equations','functional odes calc2','Prove existence of a weak solution to the Poisson problem with zero boundary values.',['Evans, Partial Differential Equations']);
unit('prob2',2,'Probability with measure theory','prob measure','Prove the central limit theorem with characteristic functions, and use a martingale to solve a gambling problem.',['Durrett, Probability: Theory and Examples']);

unit=inField('physics');
unit('units',0,'Units, estimation and limiting cases','functions','Estimate a quantity to within a factor of ten, and reject a wrong formula by units or by an extreme case.',[],['lab.html']);
unit('newton',0,'Newtonian mechanics','calc1 units','Turn a physical situation with two connected bodies into equations, solve for the motion, and test the result in extreme cases.',['Kleppner and Kolenkow, An Introduction to Mechanics'],['lab.html']);
unit('em1',0,'Electricity and magnetism','newton calc2','Find a field with Gauss\'s law or Ampere\'s law, and say which symmetry makes that possible.',['Purcell and Morin, Electricity and Magnetism']);
unit('waves',1,'Oscillations and waves','newton odes','Find the normal modes of two coupled oscillators, and explain resonance with damping.');
unit('mech',1,'Analytical mechanics','newton odes calc2','Write the Lagrangian of a pendulum on a moving support, and read a conserved quantity from a symmetry.',['Taylor, Classical Mechanics']);
unit('thermal',1,'Thermal physics','newton prob','Derive the Boltzmann factor, and use a partition function to find the energy of a two-level system.',['Schroeder, An Introduction to Thermal Physics']);
unit('relativity',1,'Special relativity','newton linalg','Solve a collision with four-momentum, and resolve the twin paradox with spacetime intervals.',['Taylor and Wheeler, Spacetime Physics']);
unit('em2',1,'Electrodynamics','em1 waves','Derive the wave equation from Maxwell\'s equations, and solve a boundary value problem for the potential.',['Griffiths, Introduction to Electrodynamics']);
unit('quantum',1,'Quantum mechanics','waves linalg prob','Solve the harmonic oscillator with ladder operators, and predict measurement probabilities for a spin.',['Griffiths, Introduction to Quantum Mechanics']);
unit('errors',1,'Measurement and error analysis','units prob','Propagate uncertainties through a formula, and judge a fit from its residuals and chi-squared.',['Taylor, An Introduction to Error Analysis']);
unit('mech2',2,'Graduate mechanics','mech','Use canonical transformations and action-angle variables, and explain what Liouville\'s theorem conserves.',['Goldstein, Classical Mechanics']);
unit('quantum2',2,'Graduate quantum mechanics','quantum linalg2 mech','Add angular momenta, and use time-dependent perturbation theory to find a transition rate.',['Sakurai and Napolitano, Modern Quantum Mechanics']);
unit('em3',2,'Graduate electrodynamics','em2 complex relativity','Derive the radiation from an accelerated charge, and write Maxwell\'s equations in covariant form.',['Jackson, Classical Electrodynamics']);
unit('statmech',2,'Statistical mechanics','thermal quantum','Derive the Fermi and Bose distributions, and analyze the Ising model with mean field theory.',['Pathria and Beale, Statistical Mechanics']);
unit('gr',2,'General relativity','relativity mech manifolds','Derive the Schwarzschild orbits, and compute the precession of a planet\'s orbit.',['Carroll, Spacetime and Geometry']);
unit('solid',2,'Condensed matter','statmech quantum2','Derive energy bands for a periodic potential, and explain why some crystals conduct and others do not.',['Ashcroft and Mermin, Solid State Physics']);
unit('qft',2,'Quantum field theory','quantum2 em3 complex','Quantize a scalar field, and compute a tree-level scattering amplitude from Feynman rules.',['Peskin and Schroeder, An Introduction to Quantum Field Theory']);

unit=inField('data');
unit('coding',0,'Programming for data','functions','Write a tested function that reads a messy file, cleans it and returns a summary.');
unit('describe',0,'Exploring and plotting data','coding','Choose a plot that answers a stated question, and name one thing the plot cannot show.',['Wickham, ggplot2: Elegant Graphics for Data Analysis']);
unit('sql',0,'Databases and SQL','coding','Join and aggregate several tables, and check that the join did not duplicate or lose rows.');
unit('infer',1,'Statistical inference','prob describe','Build a confidence interval, say what its level promises, and test that promise by simulation.',['Casella and Berger, Statistical Inference'],['ds-lab.html']);
unit('regress',1,'Linear and logistic regression','infer linalg','Derive least squares as a projection, and diagnose a model from its residuals.',['James, Witten, Hastie and Tibshirani, An Introduction to Statistical Learning']);
unit('ml',1,'Machine learning foundations','regress','Choose a model with cross-validation without leaking test data, and explain bias and variance on an example.',['James, Witten, Hastie and Tibshirani, An Introduction to Statistical Learning']);
unit('experiments',1,'Design of experiments','infer','Plan a randomized experiment with a sample size, and say which question it can answer.',['Montgomery, Design and Analysis of Experiments']);
unit('bayes',2,'Bayesian statistics','infer numerics','Fit a hierarchical model by simulation, and check it against data it should be able to reproduce.',['Gelman and others, Bayesian Data Analysis']);
unit('optim',2,'Convex optimization','analysis2 linalg2 numerics','Recognize a convex problem, write its dual, and prove a convergence rate for gradient descent.',['Boyd and Vandenberghe, Convex Optimization']);
unit('learning',2,'Statistical learning theory and methods','ml optim','Derive ridge, lasso and boosting, and bound the error of a simple class of classifiers.',['Hastie, Tibshirani and Friedman, The Elements of Statistical Learning']);
unit('deep',2,'Deep learning','ml calc2','Derive backpropagation for a small network, train it, and explain one failure with evidence.',['Goodfellow, Bengio and Courville, Deep Learning']);
unit('causal',2,'Causal inference','regress experiments','Draw the assumed causes as a graph, and say which variables to adjust for and which to leave alone.',['Hernan and Robins, Causal Inference: What If']);
unit('series',2,'Time series','regress','Model trend, season and autocorrelation, and test forecasts only on later data.',['Shumway and Stoffer, Time Series Analysis and Its Applications']);
unit('project',2,'A complete data project','ml sql causal','Take a real question from raw data to a written recommendation, with its uncertainty and code that someone else can run.');

const unitById=id=>UNITS.find(u=>u.id===id);
const statusOf=(units,id)=>units[id]?.s||'new';
const missing=(units,u)=>u.needs.filter(n=>statusOf(units,n)!=='can');
// Unlocked next: every prerequisite is solid, and the unit itself is not yet.
const unlocked=units=>UNITS.filter(u=>statusOf(units,u.id)!=='can'&&!missing(units,u).length);
// All prerequisites, and their prerequisites, that are not marked yet.
function behind(units,u,seen=new Set()){for(const n of u.needs)if(!seen.has(n)){seen.add(n);behind(units,unitById(n),seen)}return [...seen].filter(n=>statusOf(units,n)!=='can')}
function setStatus(units,id,s,now){if(s==='new')delete units[id];else units[id]={s,t:now}}
if(typeof module!=='undefined')module.exports={UNITS,STAGES,FIELDS,unitById,statusOf,missing,unlocked,behind,setStatus};
