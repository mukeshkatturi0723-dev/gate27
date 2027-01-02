export interface HighWeightTopicRow {
  topic: string;
  subject: string;
  questions: number;
  marks: number;
  askedAll3Years: boolean;
  topicId: string;
}

export const DA_HIGH_WEIGHT_TOPICS: HighWeightTopicRow[] = [
  { topic: 'Python Programming & Recursion', subject: 'PDSA', questions: 9, marks: 16, askedAll3Years: true, topicId: 'py-core' },
  { topic: 'Standard Distributions (Poisson, Exp, Normal)', subject: 'Prob & Stats', questions: 8, marks: 12, askedAll3Years: true, topicId: 'prob-rv' },
  { topic: 'Expectation, Variance & Joint Distributions', subject: 'Prob & Stats', questions: 7, marks: 12, askedAll3Years: true, topicId: 'prob-rv' },
  { topic: 'Eigenvalues, SVD & Quadratic Forms', subject: 'Linear Algebra', questions: 6, marks: 10, askedAll3Years: true, topicId: 'la-eigen' },
  { topic: 'Sorting (Bubble, Insertion, Quick, Merge)', subject: 'PDSA', questions: 6, marks: 9, askedAll3Years: true, topicId: 'dsa-sort-graph' },
  { topic: 'Linear Classifiers, LDA & SVM', subject: 'Machine Learning', questions: 6, marks: 9, askedAll3Years: false, topicId: 'ml-supervised' },
  { topic: 'Graph Algorithms (BFS, DFS, Topological, Shortest Path)', subject: 'PDSA', questions: 5, marks: 9, askedAll3Years: true, topicId: 'dsa-sort-graph' },
  { topic: 'Counting & Basic Probability', subject: 'Prob & Stats', questions: 6, marks: 8, askedAll3Years: true, topicId: 'prob-bayes' },
  { topic: 'Relational Algebra & Tuple Calculus', subject: 'DBMS', questions: 5, marks: 8, askedAll3Years: true, topicId: 'db-sql' },
  { topic: 'Maxima, Minima & Optimization', subject: 'Calculus', questions: 5, marks: 8, askedAll3Years: true, topicId: 'calc-limits' },
  { topic: 'Random Variables & CDF', subject: 'Prob & Stats', questions: 4, marks: 7, askedAll3Years: true, topicId: 'prob-rv' },
  { topic: 'Neural Networks & Gradient Descent', subject: 'Machine Learning', questions: 4, marks: 7, askedAll3Years: true, topicId: 'ml-supervised' },
  { topic: 'SQL (GROUP BY, HAVING, Nested, Joins)', subject: 'DBMS', questions: 4, marks: 6, askedAll3Years: true, topicId: 'db-sql' },
  { topic: 'Functional Dependencies & Normalization', subject: 'DBMS', questions: 4, marks: 6, askedAll3Years: true, topicId: 'db-norm' },
  { topic: 'Data Warehousing & Data Transformation', subject: 'DBMS', questions: 4, marks: 6, askedAll3Years: true, topicId: 'db-warehouse' },
  { topic: 'Uninformed & Informed Search (A*, BFS, DFS)', subject: 'AI', questions: 4, marks: 6, askedAll3Years: true, topicId: 'ai-search' },
  { topic: 'Conditional Probability & Bayes Theorem', subject: 'Prob & Stats', questions: 3, marks: 5, askedAll3Years: true, topicId: 'prob-bayes' },
  { topic: 'Matrices, Determinant & Rank', subject: 'Linear Algebra', questions: 4, marks: 6, askedAll3Years: true, topicId: 'la-matrices' },
  { topic: 'Clustering (k-Means & Hierarchical)', subject: 'Machine Learning', questions: 4, marks: 6, askedAll3Years: true, topicId: 'ml-unsupervised' },
  { topic: 'Adversarial Search (Minimax & Alpha-Beta)', subject: 'AI', questions: 3, marks: 4, askedAll3Years: true, topicId: 'ai-search' },
  { topic: 'Propositional Logic', subject: 'AI', questions: 4, marks: 5, askedAll3Years: true, topicId: 'ai-logic' }
];

export interface QuantSheet {
  title: string;
  formulas: string[];
  tip: string;
}

export const QUANT_VISUAL_SHEETS: QuantSheet[] = [
  {
    title: '1. Logarithms, Indices & Progressions',
    formulas: [
      'log_a(x) = y ⇔ a^y = x (a > 0, a ≠ 1, x > 0) | log_a(1) = 0, log_a(a) = 1',
      'log_a(xy) = log_a x + log_a y | log_a(x/y) = log_a x - log_a y | log_a(x^n) = n log_a x',
      'Change of Base: log_a(b) = log_c(b) / log_c(a)',
      'AP: a_n = a + (n-1)d | S_n = n/2 [2a + (n-1)d]',
      'GP: a_n = a r^(n-1) | S_n = a(r^n - 1)/(r - 1) | For |r|<1: S_∞ = a / (1 - r)'
    ],
    tip: 'Use change of base or log10 symmetry (like n^log(m) = m^log(n)) immediately!'
  },
  {
    title: '2. Time & Work + Pipes & Cisterns',
    formulas: [
      'Work = Rate × Time | 1-day work = 1/x | Together: Time = 1 / (1/x + 1/y)',
      'Efficiency ∝ 1/Time: if A:B efficiency = m:n, then A:B time = n:m',
      'Pipes: Filling rate = +1/Time, Emptying rate = -1/Time',
      'LCM Method: Take LCM(times) as Total Work units to avoid fractions!'
    ],
    tip: 'Always convert pipe rates to LCM units—it cuts calculation errors to zero.'
  },
  {
    title: '3. Number System & Percentages',
    formulas: [
      'HCF × LCM = Product of 2 numbers',
      'If N = a^p × b^q × c^r: Number of factors = (p+1)(q+1)(r+1)',
      'Divisibility: 3 ⇒ digit sum ÷ 3 | 9 ⇒ digit sum ÷ 9 | 11 ⇒ alternating digit sum diff ÷ 11',
      'Successive % Change: Net % = a + b + (ab/100) (use negative for decrease)'
    ],
    tip: 'Never simply add successive percentages—always apply a + b + ab/100!'
  },
  {
    title: '4. Ratio, Proportion & Averages',
    formulas: [
      'Proportion a:b = c:d ⇒ ad = bc | Componendo: (a+b)/b = (c+d)/d',
      'Combined Avg = (n1 A1 + n2 A2) / (n1 + n2) | Weighted Avg = Σ(wx) / Σw',
      'Replacement Avg: New Avg = Old Avg + (y - x) / n (when x is replaced by y)'
    ],
    tip: 'Keep units identical before forming ratios.'
  },
  {
    title: '5. Boats, Streams & Trains',
    formulas: [
      'Downstream = u + v | Upstream = u - v',
      'Boat u = (Down + Up)/2 | Stream v = (Down - Up)/2',
      'Train passing platform: Time = (L_train + L_platform) / Speed',
      'Relative Speed: Opposite = v1 + v2 | Same direction = |v1 - v2|'
    ],
    tip: 'For two trains crossing, always add both lengths for Total Distance.'
  },
  {
    title: '6. Mixture & Alligation',
    formulas: [
      'Mean Price = (q1 p1 + q2 p2) / (q1 + q2)',
      'Alligation Rule: Cheaper : Dearer = (Dearer - Mean) : (Mean - Cheaper)',
      'Repeated Replacement: Original remaining = V (1 - x/V)^n'
    ],
    tip: 'Draw the cross-diagram (D - M) : (M - C) to solve mixture ratios in 10 seconds.'
  },
  {
    title: '7. Geometry & Coordinate Geometry',
    formulas: [
      'Heron’s Formula: Area = √(s(s-a)(s-b)(s-c)), s = (a+b+c)/2',
      'Distance = √((x2-x1)² + (y2-y1)²) | Slope m = (y2-y1)/(x2-x1)',
      'Triangle Area from vertices: ½ |x1(y2-y3) + x2(y3-y1) + x3(y1-y2)|'
    ],
    tip: 'Draw a quick labeled diagram before solving geometry questions.'
  },
  {
    title: '8. Profit/Loss, SI & CI',
    formulas: [
      'SP = CP × (100 ± %)/100 | SI = (P × R × T)/100',
      'CI Amount: A = P(1 + R/100)^T | Half-yearly: (1 + R/200)^(2T) | Quarterly: (1 + R/400)^(4T)',
      '3 Successive Changes: Final = Initial × (1 ± a/100)(1 ± b/100)(1 ± c/100)'
    ],
    tip: 'SI is always calculated on Principal, whereas CI compounds on the previous Amount.'
  },
  {
    title: '9. Permutation, Combination & Speed/DI',
    formulas: [
      'nPr = n!/(n-r)! | nCr = n!/(r!(n-r)!) | Circular Permutation = (n-1)!',
      'Unit Conversion: 1 m/s = 18/5 km/h | 1 km/h = 5/18 m/s',
      'Equal distances avg speed = 2ab/(a+b) | Pie Chart Sector Angle = (Value/Total) × 360°'
    ],
    tip: 'Swap test: if swapping two selected items changes the outcome, use Permutation; else Combination.'
  }
];

export const CS_SPRINT_CHEAT_SHEETS = [
  {
    area: '120-Minute Daily Sprint & Attempt Method',
    bullets: [
      '0–55 min: Concept learning + 2–3 worked examples (one-page notes).',
      '55–105 min: Attempt 5–10 PYQs/practice problems without looking at solutions; log exact stuck step.',
      '105–120 min: Active recall — close notes, reproduce formulas & short quiz. If <60% correct, repair next day!',
      '3-Pass Exam Strategy: Pass 1 (direct/familiar Qs) → Pass 2 (2–4 step medium Qs) → Pass 3 (lengthy/uncertain).'
    ]
  },
  {
    area: 'DSA & Algorithms Cheat Sheet',
    bullets: [
      'Order: 1 < log n < n < n log n < n² < n³ < 2^n < n!.',
      'Loop Shortcuts: j < i inside i=1..n ⇒ Θ(n²); doubling inner limit ⇒ 1+2+4+..+n = Θ(n).',
      'Master Theorem T(n)=aT(n/b)+f(n): Compare f(n) vs n^(log_b a) across the 3 cases.',
      'Heaps: peek O(1), insert/delete O(log n), build-heap O(n). MST: Kruskal (DSU) & Prim (PQ).'
    ]
  },
  {
    area: 'DBMS & Transactions Cheat Sheet',
    bullets: [
      'SQL: WHERE filters rows before GROUP BY; HAVING filters groups after. COUNT(*) counts NULLs; COUNT(col) ignores NULLs.',
      'Keys: Attributes absent from all RHS must be in EVERY candidate key.',
      'Lossless Binary Decomposition R1, R2: (R1 ∩ R2) → R1 OR (R1 ∩ R2) → R2.',
      'Conflict Serializability: Add Ti → Tj for RW/WR/WW on same item; acyclic precedence graph ⇔ serializable.'
    ]
  },
  {
    area: 'OS, Linear Algebra & Digital Logic',
    bullets: [
      'OS Scheduling: Turnaround = Completion - Arrival; Waiting = Turnaround - Burst; FIFO can show Belady’s anomaly.',
      'Deadlock: Mutual exclusion, hold & wait, no preemption, circular wait. Single-instance cycle ⇒ deadlock.',
      'LU Decomposition A = LU: Solve Ly = b (forward), then Ux = y (back). Doolittle: L unit diag; Crout: U unit diag.',
      'Digital Logic: n-bit 2’s comp range [-2^(n-1), 2^(n-1)-1]. JK FF: 00 hold, 01 reset, 10 set, 11 toggle.'
    ]
  }
];
