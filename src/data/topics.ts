import { TopicLesson } from '../types';
import { EXTRA_TOPICS } from './topicsPart2';
import { TOPIC_EXPANSIONS } from './topicExpansions';
import { APTITUDE_COMPLETE_EXPANSIONS } from './aptitudeComplete';

const BASE_TOPICS: TopicLesson[] = [
  {
    id: 'db-sql',
    title: 'ER Model, Relational Algebra & SQL',
    chapter: 'Ch 17 • Vol 3',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'EASY',
    marks: '18 Marks (DA DB+WH)',
    intuition: 'Think of a database as a strict Excel workbook. Relational Algebra uses math operators (σ for rows, Π for columns), while SQL writes it in English.',
    tenglishTip: 'Chudu Mukesh! Databases GATE lo easiest & highest-scoring subject (18 marks!). SQL order: FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY. NULL tho NOT IN subquery lo oka NULL unna result 0 rows vastundi!',
    concepts: [
      {
        heading: '1. SQL Execution Order & NULL Trap',
        detail: 'FROM → WHERE (row filter) → GROUP BY → HAVING (group filter) → SELECT → DISTINCT → ORDER BY. COUNT(*) counts NULLs; COUNT(col), SUM, AVG, MIN, MAX ignore NULLs.',
        quickCheck: {
          q: 'Which SQL clause filters groups after aggregation?',
          opts: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
          ans: 'B',
          exp: 'WHERE filters rows before GROUP BY; HAVING filters groups after GROUP BY.'
        }
      },
      {
        heading: '2. ER Model to Relational Tables',
        detail: 'Strong entity = 1 table. 1:N = foreign key on N-side. M:N = separate 3rd table with both keys. Multivalued attribute = separate table (owner key, value).',
        quickCheck: {
          q: 'Two entities E1, E2 have an M:N relationship and E1 has 1 multivalued attribute. Minimum tables?',
          opts: ['2', '3', '4', '5'],
          ans: 'C',
          exp: 'E1 + E2 + multivalued attribute table + M:N table = 4 tables (DA 2026 Q.61).'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="25" width="140" height="52" rx="8" fill="#1e293b" stroke="#3b82f6" stroke-width="2"/>
      <text x="90" y="48" fill="#e2e8f0" font-size="13" text-anchor="middle" font-weight="bold">Student (N)</text>
      <text x="90" y="66" fill="#94a3b8" font-size="11" text-anchor="middle">Roll (PK), DeptId (FK)</text>
      <polygon points="320,17 395,51 320,85 245,51" fill="#332914" stroke="#ffa116" stroke-width="2"/>
      <text x="320" y="55" fill="#ffa116" font-size="12" text-anchor="middle" font-weight="bold">belongs to</text>
      <rect x="480" y="25" width="140" height="52" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
      <text x="550" y="48" fill="#e2e8f0" font-size="13" text-anchor="middle" font-weight="bold">Department (1)</text>
      <text x="550" y="66" fill="#94a3b8" font-size="11" text-anchor="middle">DeptId (PK)</text>
      <line x1="160" y1="51" x2="245" y2="51" stroke="#94a3b8" stroke-width="2"/>
      <line x1="395" y1="51" x2="480" y2="51" stroke="#94a3b8" stroke-width="2"/>
      <rect x="40" y="108" width="560" height="48" rx="8" fill="#0f172a" stroke="#334155"/>
      <text x="320" y="136" fill="#38bdf8" font-size="12" text-anchor="middle" font-weight="bold">FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY</text>
    </svg>`,
    tricks: [
      'Join Size Shortcut: If common column is PK of S and non-null FK in R, |R ⋈ S| = |R|.',
      'Option Elimination: Reject SQL queries using a column in SELECT/HAVING not in GROUP BY.'
    ],
    mistakes: [
      'Using aggregate functions like COUNT(*) inside WHERE (use HAVING!).',
      'Writing col = NULL instead of col IS NULL.'
    ],
    problems: [
      {
        id: 'db-p1',
        title: 'NULLs in Aggregates',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 2,
        q: 'Table T has column v with values {1, 2, 2, NULL}. What does SELECT SUM(v) + COUNT(v) + COUNT(*) FROM T return?',
        ans: '12',
        hints: [
          'Hint 1: Remember that COUNT(*) behaves differently from COUNT(v).',
          'Hint 2: SUM(v) and COUNT(v) ignore NULLs, while COUNT(*) counts every row.'
        ],
        approach: [
          '1. Target: Sum of three aggregates.',
          '2. SUM(v) = 1 + 2 + 2 = 5 (NULL ignored).',
          '3. COUNT(v) = 3 (NULL ignored).',
          '4. COUNT(*) = 4 (all rows counted).',
          '5. Total = 5 + 3 + 4 = 12.'
        ],
        solution: 'SUM(v)=5, COUNT(v)=3, COUNT(*)=4. Total = 12.',
        tenglishTip: 'COUNT(*) anni rows count chestundi (NULL unna sare), kani COUNT(col) NULL ni skip chestundi!'
      },
      {
        id: 'db-p2',
        title: 'NOT IN Subquery with NULL Trap',
        difficulty: 'GATE-Level',
        type: 'NAT',
        marks: 2,
        q: 'R(a) has {1, 2, NULL}; S(a) has {2, NULL}. How many rows are returned by SELECT * FROM R WHERE a NOT IN (SELECT a FROM S)?',
        ans: '0',
        hints: [
          'Hint 1: Expand "a NOT IN (2, NULL)" into AND conditions.',
          'Hint 2: "a != 2 AND a != NULL". What is the truth value of "1 != NULL" in SQL?'
        ],
        approach: [
          '1. Target: Number of rows passing WHERE.',
          '2. In SQL 3-valued logic, any comparison with NULL is UNKNOWN.',
          '3. For a=1: (1 != 2) AND (1 != NULL) = TRUE AND UNKNOWN = UNKNOWN.',
          '4. WHERE keeps ONLY TRUE rows, so 0 rows are returned!'
        ],
        solution: '0 rows. One NULL in a NOT IN subquery always makes the result empty!'
      },
      {
        id: 'db-p3',
        title: 'Department Average Correlated Subquery',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Emp(id, dept, sal) has (1,A,50), (2,A,70), (3,B,60), (4,B,60), (5,C,90). How many employees earn strictly more than their department average?',
        ans: '1',
        hints: [
          'Hint 1: Compute the average salary for each department A, B, C.',
          'Hint 2: Compare each employee salary strictly (>) against their own department average.'
        ],
        approach: [
          '1. Dept A avg = (50+70)/2 = 60. Emp 2 (70 > 60) qualifies!',
          '2. Dept B avg = 60. Neither Emp 3 nor 4 is > 60.',
          '3. Dept C avg = 90. Emp 5 is not > 90.',
          '4. Total = 1.'
        ],
        solution: 'Only Employee 2 earns strictly more than their department average (70 > 60).'
      },
      {
        id: 'db-p4-pyq',
        title: '[GATE DA 2024 Q.31] Kabaddi Raider & Team SQL',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Raider(ID, Name, Raids, RaidPoints) has (1,Arjun,200,250), (2,Ankush,190,219), (3,Sunil,150,200), (4,Reza,150,190), (5,Pratham,175,220), (6,Gopal,193,215). Team(City, ID, BidPoints) has (Jaipur,2,200), (Patna,3,195), (Hyderabad,5,175), (Jaipur,1,250), (Patna,4,200), (Jaipur,6,200). How many rows does SELECT * FROM Raider, Team WHERE Raider.ID=Team.ID AND City="Jaipur" AND RaidPoints > 200; return?',
        ans: '3',
        hints: [
          'Hint 1: First filter Team rows with City="Jaipur" (IDs 2, 1, 6).',
          'Hint 2: Check RaidPoints > 200 for IDs 1 (250), 2 (219), and 6 (215).'
        ],
        approach: [
          '1. Jaipur rows in Team: ID 2, ID 1, ID 6.',
          '2. Raider RaidPoints: ID 1 = 250 (>200), ID 2 = 219 (>200), ID 6 = 215 (>200).',
          '3. All 3 match! Result = 3 rows.'
        ],
        solution: '3 rows (Official GATE DA 2024 Q.31).'
      }
    ]
  },

  {
    id: 'db-norm',
    title: 'Normalization, FDs & B+ Trees',
    chapter: 'Ch 18-19 • Vol 3',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'EASY',
    marks: '6–8 Marks',
    intuition: 'Normalization eliminates update anomalies. B+ trees keep all record pointers in linked leaves so range scans are super fast.',
    tenglishTip: 'Candidate keys kanipettadaniki Left-Only attributes pick chey! BCNF = left superkey. 3NF = left superkey OR right prime.',
    concepts: [
      {
        heading: '1. Normal Forms (2NF, 3NF, BCNF)',
        detail: '2NF: No partial dependency. 3NF: X→A has X superkey OR A prime. BCNF: X is superkey.',
        quickCheck: {
          q: 'R(A,B,C) with A→B and B→C. Highest normal form?',
          opts: ['1NF', '2NF', '3NF', 'BCNF'],
          ans: 'B',
          exp: 'Key is A. B→C is transitive (non-key → non-prime), so 2NF.'
        }
      },
      {
        heading: '2. B+ Tree Node Capacity',
        detail: 'Internal node: n×P + (n-1)×K ≤ block_size. Leaf: m×(K+Pr) + Pn ≤ block_size.',
        quickCheck: {
          q: 'Block 512 bytes, P=8, K=12. Max child pointers n in internal node?',
          opts: ['25', '26', '27', '24'],
          ans: 'B',
          exp: '8n + 12(n-1) ≤ 512 → 20n ≤ 524 → n = 26.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="230" y="15" width="180" height="38" rx="8" fill="#1e293b" stroke="#ffa116" stroke-width="2"/>
      <text x="320" y="39" fill="#ffa116" font-size="13" text-anchor="middle" font-weight="bold">Root: [ 20 | 40 ]</text>
      <rect x="40" y="95" width="150" height="38" rx="8" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="115" y="119" fill="#e2e8f0" font-size="12" text-anchor="middle">Leaf: 5, 10 →</text>
      <rect x="245" y="95" width="150" height="38" rx="8" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="320" y="119" fill="#e2e8f0" font-size="12" text-anchor="middle">Leaf: 20, 30 →</text>
      <rect x="450" y="95" width="150" height="38" rx="8" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="525" y="119" fill="#e2e8f0" font-size="12" text-anchor="middle">Leaf: 40, 50</text>
      <line x1="270" y1="53" x2="115" y2="95" stroke="#94a3b8" stroke-width="2"/>
      <line x1="320" y1="53" x2="320" y2="95" stroke="#94a3b8" stroke-width="2"/>
      <line x1="370" y1="53" x2="525" y2="95" stroke="#94a3b8" stroke-width="2"/>
    </svg>`,
    tricks: ['Two-attribute relations R(A,B) are ALWAYS in BCNF!', 'Superkeys of key size k in n attrs = 2^(n-k).'],
    mistakes: ['Stopping after 1 candidate key; using n keys instead of n-1 in B+ internal node.'],
    problems: [
      {
        id: 'dbn-p1',
        title: 'Counting Superkeys (Inclusion-Exclusion)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'R(A,B,C,D,E) has candidate keys A and BC. Total number of superkeys?',
        ans: '20',
        hints: [
          'Hint 1: Supersets of A = 2^(5-1) = 16. Supersets of BC = 2^(5-2) = 8.',
          'Hint 2: Subtract the overlap (supersets of ABC) so you do not double-count!'
        ],
        approach: [
          '1. Supersets of A: 2^4 = 16.',
          '2. Supersets of BC: 2^3 = 8.',
          '3. Supersets of A∪BC = ABC: 2^2 = 4.',
          '4. Inclusion-Exclusion: 16 + 8 - 4 = 20.'
        ],
        solution: '20 superkeys.'
      },
      {
        id: 'dbn-p2',
        title: 'B+ Tree Order with Distractor',
        difficulty: 'GATE-Level',
        type: 'NAT',
        marks: 1,
        q: 'Block 4096 bytes, block ptr P=10, key K=11, record ptr Pr=12. Max child pointers in an internal node?',
        ans: '195',
        hints: [
          'Hint 1: Does an internal node of a B+ tree store record pointers (Pr)?',
          'Hint 2: No! Only leaves store Pr. Use 10n + 11(n-1) ≤ 4096.'
        ],
        approach: [
          '1. Formula for B+ internal node: nP + (n-1)K ≤ Block.',
          '2. 10n + 11(n-1) ≤ 4096 → 21n ≤ 4107.',
          '3. n = floor(4107 / 21) = 195.'
        ],
        solution: '195. (Pr=12 is a classic GATE distractor!)'
      },
      {
        id: 'dbn-p3',
        title: 'Highest Normal Form Check (BCNF vs 3NF)',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'Relation R(A,B,C,D) has FDs: AB → C, C → D, D → A. Which is the highest normal form satisfied by R?',
        opts: ['1NF only', '2NF only', '3NF (not BCNF)', 'BCNF'],
        ans: 'C',
        hints: [
          'Hint 1: Find all candidate keys first (B must be in every key since B is not on any RHS).',
          'Hint 2: Candidate keys are AB, BC, BD. Check if C → D or D → A has a superkey on LHS.'
        ],
        approach: [
          '1. Candidate keys: AB, BC, BD (prime attributes: A, B, C, D — all attributes are prime!).',
          '2. Since every attribute is prime, R is automatically in 3NF (and 2NF).',
          '3. In C → D, C is NOT a superkey, so R violates BCNF.'
        ],
        solution: '3NF (not BCNF).'
      }
    ]
  },

  {
    id: 'db-warehouse',
    title: 'Data Warehousing & Preprocessing',
    chapter: 'Ch 20 • Vol 3',
    paper: 'DA',
    priority: 'SHOULD ★★',
    difficulty: 'EASY',
    marks: '3–4 Marks',
    intuition: 'OLAP cubes summarize historical data across dimensions (Time, Location, Product). Roll-up zooms out, Drill-down zooms in.',
    tenglishTip: 'Cuboids formula Π(Li + 1) lo "+1" (for "all") marchipovaddu! Average = Algebraic, Median = Holistic.',
    concepts: [
      {
        heading: 'OLAP Operations & Cuboids',
        detail: 'Cuboids = Π(Li + 1). Min-max = (v-min)/(max-min). Z-score = (v-mean)/sd.',
        quickCheck: {
          q: 'Moving from country-level to state-level view is:',
          opts: ['Roll-up', 'Drill-down', 'Slice', 'Pivot'],
          ans: 'B',
          exp: 'State is finer detail than country → Drill-down.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="235" y="35" width="170" height="55" rx="8" fill="#332914" stroke="#ffa116" stroke-width="2"/>
      <text x="320" y="60" fill="#ffa116" font-size="13" text-anchor="middle" font-weight="bold">SALES FACT</text>
      <text x="320" y="78" fill="#e2e8f0" font-size="11" text-anchor="middle">Star Schema</text>
      <rect x="30" y="15" width="120" height="32" rx="6" fill="#1e293b" stroke="#3b82f6"/><text x="90" y="36" fill="#fff" font-size="12" text-anchor="middle">Time</text>
      <rect x="30" y="80" width="120" height="32" rx="6" fill="#1e293b" stroke="#3b82f6"/><text x="90" y="101" fill="#fff" font-size="12" text-anchor="middle">Location</text>
      <rect x="490" y="15" width="120" height="32" rx="6" fill="#1e293b" stroke="#3b82f6"/><text x="550" y="36" fill="#fff" font-size="12" text-anchor="middle">Product</text>
      <rect x="490" y="80" width="120" height="32" rx="6" fill="#1e293b" stroke="#3b82f6"/><text x="550" y="101" fill="#fff" font-size="12" text-anchor="middle">Customer</text>
      <line x1="150" y1="31" x2="235" y2="55" stroke="#94a3b8"/>
      <line x1="150" y1="96" x2="235" y2="70" stroke="#94a3b8"/>
      <line x1="490" y1="31" x2="405" y2="55" stroke="#94a3b8"/>
      <line x1="490" y1="96" x2="405" y2="70" stroke="#94a3b8"/>
    </svg>`,
    tricks: ['No hierarchies (Li=1) → cuboids = 2^n.'],
    mistakes: ['Forgetting +1 for "all"; calling average distributive.'],
    problems: [
      {
        id: 'wh-p1',
        title: 'Counting Cuboids with Hierarchies',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 2,
        q: 'Dimensions: time has 3 levels, item 2, place 4 (excluding "all"). Number of cuboids?',
        ans: '60',
        hints: ['Hint 1: Add 1 to each dimension for the "all" level.', 'Hint 2: Multiply (3+1) × (2+1) × (4+1).'],
        approach: ['1. Levels + 1: 4, 3, 5.', '2. Product: 4 × 3 × 5 = 60.'],
        solution: '60 cuboids.'
      },
      {
        id: 'wh-p2-pyq',
        title: '[GATE DA 2026 Q.43] Concept Hierarchy Cuboids',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 2,
        q: 'Three dimensions each have a 3-level concept hierarchy (Day→Month→Year, City→State→Country, Item→Item Type→Item Category). Total number of possible data cuboids?',
        opts: ['4^3', '2^3', '2!', '4!'],
        ans: 'A',
        hints: ['Hint 1: Each 3-level hierarchy has 3 + 1 ("all") = 4 choices.'],
        approach: ['1. Cuboids = (L1 + 1)(L2 + 1)(L3 + 1) = 4 × 4 × 4 = 4³.'],
        solution: '4³ (Option A — Official GATE DA 2026 Q.43).'
      }
    ]
  },

  {
    id: 'py-core',
    title: 'Python Tracing, Mutability & Closures',
    chapter: 'Ch 11 • Vol 3',
    paper: 'DA',
    priority: 'MUST ★★★',
    difficulty: 'EASY',
    marks: '5–7 Marks',
    intuition: 'Variables are sticky notes on object boxes. `b = a` shares the same box! `a[:]` creates a shallow copy.',
    tenglishTip: 'Python 3 traps: 1) `def f(a=[])` default list okasari create avtundi! 2) `[[0]*2]*2` lo inner lists shared! 3) `-7 // 2 = -4` (floors down).',
    concepts: [
      {
        heading: 'References, Slicing & Default Args',
        detail: 'Default mutable args persist across calls. list.sort() returns None. Slicing never raises IndexError.',
        quickCheck: {
          q: 'Output of: a = list(range(10)); print(sum(a[1:8:3]))',
          opts: ['10', '12', '15', '9'],
          ans: 'B',
          exp: 'Indices 1, 4, 7 → 1 + 4 + 7 = 12.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="70" height="32" rx="6" fill="#1e293b" stroke="#3b82f6"/><text x="75" y="46" fill="#fff" font-size="13" text-anchor="middle">a</text>
      <rect x="40" y="75" width="70" height="32" rx="6" fill="#1e293b" stroke="#3b82f6"/><text x="75" y="96" fill="#fff" font-size="13" text-anchor="middle">b = a</text>
      <rect x="200" y="38" width="150" height="55" rx="8" fill="#0f172a" stroke="#ffa116" stroke-width="2"/>
      <text x="275" y="64" fill="#ffa116" font-size="13" text-anchor="middle" font-weight="bold">List [1, 2, 3]</text>
      <text x="275" y="82" fill="#94a3b8" font-size="11" text-anchor="middle">Shared Object</text>
      <line x1="110" y1="41" x2="200" y2="58" stroke="#38bdf8" stroke-width="2"/>
      <line x1="110" y1="91" x2="200" y2="75" stroke="#38bdf8" stroke-width="2"/>
    </svg>`,
    tricks: ['Draw variable boxes and pointer arrows for every line!'],
    mistakes: ['Thinking a.sort() returns the sorted list (it returns None).'],
    problems: [
      {
        id: 'py-p1',
        title: 'Nested List Multiplication Trap',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'a = [[0]] * 3\na[0].append(1)\na[1] = [2]\nprint(sum(map(len, a)))',
        ans: '5',
        hints: ['Hint 1: [[0]] * 3 creates 3 references to the SAME inner list [0].', 'Hint 2: a[0].append(1) mutates that shared list, while a[1] = [2] rebinds index 1.'],
        approach: ['1. Initially a = [L, L, L] where L = [0].', '2. a[0].append(1) → L = [0, 1].', '3. a[1] = [2] → a = [L, [2], L].', '4. Lengths: 2 + 1 + 2 = 5.'],
        solution: '5.'
      },
      {
        id: 'py-p2',
        title: 'Mutable Default Memoization',
        difficulty: 'GATE-Level',
        type: 'NAT',
        marks: 2,
        q: 'def f(n, memo={}):\n  global c; c += 1\n  if n < 2: return n\n  if n not in memo: memo[n] = f(n-1) + f(n-2)\n  return memo[n]\nc = 0; f(6); print(c)',
        ans: '11',
        hints: ['Hint 1: Count every call where c += 1 executes.', 'Hint 2: n=6..2 each expand once when not in memo, and each hits its two children.'],
        approach: ['1. Unique n >= 2 computed: 6, 5, 4, 3, 2 (5 nodes).', '2. Each makes 2 recursive calls (5 × 2 = 10) + 1 initial call f(6) = 11.'],
        solution: '11 calls.'
      },
      {
        id: 'py-p3',
        title: 'Late-Binding Closure in Loop',
        difficulty: 'GATE-Level',
        type: 'NAT',
        marks: 2,
        q: 'funcs = [lambda x: x + i for i in range(4)]\nprint(funcs[0](10) + funcs[2](10))',
        ans: '26',
        hints: [
          'Hint 1: Python closures bind loop variables by reference (late binding), not by value at creation.',
          'Hint 2: After the loop finishes, what is the final value of i?'
        ],
        approach: [
          '1. Loop ends with i = 3.',
          '2. Every lambda looks up i at call time, so i = 3 for all of them.',
          '3. funcs[0](10) = 10 + 3 = 13; funcs[2](10) = 10 + 3 = 13.',
          '4. Sum = 13 + 13 = 26.'
        ],
        solution: '26 (Classic Python closure trap!).'
      },
      {
        id: 'py-p4-pyq',
        title: '[GATE DA 2026 Q.39] Recursive Stack Activations',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'def mystery(n):\n  if n <= 0: return 1\n  else: return mystery(n-1) + mystery(n-2)\nTotal number of function calls (stack activations), including the initial call, to compute mystery(4)?',
        opts: ['5', '9', '15', '17'],
        ans: 'C',
        hints: [
          'Hint 1: Draw the recursion tree for mystery(4): mystery(3) + mystery(2).',
          'Hint 2: Remember base case is n <= 0 (so mystery(0) and mystery(-1) both return 1 without recursing).'
        ],
        approach: [
          '1. C(n) = 1 + C(n-1) + C(n-2) with C(0)=1, C(-1)=1.',
          '2. C(1) = 1 + C(0) + C(-1) = 3.',
          '3. C(2) = 1 + C(1) + C(0) = 5.',
          '4. C(3) = 1 + C(2) + C(1) = 9.',
          '5. C(4) = 1 + C(3) + C(2) = 15.'
        ],
        solution: '15 calls (Option C — Official GATE DA 2026 Q.39).'
      }
    ]
  },

  {
    id: 'prob-bayes',
    title: 'Counting, Probability & Bayes Theorem',
    chapter: 'Ch 1 • Vol 1',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'EASY-MED',
    marks: '8–10 Marks',
    intuition: 'Probability = (wanted) / (total). Bayes flips cause → effect into effect → cause. Imagine 1000 items and count!',
    tenglishTip: 'Natural frequency trick (1000 items) vaadu! "At least one" kanipiste 1 - P(none) veyyi!',
    concepts: [
      {
        heading: 'Stars & Bars and Bayes Ratio',
        detail: 'xi ≥ 0: C(n+k-1, k-1). Bayes: P(Cause_k|Effect) = Path_k / Sum(All Paths).',
        quickCheck: {
          q: 'Non-negative integer solutions of a + b + c + d = 7?',
          opts: ['35', '84', '120', '210'],
          ans: 'C',
          exp: 'C(7+4-1, 4-1) = C(10,3) = 120.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="60" width="75" height="34" rx="8" fill="#1e293b" stroke="#94a3b8"/><text x="57" y="81" fill="#fff" font-size="12" text-anchor="middle">1000</text>
      <rect x="170" y="20" width="115" height="34" rx="8" fill="#332914" stroke="#ffa116"/><text x="227" y="41" fill="#ffa116" font-size="12" text-anchor="middle">Disease (10)</text>
      <rect x="170" y="100" width="115" height="34" rx="8" fill="#1e293b" stroke="#3b82f6"/><text x="227" y="121" fill="#38bdf8" font-size="12" text-anchor="middle">Healthy (990)</text>
      <line x1="95" y1="70" x2="170" y2="37" stroke="#ffa116" stroke-width="2"/>
      <line x1="95" y1="84" x2="170" y2="117" stroke="#38bdf8" stroke-width="2"/>
      <rect x="370" y="20" width="120" height="30" rx="6" fill="#14532d" stroke="#22c55e"/><text x="430" y="39" fill="#fff" font-size="11" text-anchor="middle">Test + : 9</text>
      <rect x="370" y="100" width="120" height="30" rx="6" fill="#7f1d1d" stroke="#ef4444"/><text x="430" y="119" fill="#fff" font-size="11" text-anchor="middle">Test + : 89</text>
      <line x1="285" y1="37" x2="370" y2="35" stroke="#22c55e" stroke-width="2"/>
      <line x1="285" y1="117" x2="370" y2="115" stroke="#ef4444" stroke-width="2"/>
      <text x="565" y="80" fill="#22c55e" font-size="13" text-anchor="middle" font-weight="bold">9/(9+89) ≈ 0.092</text>
    </svg>`,
    tricks: ['"At least one" = 1 - P(none).'],
    mistakes: ['Mutually exclusive events with P>0 are NEVER independent.'],
    problems: [
      {
        id: 'pb-p1',
        title: 'Machines & Defect Bayes',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Three machines make 50%, 30%, 20% of items with defect rates 2%, 3%, 5%. A defective item is found. P(third machine | defective) to 3 decimals?',
        ans: '0.345',
        hints: ['Hint 1: Imagine 1000 items total: 500 from A, 300 from B, 200 from C.', 'Hint 2: Count defects from each: 10, 9, 10.'],
        approach: ['1. Defects: A=10, B=9, C=10 (total 29).', '2. Ratio from C = 10 / 29 ≈ 0.345.'],
        solution: '0.345.'
      },
      {
        id: 'pb-p2',
        title: 'At Least One Event Complement',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Three independent servers have failure probabilities 0.1, 0.2, and 0.25. What is the probability that at least one server fails?',
        ans: '0.46',
        hints: [
          'Hint 1: "At least one fails" is the complement of "none fail".',
          'Hint 2: P(none fail) = (1 - 0.1)(1 - 0.2)(1 - 0.25).'
        ],
        approach: [
          '1. P(none fail) = 0.9 × 0.8 × 0.75 = 0.54.',
          '2. P(at least one fails) = 1 - 0.54 = 0.46.'
        ],
        solution: '0.46.'
      },
      {
        id: 'pb-p3-pyq',
        title: '[GATE DA 2026 Q.57] Disease Test Bayes',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Disease D occurs in 30% of the population. If a person has D, test is positive 80% of the time; if not, test is positive 10% of the time. If a person tests positive, P(has D | positive) to 2 decimal places?',
        ans: '0.77',
        hints: [
          'Hint 1: Imagine 1000 people: 300 have D, 700 do not.',
          'Hint 2: True positives = 0.80×300 = 240; False positives = 0.10×700 = 70.'
        ],
        approach: [
          '1. Total positives = 240 + 70 = 310.',
          '2. P(D | +) = 240 / 310 = 24/31 ≈ 0.774 → 0.77.'
        ],
        solution: '0.77 (Official GATE DA 2026 Q.57).'
      }
    ]
  },

  {
    id: 'prob-rv',
    title: 'Random Variables & Distributions',
    chapter: 'Ch 2 • Vol 2',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'TRICKY',
    marks: '7–9 Marks',
    intuition: 'Linearity E[X+Y]=E[X]+E[Y] always holds. Exponential is memoryless. Normal follows 68-95-99.7.',
    tenglishTip: 'Waiting time = Exponential (Memoryless!). N(0,100) ante variance 100, SD = 10!',
    concepts: [
      {
        heading: 'Expectation, Variance & Memorylessness',
        detail: 'Var(aX+b) = a²Var(X). Memoryless: P(X>s+t|X>s)=P(X>t).',
        quickCheck: {
          q: 'Var(X) = 4. Find Var(3X + 5).',
          opts: ['12', '17', '36', '41'],
          ans: 'C',
          exp: '3² × 4 = 36.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 140" xmlns="http://www.w3.org/2000/svg">
      <path d="M 60 115 Q 170 115 230 65 T 320 15 T 410 65 Q 470 115 580 115" fill="rgba(59,130,246,0.22)" stroke="#38bdf8" stroke-width="2.5"/>
      <line x1="60" y1="115" x2="580" y2="115" stroke="#94a3b8"/>
      <text x="320" y="80" fill="#fff" font-size="12" text-anchor="middle" font-weight="bold">68% within ±1σ • 95% within ±2σ</text>
    </svg>`,
    tricks: ['Cov(X,Y)=0 does NOT imply independence.'],
    mistakes: ['Using σ² as σ in Normal distribution.'],
    problems: [
      {
        id: 'rv-p1',
        title: 'Exponential Memoryless (DA 2026)',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'X is Exponential with P(X > 5) = 0.35. Find P(X > 10 | X > 5).',
        ans: '0.35',
        hints: ['Hint 1: Exponential is memoryless: past waiting time does not matter.'],
        approach: ['1. P(X > 5+5 | X > 5) = P(X > 5) = 0.35.'],
        solution: '0.35.'
      },
      {
        id: 'rv-p2',
        title: 'Poisson Variance & Second Moment',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'If X ~ Poisson(λ) satisfies P(X = 1) = P(X = 2), find E[X²].',
        ans: '6',
        hints: [
          'Hint 1: Set e^(-λ)λ = e^(-λ)λ²/2 to find λ.',
          'Hint 2: For Poisson(λ), E[X] = λ and Var(X) = λ. Use E[X²] = Var(X) + (E[X])².'
        ],
        approach: [
          '1. λ = λ²/2 and λ > 0 gives λ = 2.',
          '2. E[X] = 2, Var(X) = 2.',
          '3. E[X²] = 2 + 2² = 6.'
        ],
        solution: '6.'
      }
    ]
  },

  {
    id: 'stats-tests',
    title: 'Statistics, CLT, Confidence Intervals & Tests',
    chapter: 'Ch 3 • Vol 5',
    paper: 'DA',
    priority: 'SHOULD ★★',
    difficulty: 'TRICKY',
    marks: '5–6 Marks',
    intuition: 'Standard Error = σ/√n. Pick z-test (σ known), t-test (σ unknown), or χ² (counts).',
    tenglishTip: 'Halving CI width needs 4× samples! Independence df = (r-1)(c-1).',
    concepts: [
      {
        heading: 'z, t and Chi-Squared Tests',
        detail: '95% CI: x̄ ± 1.96(σ/√n). χ² = Σ(O-E)²/E.',
        quickCheck: {
          q: 'Degrees of freedom for a 3 × 4 independence table?',
          opts: ['12', '7', '6', '5'],
          ans: 'C',
          exp: '(3-1)(4-1) = 6.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="20" width="180" height="70" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="120" y="58" fill="#fff" font-size="12" text-anchor="middle">σ known → z-test</text>
      <rect x="230" y="20" width="180" height="70" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="320" y="58" fill="#fff" font-size="12" text-anchor="middle">σ unknown → t-test</text>
      <rect x="430" y="20" width="180" height="70" rx="8" fill="#1e293b" stroke="#22c55e"/><text x="520" y="58" fill="#fff" font-size="12" text-anchor="middle">Counts → χ² test</text>
    </svg>`,
    tricks: ['Halving CI width = 4× samples.'],
    mistakes: ['Using σ² instead of σ/√n for SE.'],
    problems: [
      {
        id: 'st-p1',
        title: 'Chi-Squared 2×2 Table',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'A 2x2 table has rows (30,20) and (20,30). Find the chi-squared statistic.',
        ans: '4',
        hints: ['Hint 1: All row sums and column sums are 50; grand total is 100.', 'Hint 2: Expected count E = (50×50)/100 = 25 for every cell.'],
        approach: ['1. O = 30, 20, 20, 30; E = 25 each.', '2. χ² = 4 × (5²/25) = 4.'],
        solution: '4.00.'
      },
      {
        id: 'st-p2',
        title: 'Sample Size for Halving Confidence Interval',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'A 95% confidence interval for population mean has width 12 with n = 25 samples (σ known). How many samples are needed to reduce the width to 6?',
        ans: '100',
        hints: [
          'Hint 1: Margin of error is proportional to 1 / √n.'
        ],
        approach: [
          '1. To halve the width (12 → 6), √n must double.',
          '2. Thus n must be 4 × 25 = 100.'
        ],
        solution: '100.'
      }
    ]
  },

  {
    id: 'la-matrices',
    title: 'Matrices, Linear Systems, Rank & LU',
    chapter: 'Ch 4 • Vol 2',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'EASY',
    marks: '4–5 Marks',
    intuition: 'Rank = number of pivots. Rank + Nullity = number of columns.',
    tenglishTip: 'det(kA) = k^n det(A)! Outer product u v^T has rank 1!',
    concepts: [
      {
        heading: 'Rank-Nullity & Consistency',
        detail: 'rank(A) + nullity(A) = cols. Unique iff rank(A)=rank([A|b])=n.',
        quickCheck: {
          q: 'A 5×7 matrix has rank 4. Nullity?',
          opts: ['1', '2', '3', '4'],
          ans: 'C',
          exp: '7 - 4 = 3.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="20" width="175" height="70" rx="8" fill="#1e293b" stroke="#ef4444"/><text x="117" y="60" fill="#ef4444" font-size="12" text-anchor="middle">rank(A) &lt; rank([A|b]): None</text>
      <rect x="232" y="20" width="175" height="70" rx="8" fill="#1e293b" stroke="#22c55e"/><text x="320" y="60" fill="#22c55e" font-size="12" text-anchor="middle">Equal = n: Unique</text>
      <rect x="435" y="20" width="175" height="70" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="522" y="60" fill="#ffa116" font-size="12" text-anchor="middle">Equal &lt; n: Infinite</text>
    </svg>`,
    tricks: ['Proportional rows → det = 0 immediately.'],
    mistakes: ['Writing det(kA) = k det(A).'],
    problems: [
      {
        id: 'la-p1',
        title: 'Infinitely Many Solutions Parameter',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'For which k does x+y+z=3, x+2y+3z=6, x+3y+kz=9 have infinitely many solutions?',
        ans: '5',
        hints: ['Hint 1: Check if Row 3 is a linear combination of Row 1 and Row 2.'],
        approach: ['1. Notice 2(Row 2) - Row 1 gives x + 3y + 5z = 9.', '2. Matching coefficient of z gives k = 5.'],
        solution: 'k = 5.'
      },
      {
        id: 'la-p2',
        title: 'Rank of Outer Product Matrix',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Let u = [1, 2, 3]^T and v = [4, 5, 6, 7]^T. What is the rank of the 3×4 matrix A = u v^T?',
        ans: '1',
        hints: [
          'Hint 1: Every column of u v^T is a scalar multiple of u.'
        ],
        approach: [
          '1. Since u ≠ 0 and v ≠ 0, A is non-zero.',
          '2. All columns are multiples of u, so dim(Col(A)) = 1.'
        ],
        solution: '1.'
      }
    ]
  },

  {
    id: 'la-eigen',
    title: 'Eigenvalues, Projections & SVD',
    chapter: 'Ch 5 • Vol 2',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'TRICKY',
    marks: '4–5 Marks',
    intuition: 'Sum of eigenvalues = trace, product = det. Singular values σ = √eig(A^T A).',
    tenglishTip: '2×2 eigenvalues ki Sum=Trace, Product=Det tho 3 seconds lo guess chey!',
    concepts: [
      {
        heading: 'Eigenvalue Shortcuts & SVD',
        detail: 'Idempotent: λ ∈ {0,1}, trace = rank. All-ones n×n has eigenvalues n, 0, ..., 0.',
        quickCheck: {
          q: '3×3 matrix has eigenvalues 1, 2, 3. det(2A)?',
          opts: ['12', '24', '48', '6'],
          ans: 'C',
          exp: 'det(A)=6, det(2A) = 2³ × 6 = 48.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="20" width="260" height="70" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="170" y="60" fill="#ffa116" font-size="13" text-anchor="middle">Σλ = Trace(A) • Πλ = Det(A)</text>
      <rect x="340" y="20" width="260" height="70" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="470" y="60" fill="#38bdf8" font-size="13" text-anchor="middle">SVD: σ = √eig(A^T A)</text>
    </svg>`,
    tricks: ['Row sums equal s → s is an eigenvalue.'],
    mistakes: ['Using eigenvalues of non-symmetric A as singular values.'],
    problems: [
      {
        id: 'lae-p1',
        title: 'Shift Rule on All-Ones Matrix',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'A = [[2,1,1],[1,2,1],[1,1,2]]. Find the largest eigenvalue of A.',
        ans: '4',
        hints: ['Hint 1: Write A = I + J where J is the 3×3 all-ones matrix.'],
        approach: ['1. J has rank 1, so eigenvalues 3, 0, 0.', '2. Adding I adds +1 to every eigenvalue → 4, 1, 1.', '3. Largest = 4.'],
        solution: '4.'
      },
      {
        id: 'lae-p2-pyq',
        title: '[GATE DA 2024 Q.61] Singular Values of u u^T',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Let u = [1, 2, 3, 4, 5]^T and σ1..σ5 be the singular values of M = u u^T. Find Σ σ_i.',
        ans: '55',
        hints: [
          'Hint 1: M = u u^T is symmetric positive semidefinite of rank 1, so only σ1 is non-zero.',
          'Hint 2: The single non-zero eigenvalue/singular value of u u^T is ||u||² = u^T u.'
        ],
        approach: [
          '1. Rank(u u^T) = 1, so σ2 = σ3 = σ4 = σ5 = 0.',
          '2. σ1 = trace(u u^T) = 1² + 2² + 3² + 4² + 5² = 1 + 4 + 9 + 16 + 25 = 55.'
        ],
        solution: '55 (Official GATE DA 2024 Q.61).'
      }
    ]
  },

  {
    id: 'calc-limits',
    title: 'Calculus: Limits, Taylor & Optimization',
    chapter: 'Ch 6-7 • Vol 6',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'EASY-MED',
    marks: '3 Marks',
    intuition: 'Extrema on [a,b] occur at critical points (f’=0) OR at endpoints a, b.',
    tenglishTip: 'Near 0: sin x ≈ x, e^x ≈ 1+x, 1-cos x ≈ x²/2! Endpoints [a,b] marchipovaddu!',
    concepts: [
      {
        heading: 'Standard Limits & Extrema',
        detail: 'sin x/x → 1, (1-cos x)/x² → 1/2. f’’>0 min, f’’<0 max.',
        quickCheck: {
          q: 'Limit of (1 - cos 2x)/x² as x → 0?',
          opts: ['0', '1', '2', '4'],
          ans: 'C',
          exp: '(2x)²/2 / x² = 2.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg">
      <polyline points="80,25 160,90 240,25" fill="none" stroke="#ef4444" stroke-width="2.5"/>
      <text x="160" y="105" fill="#ef4444" font-size="11" text-anchor="middle">|x| corner: continuous, not diff</text>
      <rect x="330" y="20" width="270" height="70" rx="8" fill="#1e293b" stroke="#22c55e"/>
      <text x="465" y="58" fill="#22c55e" font-size="12" text-anchor="middle">Always check endpoints on [a, b]!</text>
    </svg>`,
    tricks: ['Quadratic ax²+bx+c extreme is at x = -b/(2a).'],
    mistakes: ['Ignoring closed interval endpoints.'],
    problems: [
      {
        id: 'cal-p1',
        title: 'Closed Interval Minimum',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 1,
        q: 'f(x) = x^4 - 4x^3 on [-1, 4]. Find the minimum value.',
        ans: '-27',
        hints: ['Hint 1: Set f’(x) = 4x³ - 12x² = 0.'],
        approach: ['1. Critical points: x = 0, 3.', '2. Evaluate at -1 (5), 0 (0), 3 (-27), 4 (0).', '3. Minimum = -27.'],
        solution: '-27.'
      }
    ]
  },

  {
    id: 'dsa-linear',
    title: 'Arrays, Linked Lists, Stacks & Queues',
    chapter: 'Ch 12 • Vol 4',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'EASY',
    marks: '4–5 Marks',
    intuition: 'Stack = LIFO. Queue = FIFO. Circular queue count = (rear - front + m) mod m.',
    tenglishTip: 'Stack pop 1..n lo 3, 1, 2 is IMPOSSIBLE! Catalan(3) = 5 valid orders.',
    concepts: [
      {
        heading: 'Stacks, Queues & Postfix',
        detail: 'Postfix: push operands, pop b then a for `a op b`.',
        quickCheck: {
          q: 'Evaluate postfix: 8 2 / 3 4 * +',
          opts: ['14', '16', '20', '12'],
          ans: 'B',
          exp: '8/2=4, 3*4=12, 4+12=16.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="260" height="50" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="170" y="55" fill="#fff" font-size="12" text-anchor="middle">Stack: LIFO • Queue: FIFO</text>
      <rect x="330" y="25" width="270" height="50" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="465" y="55" fill="#ffa116" font-size="12" text-anchor="middle">Circular count: (rear - front + m) % m</text>
    </svg>`,
    tricks: ['Deleting last node of singly linked list takes O(n) even with tail pointer.'],
    mistakes: ['Reversing operand order on - and /.'],
    problems: [
      {
        id: 'dsal-p1',
        title: 'Circular Queue Count',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Circular queue of array size 10 has front = 7, rear = 2. How many items are stored?',
        ans: '5',
        hints: ['Hint 1: Use (rear - front + m) mod m.'],
        approach: ['1. (2 - 7 + 10) mod 10 = 5.'],
        solution: '5 items.'
      }
    ]
  },

  {
    id: 'dsa-trees',
    title: 'Trees, BSTs, Heaps & Hashing',
    chapter: 'Ch 13 • Vol 4',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'EASY-MED',
    marks: '5–6 Marks',
    intuition: 'BST inorder is sorted. Leaves = two-child nodes + 1.',
    tenglishTip: 'Linear probing wrap-around (mod size) marchipovaddu!',
    concepts: [
      {
        heading: 'Tree Bounds & Linear Probing',
        detail: 'Height h max nodes = 2^(h+1)-1. Unsuccessful probe bound = 1/(1-α).',
        quickCheck: {
          q: 'Minimum height of binary tree with 100 nodes (root height 0)?',
          opts: ['5', '6', '7', '8'],
          ans: 'B',
          exp: '2^6 - 1 = 63 < 100 ≤ 127 → 6.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="260" height="50" rx="8" fill="#1e293b" stroke="#22c55e"/><text x="170" y="55" fill="#22c55e" font-size="12" text-anchor="middle">Leaves = Two-child nodes + 1</text>
      <rect x="330" y="25" width="270" height="50" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="465" y="55" fill="#ffa116" font-size="12" text-anchor="middle">BST Inorder = Sorted Sequence</text>
    </svg>`,
    tricks: ['Inorder of BST is sorted, so preorder alone is enough to rebuild a BST.'],
    mistakes: ['Mixing height in edges vs nodes.'],
    problems: [
      {
        id: 'dsat-p1',
        title: 'Linear Probing Total Probes',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Table size 11, h(k)=k mod 11, linear probing. Insert 10, 22, 31, 4, 15. Final slot of 15?',
        ans: '5',
        hints: ['Hint 1: Place 10, 22, 31, 4 first.', 'Hint 2: 15 mod 11 = 4, which is occupied by 4!'],
        approach: ['1. 10→10, 22→0, 31→9, 4→4.', '2. 15 hashes to 4 (occupied) → probes 5 (empty).'],
        solution: 'Slot 5.'
      }
    ]
  },

  {
    id: 'dsa-sort-graph',
    title: 'Searching, Sorting & Graph Algorithms',
    chapter: 'Ch 14 & 16 • Vol 4',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'MEDIUM',
    marks: '5–6 Marks',
    intuition: 'Bubble/Insertion swaps = inversions. BFS gives shortest unweighted paths.',
    tenglishTip: 'Inversions count cheste bubble/insertion swaps instant ga vastayi!',
    concepts: [
      {
        heading: 'Sorting & Graph Traversals',
        detail: 'Binary search: floor(log2 n)+1. BFS/DFS: O(V+E). Dijkstra: non-negative edges.',
        quickCheck: {
          q: 'Which sort does at most n-1 swaps?',
          opts: ['Mergesort', 'Bubble sort', 'Insertion sort', 'Selection sort'],
          ans: 'D',
          exp: 'Selection sort does at most 1 swap per pass.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="260" height="50" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="170" y="55" fill="#38bdf8" font-size="12" text-anchor="middle">BFS: Shortest Unweighted Path</text>
      <rect x="330" y="25" width="270" height="50" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="465" y="55" fill="#ffa116" font-size="12" text-anchor="middle">Adjacent Swaps = Inversions</text>
    </svg>`,
    tricks: ['To test topological order: every directed edge must point left-to-right.'],
    mistakes: ['Using Dijkstra with negative weights.'],
    problems: [
      {
        id: 'dsas-p1',
        title: 'Counting Inversions (DA 2026)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'How many adjacent swaps does bubble sort make on [5, 3, 4, 1, 2]?',
        ans: '8',
        hints: ['Hint 1: Count pairs (i < j) where A[i] > A[j].'],
        approach: ['1. 5 beats 3,4,1,2 (4).', '2. 3 beats 1,2 (2).', '3. 4 beats 1,2 (2).', '4. Total = 4 + 2 + 2 = 8.'],
        solution: '8 swaps.'
      },
      {
        id: 'dsas-p2-pyq',
        title: '[GATE DA 2026 Q.31] Recursive Binary Search Comparisons',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 1,
        q: 'Let A be a sorted array of 1000 distinct integers. In recursive binary search (each step checks <, =, > with middle element), what is the MAXIMUM number of comparisons if y is NOT in A?',
        ans: '10',
        hints: ['Hint 1: Each comparison splits the remaining subarray into at most floor(n/2).'],
        approach: ['1. Max comparisons = floor(log2(1000)) + 1 = 9 + 1 = 10.'],
        solution: '10 comparisons (Official GATE DA 2026 Q.31).'
      }
    ]
  },

  {
    id: 'ml-supervised',
    title: 'Supervised Learning: Regression, SVM, Trees & NN',
    chapter: 'Ch 21 • Vol 5',
    paper: 'DA',
    priority: 'MUST ★★★',
    difficulty: 'MEDIUM',
    marks: '9–10 Marks',
    intuition: 'Ridge shrinks weights to cut variance. SVM maximizes 2/||w||.',
    tenglishTip: 'Dense params = inputs×units + units! Precision = TP/(TP+FP), Recall = TP/(TP+FN).',
    concepts: [
      {
        heading: 'Regression, Metrics & SVM',
        detail: 'SVM width = 2/||w||. Gini = 1 - Σp². LOOCV = n fits.',
        quickCheck: {
          q: 'Weights w=(3,4) in hard-margin SVM. Margin width 2/||w||?',
          opts: ['0.2', '0.4', '0.5', '2.5'],
          ans: 'B',
          exp: '||w|| = 5 → 2/5 = 0.4.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="260" height="50" rx="8" fill="#1e293b" stroke="#a855f7"/><text x="170" y="55" fill="#a855f7" font-size="12" text-anchor="middle">SVM Margin = 2 / ||w||</text>
      <rect x="330" y="25" width="270" height="50" rx="8" fill="#1e293b" stroke="#22c55e"/><text x="465" y="55" fill="#22c55e" font-size="12" text-anchor="middle">Error = Bias² + Variance + Noise</text>
    </svg>`,
    tricks: ['Naive Bayes: only compare P(c) Π P(xi|c), skip P(x).'],
    mistakes: ['Confusing precision and recall denominators.'],
    problems: [
      {
        id: 'ml-p1',
        title: 'Dense Neural Network Parameters',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 2,
        q: 'A dense neural network has layers 10-8-4-1 with biases. Total parameters?',
        ans: '129',
        hints: ['Hint 1: Each layer adds (inputs × units) + units biases.'],
        approach: ['1. 10×8+8 = 88.', '2. 8×4+4 = 36.', '3. 4×1+1 = 5.', '4. Total = 129.'],
        solution: '129 parameters.'
      },
      {
        id: 'ml-p2',
        title: 'F1-Score from Confusion Matrix',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'A binary classifier produces TP = 40, FP = 10, FN = 10, TN = 40. Compute the F1-score.',
        ans: '0.8',
        hints: [
          'Hint 1: Precision = TP / (TP + FP), Recall = TP / (TP + FN).',
          'Hint 2: F1 = 2 × Precision × Recall / (Precision + Recall).'
        ],
        approach: [
          '1. Precision = 40 / 50 = 0.8.',
          '2. Recall = 40 / 50 = 0.8.',
          '3. F1 = 2 × 0.8 × 0.8 / (0.8 + 0.8) = 0.8.'
        ],
        solution: '0.8.'
      },
      {
        id: 'ml-p3-pyq',
        title: '[GATE DA 2026 Q.56] MLP Parameters (No Bias)',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 2,
        q: 'A fully-connected MLP has 30 input neurons, hidden layer 1 with 4 neurons, hidden layer 2 with 3 neurons, and 1 output neuron. Assume NO bias parameters are used. Total learnable parameters?',
        ans: '135',
        hints: ['Hint 1: Without biases, each layer has (in × out) weights only.'],
        approach: ['1. 30×4 + 4×3 + 3×1 = 120 + 12 + 3 = 135.'],
        solution: '135 parameters (Official GATE DA 2026 Q.56).'
      }
    ]
  },

  {
    id: 'ml-unsupervised',
    title: 'Unsupervised Learning: Clustering & PCA',
    chapter: 'Ch 22 • Vol 5',
    paper: 'DA',
    priority: 'MUST ★★★',
    difficulty: 'EASY',
    marks: '3–4 Marks',
    intuition: 'PCA keeps top eigenvectors of centered covariance matrix.',
    tenglishTip: 'PCA variance kept = top eigenvalues sum / total eigenvalues sum!',
    concepts: [
      {
        heading: 'k-Means, Linkage & PCA',
        detail: 'PCs are orthogonal (90°). Single linkage = min, Complete = max.',
        quickCheck: {
          q: 'Angle between two principal components?',
          opts: ['0°', '45°', '90°', '180°'],
          ans: 'C',
          exp: 'Symmetric covariance matrix → orthogonal eigenvectors (90°).'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="260" height="50" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="170" y="55" fill="#ffa116" font-size="12" text-anchor="middle">PCA: Orthogonal (90°), Unsupervised</text>
      <rect x="330" y="25" width="270" height="50" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="465" y="55" fill="#38bdf8" font-size="12" text-anchor="middle">Single = min • Complete = max</text>
    </svg>`,
    tricks: ['N points always take N-1 merges in hierarchical clustering.'],
    mistakes: ['Forgetting to center data before PCA.'],
    problems: [
      {
        id: 'mlu-p1',
        title: '1D k-Means Convergence',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'k-means on 0, 4, 5, 9, 14 with initial centres 0 and 14. Final smaller centre?',
        ans: '3',
        hints: ['Hint 1: Assign each point to nearest of 0 and 14 (midpoint 7).'],
        approach: ['1. {0, 4, 5} → mean = 3; {9, 14} → mean = 11.5.', '2. Midpoint 7.25 keeps the same clusters → stable at 3.00.'],
        solution: '3.00.'
      },
      {
        id: 'mlu-p2-pyq',
        title: '[GATE DA 2026 Q.11] Angle Between Principal Components',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'PCA reduces a 100-dimensional feature space to 10 dimensions. What is the angle θ between the first and tenth principal components?',
        opts: ['θ = 0°', 'θ = 90°', '90° < θ ≤ 180°', '0 < θ < 90°'],
        ans: 'B',
        hints: ['Hint 1: Principal components are eigenvectors of a symmetric covariance matrix.'],
        approach: ['1. Principal components are mutually orthogonal, so θ = 90°.'],
        solution: 'θ = 90° (Option B — Official GATE DA 2026 Q.11).'
      }
    ]
  },

  {
    id: 'ai-search',
    title: 'AI Search: BFS, UCS, A* & Alpha-Beta',
    chapter: 'Ch 23 • Vol 6',
    paper: 'DA',
    priority: 'MUST ★★★',
    difficulty: 'EASY-MED',
    marks: '4–5 Marks',
    intuition: 'A* uses f = g + h. Alpha-beta prunes when α ≥ β without changing root value.',
    tenglishTip: 'A* goal pop ayinappudu stop chey! Alpha-beta lo α ≥ β ayithe prune chey!',
    concepts: [
      {
        heading: 'A* & Alpha-Beta Pruning',
        detail: 'Admissible: h ≤ h*. Consistent: h(n) ≤ step + h(m).',
        quickCheck: {
          q: 'h = 0 turns A* into:',
          opts: ['Greedy', 'Uniform-Cost Search', 'DFS', 'Hill Climbing'],
          ans: 'B',
          exp: 'f = g + 0 = g → UCS.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="260" height="50" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="170" y="55" fill="#ffa116" font-size="12" text-anchor="middle">A*: f(n) = g(n) + h(n)</text>
      <rect x="330" y="25" width="270" height="50" rx="8" fill="#1e293b" stroke="#ef4444"/><text x="465" y="55" fill="#ef4444" font-size="12" text-anchor="middle">Alpha-Beta: Prune when α ≥ β</text>
    </svg>`,
    tricks: ['Best-ordered alpha-beta examines b^ceil(d/2) + b^floor(d/2) - 1 leaves.'],
    mistakes: ['Stopping A* when goal is generated instead of popped.'],
    problems: [
      {
        id: 'ai-p1',
        title: 'Alpha-Beta Leaf Pruning',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'MAX root, MIN children left to right with leaves (6,8), (4,9), (7,3). Which leaves are pruned?',
        opts: ['9 and 3', 'none', 'only 3', 'only 9'],
        ans: 'D',
        hints: ['Hint 1: First MIN returns 6, so α = 6 at MAX root.', 'Hint 2: In second MIN, 4 ≤ 6 triggers cutoff!'],
        approach: ['1. First MIN = 6 → α=6.', '2. Second MIN sees 4 ≤ 6 → prunes 9.', '3. Third MIN sees 7 > 6 → must read 3. Only 9 pruned.'],
        solution: 'Only 9 (Option D).'
      },
      {
        id: 'ai-p2-pyq',
        title: '[GATE DA 2024 Q.23] Admissible Heuristics',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'Let h1 and h2 be two admissible heuristics used in A* search. Which expression is ALWAYS an admissible heuristic?',
        opts: ['h1 + h2', 'h1 × h2', 'h1 / h2 (h2 ≠ 0)', '|h1 - h2|'],
        ans: 'D',
        hints: [
          'Hint 1: Admissible means 0 ≤ h(n) ≤ h*(n). Sum or product can exceed h*(n).',
          'Hint 2: Since 0 ≤ h1 ≤ h* and 0 ≤ h2 ≤ h*, what is the max possible value of |h1 - h2|?'
        ],
        approach: [
          '1. Both h1 and h2 lie in [0, h*(n)].',
          '2. Therefore |h1 - h2| ≤ max(h1, h2) ≤ h*(n), and |h1 - h2| ≥ 0.'
        ],
        solution: '|h1 - h2| (Option D — Official GATE DA 2024 Q.23).'
      }
    ]
  },

  {
    id: 'ai-logic',
    title: 'Logic & Bayesian Networks',
    chapter: 'Ch 24 & 8 • Vol 6/7',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'TRICKY',
    marks: '4–5 Marks',
    intuition: 'P→Q ≡ ¬Q→¬P. In Bayes Nets, Collider A→B←C becomes dependent once B is observed!',
    tenglishTip: '∀ tarvata → vaadu, ∃ tarvata ∧ vaadu!',
    concepts: [
      {
        heading: 'D-Separation & Equivalences',
        detail: 'Chain & Fork: independent given middle. Collider: dependent when middle observed.',
        quickCheck: {
          q: 'Contrapositive of P → Q:',
          opts: ['Q → P', '¬P → ¬Q', '¬Q → ¬P', 'P ∧ ¬Q'],
          ans: 'C',
          exp: '¬Q → ¬P.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="260" height="50" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="170" y="55" fill="#38bdf8" font-size="12" text-anchor="middle">Chain/Fork: Indep given B</text>
      <rect x="330" y="25" width="270" height="50" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="465" y="55" fill="#ffa116" font-size="12" text-anchor="middle">Collider A→B←C: Dep when B seen</text>
    </svg>`,
    tricks: ['Variable elimination is exact; rejection sampling is approximate.'],
    mistakes: ['Using ∧ after ∀.'],
    problems: [
      {
        id: 'ail-p1',
        title: 'Chain Bayes Network Inference',
        difficulty: 'GATE-Level',
        type: 'NAT',
        marks: 2,
        q: 'Chain A->B->C: P(A)=0.2, P(B|A)=0.7, P(B|¬A)=0.1, P(C|B)=0.8, P(C|¬B)=0.2. Find P(A|C) to 3 decimals.',
        ans: '0.373',
        hints: ['Hint 1: Compute P(C|A) = P(B|A)P(C|B) + P(¬B|A)P(C|¬B).'],
        approach: ['1. P(C|A)=0.7(0.8)+0.3(0.2)=0.62 → P(A,C)=0.2×0.62=0.124.', '2. P(C|¬A)=0.1(0.8)+0.9(0.2)=0.26 → P(¬A,C)=0.8×0.26=0.208.', '3. P(A|C) = 0.124 / (0.124+0.208) = 0.373.'],
        solution: '0.373.'
      }
    ]
  },

  {
    id: 'ga-quant',
    title: 'General Aptitude: Quant, Verbal & Spatial',
    chapter: 'Ch 33-34 • Vol 9',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'EASY',
    marks: '15 Marks (Sure-Shot!)',
    intuition: '15 easy marks in every GATE paper! Solve GA in Pass 1.',
    tenglishTip: 'Up x%, Down x% = -x²/100%! Clock angle = |30H - 5.5M|°!',
    concepts: [
      {
        heading: 'High-Speed Aptitude Tricks',
        detail: 'Equal distances avg speed = 2ab/(a+b). Work = LCM(times). Rotation 90° CCW: (x,y)→(-y,x).',
        quickCheck: {
          q: 'Go at 40 km/h, return at 60 km/h. Average speed?',
          opts: ['50', '48', '45', '52'],
          ans: 'B',
          exp: '2×40×60/(40+60) = 48.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="175" height="50" rx="8" fill="#1e293b" stroke="#22c55e"/><text x="127" y="55" fill="#22c55e" font-size="12" text-anchor="middle">±x%: -x²/100%</text>
      <rect x="232" y="25" width="175" height="50" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="320" y="55" fill="#ffa116" font-size="12" text-anchor="middle">Avg Speed: 2ab/(a+b)</text>
      <rect x="425" y="25" width="175" height="50" rx="8" fill="#1e293b" stroke="#a855f7"/><text x="512" y="55" fill="#a855f7" font-size="12" text-anchor="middle">Clock: |30H - 5.5M|°</text>
    </svg>`,
    tricks: [
      'Painted n×n×n cube: 2-face painted = 12(n-2).',
      'Time & Work / Pipes: Take LCM of all times as total work; emptying pipe rate is negative.',
      'Replacement Avg: New Avg = Old Avg + (New - Old) / n.',
      'Mixture & Alligation: Cheaper : Dearer = (Dearer - Mean) : (Mean - Cheaper).',
      'Circular Permutation of n distinct items = (n - 1)! | Swap test: different outcome ⇒ Permutation.'
    ],
    mistakes: ['Averaging speeds as (a+b)/2.', 'Adding successive % changes directly instead of a + b + ab/100.'],
    problems: [
      {
        id: 'ga-p1',
        title: 'Painted Cube 2-Face Count',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 2,
        q: 'A cube of side 4 is painted and cut into unit cubes. How many have exactly 2 painted faces?',
        ans: '24',
        hints: ['Hint 1: 2-face painted cubes sit on the 12 edges, excluding corners.'],
        approach: ['1. Each edge has (4 - 2) = 2 middle cubes.', '2. 12 edges × 2 = 24.'],
        solution: '24.'
      },
      {
        id: 'ga-p2-pyq',
        title: '[GATE DA 2026 Q.2] Product of Digits = 70',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'The product of the digits of a three-digit number is 70. The sum of the digits of this three-digit number is:',
        opts: ['12', '14', '16', '18'],
        ans: 'B',
        hints: ['Hint 1: Factorize 70 into three single-digit integers (1–9).'],
        approach: ['1. 70 = 2 × 5 × 7 (unique single-digit factorization).', '2. Sum = 2 + 5 + 7 = 14.'],
        solution: '14 (Option B — Official GATE DA 2026 Q.2).'
      },
      {
        id: 'ga-p3-pyq',
        title: '[GATE DA 2025 Q.9] Indices & Exponents',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'If a real variable x satisfies 3^(x²) = 27 × 9^x, then what is the value of 2^(x²) / (2^x)²?',
        opts: ['2^-1', '2^0', '2^3', '2^15'],
        ans: 'C',
        hints: [
          'Hint 1: Rewrite 27 × 9^x as 3^(3 + 2x), so x² = 2x + 3.',
          'Hint 2: Notice 2^(x²) / (2^x)² = 2^(x² - 2x).'
        ],
        approach: [
          '1. 3^(x²) = 3^3 × 3^(2x) ⇒ x² - 2x = 3.',
          '2. 2^(x²) / 2^(2x) = 2^(x² - 2x) = 2³.'
        ],
        solution: '2³ (Option C — Official GATE DA 2025 Q.9).'
      }
    ]
  },

  {
    id: 'cs-digital',
    title: 'CS Core: Digital Logic, COA, OS, CN, C & TOC',
    chapter: 'Vols 7, 8, 9 (CS-Only)',
    paper: 'CS',
    priority: 'MUST ★★★',
    difficulty: 'MEDIUM',
    marks: '~55 Marks (CS-Only)',
    intuition: 'High-yield CS-only essentials: 2’s complement, Cache Tag/Index/Offset, Deadlock bound, IPv4/TCP, C pointers, and DFA/LL(1).',
    tenglishTip: 'CS-only lo easy scoring order: Digital Logic → CN → OS → COA → C/Algo → TOC/CD!',
    concepts: [
      {
        heading: 'CS-Only Golden Formulas',
        detail: 'Deadlock bound: Σ(max_i - 1) + 1. AMAT = hit + miss×penalty. IPv4 hosts = 2^(32-n) - 2.',
        quickCheck: {
          q: '4 processes need at most 3 instances each. Min instances to rule out deadlock?',
          opts: ['8', '9', '12', '7'],
          ans: 'B',
          exp: '4×(3-1) + 1 = 9.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="260" height="50" rx="8" fill="#1e293b" stroke="#3b82f6"/><text x="170" y="55" fill="#38bdf8" font-size="12" text-anchor="middle">Cache: [ Tag | Index | Offset ]</text>
      <rect x="330" y="25" width="270" height="50" rx="8" fill="#1e293b" stroke="#22c55e"/><text x="465" y="55" fill="#22c55e" font-size="12" text-anchor="middle">Deadlock Free: Σ(max - 1) + 1</text>
    </svg>`,
    tricks: ['Doubling cache ways removes 1 index bit and adds 1 tag bit.'],
    mistakes: ['Treating TLB miss as page fault; mixing bits and bytes in CN.'],
    problems: [
      {
        id: 'cs-p1',
        title: 'Cache Tag Bits Calculation',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: '64 KB 4-way set-associative cache, 64-byte blocks, 32-bit address. How many tag bits?',
        ans: '18',
        hints: ['Hint 1: Offset = log2(64) = 6.', 'Hint 2: Sets = 65536 / (64 × 4) = 256 → Index = 8.'],
        approach: ['1. Offset = 6 bits.', '2. Index = log2(256) = 8 bits.', '3. Tag = 32 - 8 - 6 = 18 bits.'],
        solution: '18 tag bits.'
      },
      {
        id: 'cs-p2',
        title: 'C Pointer Arithmetic (CS2 2025)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'int arr[5]={30,50,10}; int *ptr=&arr[0]+1; int a=*ptr; (*ptr)++; ptr++; printf("%d", a + *ptr + arr[1]);',
        ans: '111',
        hints: ['Hint 1: ptr starts at arr[1]=50.', 'Hint 2: (*ptr)++ increments arr[1] to 51, then ptr++ moves to arr[2]=10.'],
        approach: ['1. a = 50.', '2. arr[1] becomes 51.', '3. *ptr = arr[2] = 10.', '4. 50 + 10 + 51 = 111.'],
        solution: '111.'
      }
    ]
  }
];

const existingIds = new Set(BASE_TOPICS.map(t => t.id));
export const TOPICS: TopicLesson[] = [
  ...BASE_TOPICS,
  ...EXTRA_TOPICS.filter(t => !existingIds.has(t.id))
].map(topic => {
  const exp = TOPIC_EXPANSIONS[topic.id];
  const aptExp = APTITUDE_COMPLETE_EXPANSIONS[topic.id];
  if (!exp && !aptExp) return topic;
  return {
    ...topic,
    concepts: [...topic.concepts, ...(exp?.extraConcepts || []), ...(aptExp?.extraConcepts || [])],
    tricks: [...topic.tricks, ...(exp?.extraTricks || []), ...(aptExp?.extraTricks || [])],
    mistakes: [...topic.mistakes, ...(exp?.extraMistakes || []), ...(aptExp?.extraMistakes || [])],
    problems: [...topic.problems, ...(exp?.extraProblems || []), ...(aptExp?.extraProblems || [])]
  };
});
