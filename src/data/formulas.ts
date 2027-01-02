import { FormulaCategory } from '../types';

export const FORMULAS: FormulaCategory[] = [
  {
    category: '1. Counting & Probability',
    paper: 'BOTH',
    items: [
      'nPr = n!/(n-r)! | nCr = n!/(r!(n-r)!) | Circular: (n-1)!',
      'Stars & Bars (r identical items, n distinct boxes): C(n+r-1, r)',
      'P(A∪B) = P(A)+P(B)-P(A∩B) | P(A|B) = P(A∩B)/P(B)',
      'Bayes: P(Ai|B) = P(B|Ai)P(Ai) / Σ P(B|Aj)P(Aj)',
      'SHORTCUT: At least one = 1 - P(none). Independent: P(A∩B) = P(A)P(B).'
    ]
  },
  {
    category: '2. Random Variables & Distributions',
    paper: 'BOTH',
    items: [
      'E[aX+b] = aE[X]+b | Var(aX+b) = a² Var(X) | Var(X) = E[X²] - (E[X])²',
      'Var(X+Y) = Var(X)+Var(Y)+2Cov(X,Y) | Cov = E[XY]-E[X]E[Y]',
      'Total Expectation: E[X]=E[E[X|Y]] | Total Variance: Var(X)=E[Var(X|Y)]+Var(E[X|Y])',
      'Bernoulli(p): p, p(1-p) | Binomial(n,p): np, np(1-p) | Poisson(λ): λ, λ',
      'Uniform[a,b]: (a+b)/2, (b-a)²/12 | Exponential(λ): 1/λ, 1/λ², P(X>t)=e^-λt'
    ]
  },
  {
    category: '3. Statistics & Hypothesis Tests',
    paper: 'DA',
    items: [
      'Sample variance divides by (n-1): s² = Σ(x-x̄)²/(n-1)',
      'CLT: Sample mean ~ N(μ, σ²/n) for large n',
      'CI z-values: 90% → 1.645 | 95% → 1.96 | 99% → 2.576',
      'z-test = (x̄-μ0)/(σ/√n) | t-test = (x̄-μ0)/(s/√n), df = n-1',
      'Chi-squared = Σ(O-E)²/E | Independence table df = (r-1)(c-1)'
    ]
  },
  {
    category: '4. Linear Algebra',
    paper: 'BOTH',
    items: [
      'rank(A) + nullity(A) = number of columns',
      'Ax=b consistent iff rank(A) = rank([A|b]); unique if rank = n',
      'Σλ = trace(A) | Πλ = det(A) | det(kA) = k^n det(A)',
      'Orthogonal: Q^T Q = I, |λ|=1 | Idempotent: P²=P, λ∈{0,1}, rank=trace',
      '2×2 Eigenvalues shortcut: λ² - (trace)λ + det = 0 | SVD: σ = √eig(A^T A)'
    ]
  },
  {
    category: '5. Calculus & Optimization',
    paper: 'BOTH',
    items: [
      'Differentiable ⇒ Continuous (converse FALSE, e.g. |x| at 0)',
      'Taylor: f(a+h) = f(a) + f’(a)h + f’’(a)h²/2! + ...',
      'e^x = 1+x+x²/2!+... | sin x = x-x³/3!+... | cos x = 1-x²/2!+...',
      'Extrema on [a,b]: solve f’=0 AND ALWAYS check endpoints a, b!',
      'L’Hopital: ONLY for 0/0 or ∞/∞ forms'
    ]
  },
  {
    category: '6. Python, DSA & Algorithms',
    paper: 'BOTH',
    items: [
      'Python: -7//2 = -4, -7%2 = 1. Slicing = shallow copy. Default args created once!',
      'Binary Tree: max nodes at height h = 2^(h+1)-1; leaves = two-child nodes + 1',
      'Adjacent swaps in Bubble/Insertion sort = Number of inversions',
      'Binary Search: floor(log2 n) + 1 worst-case comparisons',
      'BFS/DFS: O(V+E) | Dijkstra: O((V+E) log V), no negative edges'
    ]
  },
  {
    category: '7. Databases & Warehousing',
    paper: 'BOTH',
    items: [
      'SQL Order: FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY',
      'COUNT(*) counts NULLs; COUNT(col), SUM, AVG, MIN, MAX ignore NULLs',
      'BCNF: left side superkey | 3NF: superkey OR right side prime',
      'B+ Tree internal: nP + (n-1)K ≤ block | Leaf: m(K+Pr) + Pn ≤ block',
      'Cuboids = Π(Li + 1) | min-max = (v-min)/(max-min) | z-score = (v-mean)/sd'
    ]
  },
  {
    category: '8. Machine Learning & AI',
    paper: 'DA',
    items: [
      'Ridge: (X^T X + λI)^(-1) X^T y | SVM Margin = 2 / ||w||',
      'Precision = TP/(TP+FP) | Recall = TP/(TP+FN) | F1 = 2PR/(P+R)',
      'Entropy = -Σ p log2 p | Gini = 1 - Σ p² | Dense params = in×out + out',
      'A*: f = g + h | Admissible: h ≤ h* | Consistent: h(n) ≤ c(n,m)+h(m)',
      'Alpha-Beta: prune when α ≥ β | Bayes Net Joint = Π P(node | parents)'
    ]
  },
  {
    category: '9. Aptitude & CS Quick Sheet',
    paper: 'BOTH / CS',
    items: [
      'Up x%, Down x%: net -x²/100 % | Equal distances avg speed: 2ab/(a+b)',
      'Clock angle = |30H - 5.5M|° | Knock-out matches = players - 1',
      'CS Pipeline: (k+n-1)t | AMAT = hit + miss_rate × penalty',
      'CS Deadlock-free bound: Σ(max_i - 1) + 1 | TLB: h(t+m) + (1-h)(t+2m)',
      'CS IPv4 usable hosts in /n: 2^(32-n) - 2 | Go-Back-N: 2^m - 1'
    ]
  },
  {
    category: '10. Quantitative Aptitude Tricks (Visual Sheets)',
    paper: 'BOTH',
    items: [
      'Logs & Indices: log_a(b) = log_c(b)/log_c(a) | AP: S_n = n/2[2a+(n-1)d] | GP |r|<1: S_∞ = a/(1-r)',
      'Number System: N = a^p b^q c^r ⇒ Factors = (p+1)(q+1)(r+1) | Divisibility 11: alternating digit sum diff divisible by 11',
      'Time & Work / Pipes: Take LCM(times) as total work; Emptying pipe rate is negative',
      'Successive % Change: a + b + ab/100 (use negative for decrease) | Replacement Avg: New = Old + (y-x)/n',
      'Mixture & Alligation: Cheaper:Dearer = (D-M):(M-C) | Repeated replacement remaining = V(1 - x/V)^n',
      'Boats & Trains: Boat u=(D+U)/2, Stream v=(D-U)/2 | 1 m/s = 18/5 km/h | Sector Angle = (Val/Total)×360°'
    ]
  },
  {
    category: '11. CS 45-Day Cheat Sheet (DSA, DBMS, LA)',
    paper: 'CS',
    items: [
      'Master Theorem T(n)=aT(n/b)+f(n): compare f(n) vs n^(log_b a). Loop j<i ⇒ Θ(n²); doubling inner limit ⇒ Θ(n)',
      'Lossless Binary Decomposition R1,R2: (R1∩R2) → R1 OR (R1∩R2) → R2 | 3NF lossless+dep-preserving always exists',
      'Conflict Serializability: Add Ti→Tj for RW/WR/WW on same item; acyclic precedence graph ⇔ serializable',
      'LU Decomposition A=LU: Solve Ly=b (forward), then Ux=y (backward). Doolittle: L has 1s on diag; Crout: U has 1s',
      '120-Min Study Method: 0–55m Concept + 2–3 examples → 55–105m 5–10 PYQs + Error Log → 105–120m Active Recall (<60% ⇒ repair next session)'
    ]
  }
];
