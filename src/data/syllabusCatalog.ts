export interface SyllabusSubtopic {
  name: string;
  priority: 'MUST ★★★' | 'HIGH ★★' | 'COVER ★';
  repeatedNote: string;
  topicId: string;
}

export interface SubjectSyllabus {
  id: string;
  orderRank: number;
  subject: string;
  paper: 'DA' | 'CS' | 'BOTH';
  marks: string;
  ease: 'EASY-GAIN' | 'MEDIUM' | 'TRICKY';
  whyImportant: string;
  repeatedTopics: string[];
  officialSyllabusSummary: string;
  subtopics: SyllabusSubtopic[];
  subjectLinks: { label: string; url: string }[];
}

export const GATE_SYLLABUS_CATALOG: SubjectSyllabus[] = [
  {
    id: 'subj-ga',
    orderRank: 1,
    subject: '1. General Aptitude (Quant, Verbal, Analytical & Spatial)',
    paper: 'BOTH',
    marks: '15 Marks (Guaranteed in BOTH DA & CS)',
    ease: 'EASY-GAIN',
    whyImportant: '15% of the entire paper with ZERO negative-stress heavy maths. Scoring 12–13/15 here is the #1 secret to crossing 50+ marks.',
    repeatedTopics: [
      'Percentages (+x%, -x% = -x²/100%)',
      'Time, Speed, Distance & Average Speed (2ab/(a+b))',
      'Time & Work / Pipes',
      'Data Interpretation (Bar/Pie/Table % change)',
      'Spatial: Paper Folding, Cube Painting, Mirror Rotation',
      'Verbal: Prepositions, Sentence Completion, Inference'
    ],
    officialSyllabusSummary:
      'Verbal Aptitude (Basic English grammar, tenses, articles, prepositions, vocabulary, reading & comprehension, narrative sequencing) • Quantitative Aptitude (Data interpretation, ratios, percentages, powers/exponents, logarithms, permutations & combinations, mensuration, elementary statistics & probability) • Analytical Aptitude (Logic, deduction, induction, analogy, numerical relations) • Spatial Aptitude (Transformations: translation, rotation, scaling, mirroring, assembling, grouping, paper folding/cutting, 2D/3D patterns).',
    subtopics: [
      { name: 'Quantitative Aptitude (%, Ratio, Work, Speed, Clocks, P&C, Logs, DI)', priority: 'MUST ★★★', repeatedNote: '4–5 Qs every year (6–8 marks)', topicId: 'ga-quant' },
      { name: 'Verbal, Analytical & Spatial Aptitude (Grammar, Inference, Cubes, Folding)', priority: 'MUST ★★★', repeatedNote: '5–6 Qs every year (7–9 marks)', topicId: 'ga-verbal-spatial' }
    ],
    subjectLinks: [
      { label: 'GateOverflow GA PYQs', url: 'https://gateoverflow.in/tag/general-aptitude' },
      { label: 'GFG GATE Aptitude', url: 'https://www.geeksforgeeks.org/gate-general-aptitude/' }
    ]
  },
  {
    id: 'subj-db',
    orderRank: 2,
    subject: '2. Database Management & Warehousing',
    paper: 'BOTH',
    marks: '16–18 Marks (DA) | 7–9 Marks (CS)',
    ease: 'EASY-GAIN',
    whyImportant: 'Highest marks-per-hour-of-study ratio in GATE DA! Pure logic, zero calculus, and questions repeat exact patterns (ER tables, SQL NULLs, BCNF, Serializability).',
    repeatedTopics: [
      'ER Model to Minimum Relational Tables (1:1, 1:N, M:N, Weak Entity, Multivalued)',
      'SQL Execution Order, GROUP BY + HAVING, NOT IN with NULL trap',
      'Relational Algebra (σ, Π, Natural Join, Division ÷)',
      'Candidate Keys via Attribute Closure (X⁺) & 2NF/3NF/BCNF',
      'Lossless Join & Dependency Preservation',
      'Data Warehousing: Star vs Snowflake, OLAP Slice/Dice/Roll-up, SCD Types'
    ],
    officialSyllabusSummary:
      'ER-model, relational model (relational algebra, tuple calculus), database design (integrity constraints, normal forms), SQL, file structures (sequential files, indexing, B and B+ trees), Transactions & concurrency control. DA additionally includes: Data Warehousing & Dimensional Modeling (schemas, concept hierarchies, measures, OLAP operations, data cleaning & transformation).',
    subtopics: [
      { name: 'ER Model, Relational Algebra & SQL (NULLs, Joins, Subqueries, Division)', priority: 'MUST ★★★', repeatedNote: '6–8 Marks every paper', topicId: 'db-sql' },
      { name: 'Normalization, Keys, FD Closure, Lossless & B+ Trees', priority: 'MUST ★★★', repeatedNote: '5–6 Marks every paper', topicId: 'db-norm' },
      { name: 'Data Warehousing, Star/Snowflake, OLAP & Normalization Scaling', priority: 'HIGH ★★', repeatedNote: '3–4 Marks in GATE DA', topicId: 'db-warehouse' }
    ],
    subjectLinks: [
      { label: 'GateOverflow DBMS PYQs', url: 'https://gateoverflow.in/tag/databases' },
      { label: 'GFG DBMS Notes', url: 'https://www.geeksforgeeks.org/dbms/' }
    ]
  },
  {
    id: 'subj-pdsa',
    orderRank: 3,
    subject: '3. Programming, Data Structures & Algorithms',
    paper: 'BOTH',
    marks: '12–15 Marks (DA) | 18–20 Marks (CS)',
    ease: 'EASY-GAIN',
    whyImportant: 'As a B.Tech AI student, Python tracing, Stacks/Queues, Trees, Hashing, and BFS/DFS are natural strengths. Lock 10–13 marks here easily.',
    repeatedTopics: [
      'Python: Mutability/Aliasing, Default Mutable Args, Slicing, Closures',
      'C (for CS): Pointers, Static variables, Recursion call counts',
      'Stack (Infix-Postfix), Circular Queue, Linked List',
      'BST, AVL Rotations, Binary Heapify O(n), Catalan BST count',
      'Hashing (Linear Probing mod N), QuickSort/MergeSort, BFS/DFS, Dijkstra, MST'
    ],
    officialSyllabusSummary:
      'DA: Programming in Python, basic data structures (stacks, queues, linked lists, trees, hash tables), search algorithms (linear, binary), basic sorting algorithms (selection, bubble, insertion, merge, quick), divide & conquer, graph traversal (BFS, DFS), shortest paths. CS: Programming in C, Recursion, Arrays, Stacks, Queues, Linked Lists, Trees, Binary Search Trees, Binary Heaps, Graphs, Searching, Sorting, Hashing, Asymptotic analysis, Greedy, Dynamic Programming, Divide & Conquer.',
    subtopics: [
      { name: 'Python Core, Mutability, Slicing, Closures & Generators (DA)', priority: 'MUST ★★★', repeatedNote: '4–6 Marks in DA', topicId: 'py-core' },
      { name: 'Linear DS: Stacks, Queues, Linked Lists, Hashing & Recurrences', priority: 'MUST ★★★', repeatedNote: '4–5 Marks in DA & CS', topicId: 'dsa-linear' },
      { name: 'Trees, BST, AVL, Binary Heaps & Catalan Numbers', priority: 'MUST ★★★', repeatedNote: '3–4 Marks in DA & CS', topicId: 'dsa-trees' },
      { name: 'Sorting, Graph Traversals (BFS/DFS), Dijkstra & MST', priority: 'HIGH ★★', repeatedNote: '4–5 Marks in DA & CS', topicId: 'dsa-sort-graph' },
      { name: 'C Pointers, Static Scope, Master Theorem, DP & Greedy (CS)', priority: 'MUST ★★★', repeatedNote: '8–10 Marks in CS', topicId: 'cs-c-algo' }
    ],
    subjectLinks: [
      { label: 'NPTEL DSA (Prof. Naveen Garg)', url: 'https://nptel.ac.in/courses/106102064' },
      { label: 'GateOverflow Algorithms PYQs', url: 'https://gateoverflow.in/tag/algorithms' }
    ]
  },
  {
    id: 'subj-ai-ml',
    orderRank: 4,
    subject: '4. Artificial Intelligence & Machine Learning (DA Core)',
    paper: 'DA',
    marks: '18–21 Marks (DA Only)',
    ease: 'MEDIUM',
    whyImportant: 'Pure DA core! Questions are formulaic and conceptual (A* admissibility, Minimax/Alpha-Beta, Precision/Recall/F1, Gini impurity, SVM margin, PCA variance, K-Means).',
    repeatedTopics: [
      'Uninformed (BFS/DFS/UCS/IDS) & Informed Search (A* Admissible vs Consistent)',
      'Adversarial Search: Minimax & Alpha-Beta Pruning',
      'Propositional & First-Order Logic, Bayesian Networks (D-Separation/Collider)',
      'Linear/Ridge/Lasso Regression, Gradient Descent update step',
      'Logistic Regression, Decision Trees (Entropy/Gini), k-NN, Naive Bayes, SVM (2/||w||)',
      'Evaluation: Confusion Matrix, Precision, Recall, F1, ROC-AUC, Bias-Variance',
      'Unsupervised: K-Means, Hierarchical Clustering, PCA Retained Variance'
    ],
    officialSyllabusSummary:
      'ML: Supervised learning (regression, classification, linear/ridge/lasso, logistic regression, k-NN, naive Bayes, LDA, SVM, decision trees, neural networks, bias-variance, cross-validation); Unsupervised learning (clustering: k-means/k-medoid, hierarchical; dimensionality reduction: PCA). AI: Search (informed, uninformed, adversarial), Logic (propositional, predicate), Reasoning under uncertainty (conditional independence, exact & approximate inference in Bayesian networks).',
    subtopics: [
      { name: 'AI Search: BFS, DFS, UCS, A* & Alpha-Beta Pruning', priority: 'MUST ★★★', repeatedNote: '4–5 Marks every DA paper', topicId: 'ai-search' },
      { name: 'AI Logic & Bayesian Networks (D-Separation)', priority: 'HIGH ★★', repeatedNote: '3–4 Marks in DA', topicId: 'ai-logic' },
      { name: 'Supervised ML: Regression, Trees, SVM, Metrics & Bias-Variance', priority: 'MUST ★★★', repeatedNote: '7–9 Marks in DA', topicId: 'ml-supervised' },
      { name: 'Unsupervised ML: K-Means, Clustering & PCA', priority: 'HIGH ★★', repeatedNote: '3–4 Marks in DA', topicId: 'ml-unsupervised' }
    ],
    subjectLinks: [
      { label: 'NPTEL ML (Prof. B. Ravindran, IITM)', url: 'https://nptel.ac.in/courses/106106139' },
      { label: 'GFG GATE DA ML & AI', url: 'https://www.geeksforgeeks.org/gate-data-science-and-artificial-intelligence-tutorial/' }
    ]
  },
  {
    id: 'subj-prob',
    orderRank: 5,
    subject: '5. Probability & Statistics',
    paper: 'BOTH',
    marks: '18–21 Marks (DA) | 3–5 Marks (CS)',
    ease: 'TRICKY',
    whyImportant: 'Single biggest weightage in GATE DA (up to 21 marks!). Even if you find maths tough, mastering the 6 standard distributions + Bayes 10,000-people trick gets you 10+ easy marks.',
    repeatedTopics: [
      'Conditional Probability, Independence vs Mutually Exclusive, Bayes Theorem',
      'Expectation E[X], Variance Var(aX+b) = a²Var(X)',
      'Binomial, Poisson (Mean=Var=λ), Uniform, Exponential (Memoryless), Normal (68-95-99.7)',
      'Covariance, Correlation [-1, 1], CLT, z-test, t-test, p-value & Type I/II Errors'
    ],
    officialSyllabusSummary:
      'Counting (permutation, combinations), probability axioms, sample space, events, independent events, mutually exclusive events, marginal, conditional and joint probability, Bayes Theorem, conditional expectation and variance, mean, median, mode and standard deviation, correlation and covariance, random variables, discrete random variables and PMF (uniform, Bernoulli, binomial), continuous random variables and PDF (uniform, exponential, Poisson, normal, standard normal, t-distribution, chi-squared), cumulative distribution function, conditional PDF, Central limit theorem, confidence interval, z-test, t-test, chi-squared test.',
    subtopics: [
      { name: 'Counting, Conditional Probability & Bayes Theorem', priority: 'MUST ★★★', repeatedNote: '5–6 Marks every year', topicId: 'prob-bayes' },
      { name: 'Random Variables, Expectation, Variance & 6 Distributions', priority: 'MUST ★★★', repeatedNote: '7–9 Marks every year', topicId: 'prob-rv' },
      { name: 'Descriptive Stats, Correlation, CLT & Hypothesis Tests (z/t/χ²)', priority: 'HIGH ★★', repeatedNote: '4–6 Marks in DA', topicId: 'stats-tests' }
    ],
    subjectLinks: [
      { label: 'GateOverflow Probability PYQs', url: 'https://gateoverflow.in/tag/probability' }
    ]
  },
  {
    id: 'subj-la-calc',
    orderRank: 6,
    subject: '6. Linear Algebra, Calculus & Optimization',
    paper: 'BOTH',
    marks: '11–14 Marks (DA) | 6–8 Marks (CS)',
    ease: 'MEDIUM',
    whyImportant: 'Don’t skip! Trace = Sum of Eigenvalues, Determinant = Product of Eigenvalues, Rank-Nullity, and Maxima/Minima are guaranteed 1–2 line numericals.',
    repeatedTopics: [
      'Rank, Nullity (Rank + Nullity = Cols), Consistency of Ax = b',
      'Eigenvalues & Eigenvectors (Trace/Det shortcut, p(A) eigenvalues)',
      'Symmetric, Orthogonal, Idempotent Matrices, SVD & Projections',
      'Limits (L’Hopital, (1+a/x)^bx = e^ab), Continuity, Maxima/Minima, Gradient Descent'
    ],
    officialSyllabusSummary:
      'Linear Algebra: Vector space, subspaces, linear dependence and independence of vectors, matrices, projection matrix, orthogonal matrix, idempotent matrix, partition matrix and their properties, quadratic forms, systems of linear equations and solutions; Gaussian elimination, eigenvalues and eigenvectors, determinant, rank, nullity, projections, LU decomposition, singular value decomposition. Calculus & Optimization: Functions of a single variable, limit, continuity and differentiability, Taylor series, maxima and minima, optimization involving a single variable.',
    subtopics: [
      { name: 'Vector Spaces, Rank, Nullity & Systems of Equations (Ax = b)', priority: 'MUST ★★★', repeatedNote: '4–5 Marks every year', topicId: 'la-matrices' },
      { name: 'Eigenvalues, Eigenvectors, Cayley-Hamilton & SVD', priority: 'MUST ★★★', repeatedNote: '3–4 Marks every year', topicId: 'la-eigen' },
      { name: 'Limits, Continuity, Taylor Series, Maxima/Minima & Gradients', priority: 'HIGH ★★', repeatedNote: '3–5 Marks every year', topicId: 'calc-limits' }
    ],
    subjectLinks: [
      { label: 'GateOverflow Linear Algebra PYQs', url: 'https://gateoverflow.in/tag/linear-algebra' },
      { label: 'GateOverflow Calculus PYQs', url: 'https://gateoverflow.in/tag/calculus' }
    ]
  },
  {
    id: 'subj-cs-digital',
    orderRank: 7,
    subject: '7. Digital Logic (GATE CS)',
    paper: 'CS',
    marks: '5–7 Marks (CS)',
    ease: 'EASY-GAIN',
    whyImportant: 'Easiest technical subject in GATE CS! 2s complement, K-Maps, MUX, and MOD-N counters take just 2 days to master.',
    repeatedTopics: [
      '2s Complement Range & Overflow, IEEE 754 Floating Point',
      'Boolean Minimization & K-Map (Prime Implicants / Essential PI)',
      'MUX, Decoders, Adders, Flip-Flops & MOD-N Counters'
    ],
    officialSyllabusSummary:
      'Boolean algebra, Combinational and sequential circuits, Minimization, Number representations and computer arithmetic (fixed and floating point).',
    subtopics: [
      { name: 'Digital Logic: Number Systems, K-Maps, MUX, Flip-Flops & Counters', priority: 'MUST ★★★', repeatedNote: '5–7 Marks in CS', topicId: 'cs-digital' }
    ],
    subjectLinks: [
      { label: 'GateOverflow Digital Logic PYQs', url: 'https://gateoverflow.in/tag/digital-logic' }
    ]
  },
  {
    id: 'subj-cs-os',
    orderRank: 8,
    subject: '8. Operating Systems (GATE CS)',
    paper: 'CS',
    marks: '8–10 Marks (CS)',
    ease: 'MEDIUM',
    whyImportant: 'High-scoring CS core: CPU scheduling, Deadlock (Banker/resources formula), Paging/TLB EMAT, and Page Replacement numericals.',
    repeatedTopics: [
      'Process States, fork() 2^n-1 children, Threads',
      'CPU Scheduling (SJF/SRTF/Round Robin) & Semaphores',
      'Deadlock Necessary Conditions & Min Resources: R >= Σ(Max_i - 1) + 1',
      'Virtual Memory: Paging, Multi-level Page Table, TLB EMAT, Thrashing'
    ],
    officialSyllabusSummary:
      'System calls, processes, threads, inter-process communication, concurrency and synchronization, Deadlock, CPU and I/O scheduling, Memory management and virtual memory, File systems.',
    subtopics: [
      { name: 'OS: Scheduling, Semaphores, Deadlock & Virtual Memory/TLB', priority: 'MUST ★★★', repeatedNote: '8–10 Marks in CS', topicId: 'cs-os' }
    ],
    subjectLinks: [
      { label: 'GateOverflow OS PYQs', url: 'https://gateoverflow.in/tag/operating-system' }
    ]
  },
  {
    id: 'subj-cs-cn',
    orderRank: 9,
    subject: '9. Computer Networks (GATE CS)',
    paper: 'CS',
    marks: '8–10 Marks (CS)',
    ease: 'MEDIUM',
    whyImportant: 'Pure numericals! Subnetting/CIDR, Stop-and-Wait/Sliding Window Efficiency, and TCP Congestion Control repeat every year.',
    repeatedTopics: [
      'IPv4 CIDR Subnetting & Longest Prefix Match',
      'Stop-and-Wait Efficiency η = 1/(1+2a), Go-Back-N & Selective Repeat Window',
      'TCP Slow Start, Congestion Avoidance, HTTP Persistent vs Non-Persistent, ARP/DNS'
    ],
    officialSyllabusSummary:
      'Concept of layering (OSI and TCP/IP), Framing, error detection, MAC, Ethernet bridging, Routing protocols (shortest path, flooding, distance vector, link state), Fragmentation & IP addressing, IPv4, CIDR, ARP, DHCP, ICMP, NAT, Transport layer (UDP, TCP, sockets, congestion control), Application layer (DNS, SMTP, HTTP, FTP, Email).',
    subtopics: [
      { name: 'CN: IPv4/CIDR Subnetting, Sliding Window & TCP Congestion', priority: 'MUST ★★★', repeatedNote: '8–10 Marks in CS', topicId: 'cs-cn' }
    ],
    subjectLinks: [
      { label: 'GateOverflow Networks PYQs', url: 'https://gateoverflow.in/tag/computer-network' }
    ]
  },
  {
    id: 'subj-cs-coa',
    orderRank: 10,
    subject: '10. Computer Organization & Architecture (GATE CS)',
    paper: 'CS',
    marks: '8–10 Marks (CS)',
    ease: 'TRICKY',
    whyImportant: 'Cache Mapping (Tag/Index/Offset bits), AMAT, and Instruction Pipelining (Speedup & Hazards) are predictable numericals.',
    repeatedTopics: [
      'Cache Address Split (Tag + Set/Index + Block Offset) & AMAT',
      '5-Stage Pipelining: CPI, Speedup, Data/Control Hazard Stalls',
      'Addressing Modes & RISC vs CISC'
    ],
    officialSyllabusSummary:
      'Machine instructions and addressing modes, ALU, data-path and control unit, Instruction pipelining, pipeline hazards, Memory hierarchy: cache, main memory and secondary storage; I/O interface (interrupt and DMA mode).',
    subtopics: [
      { name: 'COA: Cache Mapping, AMAT & Instruction Pipelining', priority: 'HIGH ★★', repeatedNote: '8–10 Marks in CS', topicId: 'cs-coa' }
    ],
    subjectLinks: [
      { label: 'GateOverflow COA PYQs', url: 'https://gateoverflow.in/tag/co-and-architecture' }
    ]
  },
  {
    id: 'subj-cs-toc-cd',
    orderRank: 11,
    subject: '11. Theory of Computation & Compiler Design (GATE CS)',
    paper: 'CS',
    marks: '11–14 Marks (CS)',
    ease: 'TRICKY',
    whyImportant: 'Closure properties (Regular/CFL/REC/RE), Rice’s Theorem, FIRST/FOLLOW, LL(1) vs LR(0)/SLR(1), and 3-Address Code.',
    repeatedTopics: [
      'DFA/NFA Minimization, Pumping Lemma & Closure Properties Table',
      'Decidability vs Undecidability (Halting Problem, Rice’s Theorem)',
      'Lexical Tokens, Left Recursion Removal, FIRST/FOLLOW, LL(1)/SLR(1) Conflicts'
    ],
    officialSyllabusSummary:
      'TOC: Regular expressions and finite automata, Context-free grammars and push-down automata, Regular and context-free languages, pumping lemma, Turing machines and undecidability. Compiler Design: Lexical analysis, parsing, syntax-directed translation, Runtime environments, Intermediate code generation, Local optimisation, Data flow analyses.',
    subtopics: [
      { name: 'TOC & Compilers: DFA, Closure, Undecidability & FIRST/FOLLOW', priority: 'HIGH ★★', repeatedNote: '11–14 Marks in CS', topicId: 'cs-toc-cd' }
    ],
    subjectLinks: [
      { label: 'GateOverflow TOC PYQs', url: 'https://gateoverflow.in/tag/theory-of-computation' },
      { label: 'GateOverflow Compiler PYQs', url: 'https://gateoverflow.in/tag/compiler-design' }
    ]
  },
  {
    id: 'subj-cs-discrete',
    orderRank: 12,
    subject: '12. Discrete Mathematics (GATE CS)',
    paper: 'CS',
    marks: '7–9 Marks (CS)',
    ease: 'MEDIUM',
    whyImportant: 'Essential for CS: Propositional/FOL logic, Equivalence/Partial Order Relations, Hasse Diagrams, Graph Theory (Euler/Planar/Coloring), and Combinatorics.',
    repeatedTopics: [
      'Relations: Reflexive, Symmetric, Transitive, Equivalence & Partial Orders (Posets)',
      'Graph Theory: Handshaking Lemma (Σdeg = 2E), Planar Graphs (V - E + F = 2), Chromatic Number',
      'Combinatorics: Pigeonhole Principle, Generating Functions, Inclusion-Exclusion',
      'Group Theory: Lagrange’s Theorem, Cyclic Groups, Abelian Groups'
    ],
    officialSyllabusSummary:
      'Propositional and first order logic. Sets, relations, functions, partial orders and lattices. Monoids, Groups. Graphs: connectivity, matching, coloring. Combinatorics: counting, recurrence relations, generating functions.',
    subtopics: [
      { name: 'Discrete Math: Relations, Posets, Graph Theory & Combinatorics', priority: 'HIGH ★★', repeatedNote: '7–9 Marks in CS', topicId: 'cs-discrete' }
    ],
    subjectLinks: [
      { label: 'GateOverflow Discrete Math PYQs', url: 'https://gateoverflow.in/tag/discrete-mathematics' }
    ]
  }
];
