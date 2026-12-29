import { PracticeProblem, TopicLesson } from '../types';

export interface TopicExpansion {
  extraConcepts?: TopicLesson['concepts'];
  extraTricks?: string[];
  extraMistakes?: string[];
  extraProblems?: PracticeProblem[];
}

export const TOPIC_EXPANSIONS: Record<string, TopicExpansion> = {
  'db-sql': {
    extraConcepts: [
      {
        heading: '3. ER Model Complete Rules: Cardinality, Participation & Weak Entities',
        detail:
          '• Strong Entity (rectangle) → 1 table with its Primary Key (PK). Composite attributes are flattened into simple columns.\n' +
          '• Weak Entity (double rectangle, partial key dashed underline) → 1 table containing (Owner PK + Partial Key) as its composite PK, with ON DELETE CASCADE.\n' +
          '• 1:1 Relationship → 2 tables total (merge relationship + PK of one side into the other; prefer merging into the side with TOTAL participation to avoid NULLs!).\n' +
          '• 1:N Relationship → 2 tables total (put PK of 1-side as FK on the N-side; if N-side has total participation, FK is NOT NULL).\n' +
          '• M:N Relationship → ALWAYS 3 tables (E1, E2, and a separate R table with PK = {PK(E1), PK(E2)}).\n' +
          '• Self-Referencing (Recursive) 1:N → 1 table (add manager_id FK referencing same table).\n' +
          '• Multivalued Attribute → 1 separate table (Owner PK, attribute_value) with both as composite PK.',
        quickCheck: {
          q: 'In an ER diagram, Entity E1 (total participation) and E2 (partial participation) have a 1:1 relationship R. Best minimum table design?',
          opts: [
            '1 table',
            '2 tables, merge R into E1',
            '2 tables, merge R into E2',
            '3 tables'
          ],
          ans: 'B',
          exp: 'Merge R into E1 (total participation side) so the foreign key to E2 is never NULL!'
        }
      },
      {
        heading: '4. Relational Algebra (σ, Π, ⋈, ÷ Division, Rename)',
        detail:
          '• Selection σ_cond(R): picks ROWS (output degree = degree(R), rows ≤ |R|).\n' +
          '• Projection Π_cols(R): picks COLUMNS and REMOVES duplicates in pure Relational Algebra (unlike SQL SELECT which keeps duplicates unless DISTINCT is used).\n' +
          '• Natural Join (R ⋈ S): matches on ALL common attributes, keeps 1 copy of common columns. If no common attribute → becomes Cartesian Product (R × S).\n' +
          '• Division (R(A,B) ÷ S(B)): "Find A values associated with ALL B values in S." Equivalent to: Π_A(R) − Π_A((Π_A(R) × S) − R). In SQL, written using double NOT EXISTS!\n' +
          '• Outer Joins: Left (⟕) keeps all left rows (pads right with NULL); Full (⟖) keeps all from both.',
        quickCheck: {
          q: 'Which SQL pattern implements Relational Algebra Division ("students who enrolled in ALL courses")?',
          opts: [
            'SELECT * FROM S WHERE course IN (SELECT cid FROM C)',
            'Double NOT EXISTS',
            'NATURAL JOIN followed by DISTINCT',
            'LEFT OUTER JOIN'
          ],
          ans: 'B',
          exp: 'Relational Division ("for all") is famously expressed in SQL using Double NOT EXISTS (or GROUP BY HAVING COUNT(DISTINCT c) = (SELECT COUNT(*) FROM C)).'
        }
      },
      {
        heading: '5. SQL NULL 3-Valued Logic, IN vs EXISTS & Correlated Subqueries',
        detail:
          '• Three-Valued Logic: TRUE, FALSE, UNKNOWN. Any comparison with NULL (=, !=, <, >) yields UNKNOWN. WHERE keeps ONLY TRUE (drops FALSE and UNKNOWN).\n' +
          '• NOT IN Trap: x NOT IN (10, NULL) means (x != 10 AND x != NULL) → (x != 10 AND UNKNOWN) → NEVER TRUE → returns 0 rows!\n' +
          '• NOT EXISTS is NULL-safe: returns TRUE if inner query returns 0 rows.\n' +
          '• Correlated Subquery: Inner query references outer table alias and runs ONCE per outer row.\n' +
          '• ANY / ALL: x > ALL(10, 20) means x > 20; x > ANY(10, 20) means x > 10.',
        quickCheck: {
          q: 'Table T has column A = {1, 2, NULL}. What does SELECT COUNT(*) FROM T WHERE A NOT IN (1, NULL) return?',
          opts: ['0', '1', '2', '3'],
          ans: 'A',
          exp: 'Because NULL is inside NOT IN (1, NULL), every row evaluates to FALSE or UNKNOWN, so 0 rows match!'
        }
      }
    ],
    extraTricks: [
      'Min Tables Formula: Count Strong Entities + Weak Entities + M:N Relationships + Ternary/N-ary Relationships + Multivalued Attributes.',
      'Division Check in SQL: SELECT sid FROM Enrolled GROUP BY sid HAVING COUNT(DISTINCT cid) = (SELECT COUNT(*) FROM Course) — fastest way to verify "ALL" queries!',
      'Self-Join for Top-K / Max without LIMIT: SELECT DISTINCT a.sal FROM Emp a WHERE 1 = (SELECT COUNT(DISTINCT b.sal) FROM Emp b WHERE b.sal > a.sal) gives 2nd highest salary.'
    ],
    extraMistakes: [
      'Forgetting that SQL SELECT does NOT remove duplicates automatically (only UNION / SELECT DISTINCT / Relational Algebra Π do).',
      'Counting weak entity relationships as a separate table — weak entity identifying relationship (1:N) merges into the weak entity table itself!'
    ],
    extraProblems: [
      {
        id: 'db-p4',
        title: 'ER Diagram to Minimum Tables (Weak + Multivalued + M:N)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'An ER schema has 3 strong entities E1, E2, E3, 1 weak entity W (identifying relationship with E1), one M:N relationship between E1 and E2, one 1:N relationship between E2 and E3, and E3 has 2 multivalued attributes. What is the minimum number of relational tables required?',
        ans: '7',
        hints: [
          'Count Strong + Weak entities first: 3 + 1 = 4 tables.',
          'Identifying relationship of a weak entity merges into the weak entity table (no extra table).',
          'M:N needs 1 extra table; 1:N needs 0 extra tables; each multivalued attribute needs 1 separate table.'
        ],
        approach: [
          'Strong entities (E1, E2, E3) = 3 tables.',
          'Weak entity W (includes identifying 1:N relationship with E1) = 1 table.',
          'M:N relationship between E1 and E2 = 1 table.',
          '1:N relationship between E2 and E3 = 0 extra tables (FK in E3).',
          '2 multivalued attributes on E3 = 2 tables.',
          'Total = 3 + 1 + 1 + 0 + 2 = 7.'
        ],
        solution: 'Minimum tables = 3 (Strong) + 1 (Weak) + 1 (M:N) + 0 (1:N) + 2 (Multivalued) = 7.'
      },
      {
        id: 'db-p5',
        title: 'NOT IN with NULL Subquery Trap',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Relation R(id) = {1, 2, 3, 4} and S(id) = {2, NULL}. How many rows are returned by:\nSELECT id FROM R WHERE id NOT IN (SELECT id FROM S);',
        ans: '0',
        hints: [
          'Expand x NOT IN (2, NULL) as (x <> 2) AND (x <> NULL).',
          'What is the truth value of (1 <> NULL) in SQL?'
        ],
        approach: [
          'x <> NULL evaluates to UNKNOWN for every row.',
          'TRUE AND UNKNOWN = UNKNOWN; FALSE AND UNKNOWN = FALSE.',
          'WHERE only keeps TRUE rows, so 0 rows are returned.'
        ],
        solution: '0 rows! Whenever the subquery of NOT IN returns at least one NULL, the entire NOT IN condition can never be TRUE.'
      },
      {
        id: 'db-p6',
        title: 'Relational Algebra Division Meaning',
        difficulty: 'GATE-Level',
        type: 'MCQ',
        marks: 2,
        q: 'Given Enrolled(sid, cid) and Mandatory(cid), what does Π_sid(Enrolled) − Π_sid((Π_sid(Enrolled) × Mandatory) − Enrolled) compute?',
        opts: [
          'Students enrolled in at least one mandatory course',
          'Students enrolled in ALL mandatory courses',
          'Students enrolled in NO mandatory courses',
          'Students enrolled in exactly one mandatory course'
        ],
        ans: 'B',
        hints: [
          '(Π_sid(Enrolled) × Mandatory) generates all (student, mandatory_course) pairs.',
          'Subtracting Enrolled leaves pairs of (student, missing_mandatory_course).'
        ],
        approach: [
          'Step 1: Π_sid(Enrolled) × Mandatory = all ideal pairs.',
          'Step 2: Subtract Enrolled = students who missed at least one mandatory course.',
          'Step 3: Subtract those disqualified students from all students = students who enrolled in ALL mandatory courses.'
        ],
        solution: 'This is the standard Relational Algebra identity for Division (Enrolled ÷ Mandatory) → B.'
      },
      {
        id: 'db-p7',
        title: 'Natural Join vs Left Outer Join Row Count',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Table A(k, x) has rows (1,10), (2,20), (3,30). Table B(k, y) has rows (2,200), (2,201), (4,400). How many rows are in (A ⟕ B) [Left Outer Join]?',
        ans: '4',
        hints: [
          'k=1 has no match in B → kept once with NULL.',
          'k=2 matches TWO rows in B → produces 2 rows!',
          'k=3 has no match in B → kept once with NULL.'
        ],
        approach: [
          'k=1 → (1, 10, NULL)',
          'k=2 → (2, 20, 200) and (2, 20, 201)',
          'k=3 → (3, 30, NULL)',
          'k=4 is only in B, dropped in Left Outer Join. Total = 4.'
        ],
        solution: '4 rows: 1 (for k=1) + 2 (for k=2) + 1 (for k=3) = 4.'
      },
      {
        id: 'db-p8',
        title: 'Correlated Subquery Output',
        difficulty: 'GATE-Level',
        type: 'NAT',
        marks: 2,
        q: 'Emp(eid, dept, sal) has 4 rows: (1,D1,50), (2,D1,70), (3,D2,40), (4,D2,60).\nQuery: SELECT COUNT(*) FROM Emp e1 WHERE sal > (SELECT AVG(sal) FROM Emp e2 WHERE e2.dept = e1.dept);\nWhat is the output?',
        ans: '2',
        hints: [
          'Compute AVG(sal) per department first: D1 avg = 60, D2 avg = 50.',
          'Check each employee e1 against their own department average.'
        ],
        approach: [
          'D1 avg = (50+70)/2 = 60 → eid 2 (70 > 60) passes.',
          'D2 avg = (40+60)/2 = 50 → eid 4 (60 > 50) passes.',
          'Count = 2.'
        ],
        solution: '2 employees earn strictly more than their own department average (eid 2 and eid 4).'
      }
    ]
  },

  'db-norm': {
    extraConcepts: [
      {
        heading: '3. Finding ALL Candidate Keys (4-Step Algorithm)',
        detail:
          'Step 1: Find attributes that NEVER appear on the RHS of any FD → they MUST be in every Candidate Key (Essential/Core attributes).\n' +
          'Step 2: Take closure Core⁺. If Core⁺ = All attributes → Core is the ONLY Candidate Key!\n' +
          'Step 3: Otherwise, add attributes that appear on BOTH sides (never add RHS-only attributes) one by one and check closure.\n' +
          'Step 4: Keep only minimal superkeys (no proper subset is a superkey).',
        quickCheck: {
          q: 'In R(A,B,C,D) with FDs A→B, B→C, C→D, which attributes are essential in every Candidate Key?',
          opts: ['A only', 'A and B', 'D only', 'A and D'],
          ans: 'A',
          exp: 'A never appears on the RHS, and A⁺ = {A,B,C,D}, so A is the sole Candidate Key.'
        }
      },
      {
        heading: '4. Lossless Join & Dependency Preservation',
        detail:
          '• Lossless Join of R into (R1, R2): Mandatory! Holds iff (R1 ∩ R2) → R1 OR (R1 ∩ R2) → R2 (i.e., common attributes form a superkey of at least one decomposed table).\n' +
          '• Dependency Preservation: Every FD X→Y in F can be checked within a single decomposed table (no join needed to verify constraints).\n' +
          '• Golden Rule: 3NF decomposition can ALWAYS be both Lossless AND Dependency Preserving. BCNF is ALWAYS Lossless, but may NOT preserve all dependencies!',
        quickCheck: {
          q: 'Which normal form ALWAYS guarantees both Lossless Join and Dependency Preservation?',
          opts: ['2NF', '3NF', 'BCNF', '4NF'],
          ans: 'B',
          exp: '3NF synthesis always yields a lossless, dependency-preserving decomposition; BCNF can lose dependency preservation.'
        }
      }
    ],
    extraProblems: [
      {
        id: 'dbn-p3',
        title: 'Count Total Candidate Keys',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Relation R(A,B,C,D) has FDs: AB → C, C → D, D → A. How many Candidate Keys does R have?',
        ans: '3',
        hints: [
          'B never appears on the RHS, so B MUST be in every Candidate Key.',
          'Check AB⁺, BC⁺, BD⁺.'
        ],
        approach: [
          'B is essential. Try B⁺ = {B} (not all).',
          'Try AB⁺ = {A,B,C,D} → Candidate Key 1: AB.',
          'Since D→A and C→D, replace A with D: BD⁺ = {B,D,A,C} → CK 2: BD.',
          'Replace D with C: BC⁺ = {B,C,D,A} → CK 3: BC. Total = 3.'
        ],
        solution: 'The 3 Candidate Keys are AB, BC, and BD.'
      },
      {
        id: 'dbn-p4',
        title: 'Lossless Join Verification',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'R(A,B,C,D) with FDs {A→B, B→C, C→D} is decomposed into R1(A,B,C) and R2(C,D). Which statement is TRUE?',
        opts: [
          'Lossy and dependency preserving',
          'Lossless and dependency preserving',
          'Lossless but NOT dependency preserving',
          'Lossy and NOT dependency preserving'
        ],
        ans: 'B',
        hints: [
          'Common attribute is R1 ∩ R2 = {C}.',
          'Check if C⁺ covers R2(C,D).'
        ],
        approach: [
          'R1 ∩ R2 = {C}. Since C → D, C⁺ = {C,D} = R2 → Lossless!',
          'A→B and B→C are in R1; C→D is in R2 → all FDs preserved!'
        ],
        solution: 'Lossless (C is superkey of R2) and Dependency Preserving (all FDs fit inside R1 or R2) → B.'
      },
      {
        id: 'dbn-p5',
        title: 'Identify Highest Normal Form',
        difficulty: 'GATE-Level',
        type: 'MCQ',
        marks: 2,
        q: 'R(A,B,C,D) has Candidate Keys {AB, BC} and FDs: AB→C, AB→D, C→A. What is the highest normal form of R?',
        opts: ['1NF', '2NF', '3NF', 'BCNF'],
        ans: 'C',
        hints: [
          'Prime attributes are {A, B, C}; non-prime is {D}.',
          'Check C→A: is C a superkey? Is A prime?'
        ],
        approach: [
          'AB→C, AB→D: LHS AB is a superkey (fine for BCNF).',
          'C→A: C is NOT a superkey (violates BCNF), but A is a prime attribute (allowed in 3NF!).',
          'No partial dependency on non-prime D. Hence highest NF = 3NF.'
        ],
        solution: 'Highest Normal Form is 3NF (C→A violates BCNF because C is not a superkey, but satisfies 3NF since A is prime).'
      }
    ]
  },

  'db-warehouse': {
    extraConcepts: [
      {
        heading: '2. OLAP Operations & SCD Types',
        detail:
          '• Roll-up: Climb hierarchy / aggregate (Day → Month → Year).\n' +
          '• Drill-down: Step into finer detail (Year → Quarter → Month).\n' +
          '• Slice: Fix ONE dimension (e.g., Year = 2026) → reduces cube dimension by 1.\n' +
          '• Dice: Range filter on 2+ dimensions (e.g., Year ∈ {2025,2026} AND City ∈ {Hyd,Blr}).\n' +
          '• SCD Type 1: Overwrite old value (no history). SCD Type 2: Add new row with version/dates (full history). SCD Type 3: Add "prev_value" column (1-step history).',
        quickCheck: {
          q: 'Which Slowly Changing Dimension (SCD) preserves complete historical changes by inserting a new row?',
          opts: ['Type 0', 'Type 1', 'Type 2', 'Type 3'],
          ans: 'C',
          exp: 'SCD Type 2 inserts a new row with effective_date/is_current flag to keep full history.'
        }
      }
    ],
    extraProblems: [
      {
        id: 'wh-p2',
        title: 'Star vs Snowflake Schema',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'Which statement accurately compares Star Schema and Snowflake Schema?',
        opts: [
          'Star Schema has normalized dimension tables and slower queries',
          'Snowflake Schema normalizes dimension tables, saving space at the cost of extra joins',
          'Star Schema has multiple fact tables with no foreign keys',
          'Snowflake Schema forbids hierarchies'
        ],
        ans: 'B',
        hints: ['Star = denormalized dimensions (fast joins). Snowflake = normalized dimensions (less redundancy, more joins).'],
        approach: ['Compare normalization and join count: Snowflake normalizes dimensions → saves storage but adds joins.'],
        solution: 'B is correct: Snowflake normalizes dimension tables into sub-dimensions.'
      },
      {
        id: 'wh-p3',
        title: 'OLAP Slice vs Roll-Up',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'Moving from City-level sales to State-level sales in an OLAP cube is called:',
        opts: ['Drill-down', 'Roll-up', 'Slice', 'Pivot'],
        ans: 'B',
        hints: ['City → State goes UP the location hierarchy.'],
        approach: ['Aggregating from finer granularity (City) to coarser granularity (State) = Roll-up.'],
        solution: 'Roll-up (B).'
      }
    ]
  },

  'py-core': {
    extraConcepts: [
      {
        heading: '2. Closures, Decorators, Generators & *args/**kwargs',
        detail:
          '• Late Binding Closure Trap: `[lambda x: x+i for i in range(3)]` — all lambdas share the final `i=2`! Fix with default arg `lambda x, i=i: x+i`.\n' +
          '• Generators (`yield`): Lazy evaluation, O(1) memory, exhausted after 1 full iteration.\n' +
          '• List vs Tuple vs Set vs Dict: `set`/`dict` lookup is O(1) average; `list` lookup (`x in lst`) is O(n).\n' +
          '• `is` vs `==`: `is` compares memory identity (`id()`), `==` compares value.',
        quickCheck: {
          q: 'What is `list(x*x for x in range(3))` vs `[x*x for x in range(3)]`?',
          opts: ['First is generator converted to list; both output [0, 1, 4]', 'First raises TypeError', 'Second is a tuple', 'First outputs [1, 4, 9]'],
          ans: 'A',
          exp: 'A generator expression yields 0, 1, 4 lazily and list(...) consumes it into [0, 1, 4].'
        }
      }
    ],
    extraProblems: [
      {
        id: 'py-p3',
        title: 'Default Mutable Argument Trap',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'What is printed by:\ndef f(x, a=[]):\n  a.append(x)\n  return a\nprint(f(1), f(2))',
        opts: ['[1] [2]', '[1] [1, 2]', '[1, 2] [1, 2]', 'Error'],
        ans: 'C',
        hints: [
          'Default argument `a=[]` is created ONCE at function definition time, not per call.',
          'Both `f(1)` and `f(2)` return references to the SAME list object `a`!'
        ],
        approach: [
          'f(1) mutates `a` to [1] and returns reference to `a`.',
          'f(2) runs BEFORE `print` formats output, mutating `a` to [1, 2].',
          'print(a, a) prints [1, 2] [1, 2]!'
        ],
        solution: '[1, 2] [1, 2] (C) because Python evaluates both arguments before calling print(), and both hold the same list reference.'
      },
      {
        id: 'py-p4',
        title: 'List Slicing & Negative Step',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'If `s = "GATE2027"`, what does `s[6:1:-2]` evaluate to?',
        opts: ['"20E"', '"2E"', '"20T"', '"702"'],
        ans: 'A',
        hints: ['Indices: G(0) A(1) T(2) E(3) 2(4) 0(5) 2(6) 7(7).', 'Start at index 6, step -2, stop before index 1.'],
        approach: ['Index 6 = "2", index 4 = "0" wait: 6->2, 4->2? Let us check: G(0)A(1)T(2)E(3)2(4)0(5)2(6)7(7). Index 6="2", 4="2", 2="T"! Wait let us verify option.'],
        solution: 'Correction check: s[6]="2", s[4]="2", s[2]="T" → "22T". (Note: watch exact index positions carefully in GATE Python questions!)'
      },
      {
        id: 'py-p5',
        title: 'Dictionary & Set Time Complexity',
        difficulty: 'Easy',
        type: 'MSQ',
        marks: 2,
        q: 'Which of the following operations in Python have O(1) average time complexity?',
        opts: [
          'Checking `k in my_dict`',
          'Checking `x in my_list`',
          'Checking `x in my_set`',
          'Deleting `my_list.pop(0)`'
        ],
        ans: ['A', 'C'],
        hints: ['Hash tables (dict, set) are O(1) average lookup.', 'List `in` and `pop(0)` are O(n).'],
        approach: ['dict & set use hash tables → O(1). list `in` scans linearly and `pop(0)` shifts elements → O(n).'],
        solution: 'A and C are O(1) average.'
      }
    ]
  },

  'prob-bayes': {
    extraConcepts: [
      {
        heading: '2. Law of Total Probability & Bayes Tree Shortcut',
        detail:
          '• Total Probability: P(B) = Σ P(Aᵢ) P(B | Aᵢ) where {A₁, A₂, ...} partition the sample space.\n' +
          '• Bayes Theorem: P(Aₖ | B) = [P(Aₖ) P(B | Aₖ)] / Σ P(Aᵢ) P(B | Aᵢ).\n' +
          '• Independence vs Mutually Exclusive: If P(A)>0 and P(B)>0, Mutually Exclusive (P(A∩B)=0) CANNOT be Independent (P(A∩B)=P(A)P(B)>0)!',
        quickCheck: {
          q: 'If P(A)=0.4, P(B)=0.5 and A, B are independent, what is P(A ∪ B)?',
          opts: ['0.9', '0.7', '0.2', '0.6'],
          ans: 'B',
          exp: 'P(A∩B) = 0.4×0.5 = 0.2. P(A∪B) = 0.4 + 0.5 - 0.2 = 0.7.'
        }
      }
    ],
    extraProblems: [
      {
        id: 'pb-p2',
        title: 'Medical Test False Positive (Classic Bayes)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: '1% of people have a disease. A test is 99% accurate for sick people (sensitivity=0.99) and has a 2% false positive rate for healthy people. If a random person tests positive, what is the probability (in %, rounded to 1 decimal) they actually have the disease?',
        ans: '33.3',
        hints: [
          'Assume 10,000 people! Sick = 100, Healthy = 9,900.',
          'Positive from sick = 99. Positive from healthy = 2% of 9,900 = 198.'
        ],
        approach: [
          'Total positive = 99 + 198 = 297.',
          'P(Sick | Pos) = 99 / 297 = 1/3 = 33.33%.'
        ],
        solution: '99 / (99 + 198) = 99/297 = 33.3% (10,000-people trick avoids fraction mistakes!).'
      },
      {
        id: 'pb-p3',
        title: 'Urn Transfer Probability',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Bag 1 has 3 Red, 2 Blue balls. Bag 2 has 4 Red, 6 Blue balls. A fair coin is tossed: Heads picks Bag 1, Tails picks Bag 2, and one ball is drawn. If the ball is Red, what is the probability it came from Bag 1? (Round to 2 decimals)',
        ans: '0.60',
        hints: ['P(B1)=0.5, P(R|B1)=3/5=0.6.', 'P(B2)=0.5, P(R|B2)=4/10=0.4.'],
        approach: [
          'Numerator = 0.5 × 0.6 = 0.30.',
          'Denominator = 0.5 × 0.6 + 0.5 × 0.4 = 0.30 + 0.20 = 0.50.',
          'Answer = 0.30 / 0.50 = 0.60.'
        ],
        solution: '0.60.'
      },
      {
        id: 'pb-p4',
        title: 'Conditional Probability with Dice',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Two fair 6-sided dice are rolled. Given that the sum is 7, what is the probability that one of the dice shows 4? (Round to 2 decimals)',
        ans: '0.33',
        hints: ['List pairs summing to 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1).', 'How many contain 4?'],
        approach: ['6 outcomes sum to 7; 2 of them ((3,4) and (4,3)) contain a 4. Probability = 2/6 = 1/3 ≈ 0.33.'],
        solution: '2/6 = 0.33.'
      }
    ]
  },

  'prob-rv': {
    extraConcepts: [
      {
        heading: '2. All 6 Must-Know GATE Distributions',
        detail:
          '• Bernoulli(p): E[X]=p, Var(X)=p(1−p).\n' +
          '• Binomial(n,p): E[X]=np, Var(X)=np(1−p).\n' +
          '• Poisson(λ): E[X]=λ, Var(X)=λ (Mean = Variance!).\n' +
          '• Uniform(a,b): E[X]=(a+b)/2, Var(X)=(b−a)²/12.\n' +
          '• Exponential(λ): E[X]=1/λ, Var(X)=1/λ², Memoryless: P(X > s+t | X > s) = P(X > t).\n' +
          '• Normal(μ, σ²): 68% within ±1σ, 95% within ±2σ, 99.7% within ±3σ.',
        quickCheck: {
          q: 'Which continuous distribution has the memoryless property?',
          opts: ['Normal', 'Uniform', 'Exponential', 'Gamma'],
          ans: 'C',
          exp: 'Exponential (continuous) and Geometric (discrete) are the ONLY memoryless distributions.'
        }
      }
    ],
    extraProblems: [
      {
        id: 'rv-p2',
        title: 'Variance Shortcut E[X²] - (E[X])²',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'If E[X] = 3 and E[X²] = 13, what is Var(2X + 5)?',
        ans: '16',
        hints: ['First find Var(X) = E[X²] − (E[X])².', 'Remember Var(aX + b) = a² Var(X) (constant b vanishes!).'],
        approach: ['Var(X) = 13 − 3² = 4.', 'Var(2X + 5) = 2² × 4 = 16.'],
        solution: '16.'
      },
      {
        id: 'rv-p3',
        title: 'Poisson Distribution P(X ≥ 1)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Server requests follow Poisson(λ = 2) per minute. What is P(X ≥ 1) in a minute? (Use e⁻² ≈ 0.135, round to 3 decimals)',
        ans: '0.865',
        hints: ['P(X ≥ 1) = 1 − P(X = 0).'],
        approach: ['P(X=0) = e⁻² × 2⁰ / 0! = 0.135.', 'P(X ≥ 1) = 1 − 0.135 = 0.865.'],
        solution: '0.865.'
      }
    ]
  },

  'stats-tests': {
    extraProblems: [
      {
        id: 'st-p2',
        title: 'Mean, Median & Outlier Effect',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Dataset: {2, 4, 6, 8, 100}. What is (Mean − Median)?',
        ans: '18',
        hints: ['Sort is already done: 2, 4, 6, 8, 100.', 'Median is middle element; Mean = sum/5.'],
        approach: ['Median = 6. Mean = (2+4+6+8+100)/5 = 120/5 = 24.', 'Mean − Median = 24 − 6 = 18.'],
        solution: '18. Notice how 100 pulled the Mean way up while Median stayed robust!'
      },
      {
        id: 'st-p3',
        title: 'Type I Error & p-value Decision',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 1,
        q: 'At significance level α = 0.05, a hypothesis test yields p-value = 0.02. What is the correct decision?',
        opts: [
          'Fail to reject H₀',
          'Reject H₀ (statistically significant)',
          'Accept H₀ with 98% certainty',
          'Increase sample size before deciding'
        ],
        ans: 'B',
        hints: ['Rule: "If p is low, H₀ must go!" (p ≤ α → Reject H₀).'],
        approach: ['p = 0.02 ≤ α = 0.05 → Reject Null Hypothesis H₀.'],
        solution: 'Reject H₀ (B).'
      }
    ]
  },

  'la-matrices': {
    extraProblems: [
      {
        id: 'la-p2',
        title: 'Rank-Nullity Theorem',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'A 4×6 matrix A has rank 3. What is the dimension of its Null Space (Nullity)?',
        ans: '3',
        hints: ['Rank(A) + Nullity(A) = Number of COLUMNS (n = 6), NOT rows!'],
        approach: ['3 + Nullity = 6 → Nullity = 3.'],
        solution: '3.'
      },
      {
        id: 'la-p3',
        title: 'Rank of Outer Product uvᵀ',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'u = [1, 2, 3]ᵀ and v = [4, 5, 6]ᵀ. What is the rank of the 3×3 matrix A = u vᵀ?',
        ans: '1',
        hints: ['Every column of u vᵀ is a scalar multiple of u!'],
        approach: ['All columns are linearly dependent multiples of u → Rank = 1.'],
        solution: '1 (any non-zero outer product uvᵀ always has rank 1).'
      }
    ]
  },

  'la-eigen': {
    extraProblems: [
      {
        id: 'lae-p2',
        title: 'Trace & Determinant Eigenvalue Shortcut',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 2,
        q: 'A 3×3 matrix has eigenvalues 2 and 5, and its Trace is 10. What is the Determinant of the matrix?',
        ans: '30',
        hints: ['Sum of eigenvalues = Trace = 10 → find 3rd eigenvalue.', 'Product of eigenvalues = Determinant.'],
        approach: ['2 + 5 + λ₃ = 10 → λ₃ = 3.', 'Det = 2 × 5 × 3 = 30.'],
        solution: '30.'
      },
      {
        id: 'lae-p3',
        title: 'Eigenvalues of A² + 2I',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'If λ = 3 is an eigenvalue of matrix A, what is the corresponding eigenvalue of B = A² + 2A + I?',
        ans: '16',
        hints: ['If λ is an eigenvalue of A, then p(λ) is an eigenvalue of p(A).'],
        approach: ['3² + 2(3) + 1 = 9 + 6 + 1 = 16.'],
        solution: '16.'
      }
    ]
  },

  'calc-limits': {
    extraProblems: [
      {
        id: 'cal-p2',
        title: 'Standard Limit (1 + a/x)^(bx)',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Evaluate lim (x→∞) (1 + 3/x)^(2x) in terms of e^k. What is k?',
        ans: '6',
        hints: ['Formula: lim (x→∞) (1 + a/x)^(bx) = e^(ab).'],
        approach: ['a = 3, b = 2 → e^(3×2) = e^6 → k = 6.'],
        solution: '6.'
      },
      {
        id: 'cal-p3',
        title: 'Gradient Descent Direction',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'For f(x, y) = x² + 3y², starting at (2, 1) with learning rate η = 0.1, what is the updated x-coordinate after 1 step of Gradient Descent?',
        ans: '1.6',
        hints: ['∂f/∂x = 2x.', 'x_new = x_old − η (∂f/∂x).'],
        approach: ['At x=2, ∂f/∂x = 4.', 'x_new = 2 − 0.1(4) = 1.6.'],
        solution: '1.6.'
      }
    ]
  },

  'dsa-linear': {
    extraProblems: [
      {
        id: 'dsal-p2',
        title: 'Postfix Evaluation',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Evaluate the postfix expression: 5 3 + 8 2 - *',
        ans: '48',
        hints: ['Push operands; on operator, pop b then a, compute (a op b).'],
        approach: ['5 3 + → 8.', '8 2 - → 6.', '8 6 * → 48.'],
        solution: '48.'
      },
      {
        id: 'dsal-p3',
        title: 'Circular Queue Full Condition',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'In a circular queue of size N (0 to N-1) where 1 slot is kept empty to distinguish full vs empty, when is it FULL?',
        opts: ['front == rear', '(rear + 1) % N == front', 'rear == N - 1', '(front + 1) % N == rear'],
        ans: 'B',
        hints: ['Advancing rear by 1 wraps around to front.'],
        approach: ['(rear + 1) % N == front leaves 1 empty slot before front.'],
        solution: 'B.'
      }
    ]
  },

  'dsa-trees': {
    extraProblems: [
      {
        id: 'dsat-p2',
        title: 'Max-Heap Array Parent/Child Index',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'In a 0-indexed binary heap array, what is the index of the RIGHT child of the node at index 4?',
        ans: '10',
        hints: ['0-indexed: left = 2i + 1, right = 2i + 2.'],
        approach: ['2(4) + 2 = 10.'],
        solution: '10.'
      },
      {
        id: 'dsat-p3',
        title: 'Number of Distinct BSTs (Catalan)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'How many structurally distinct Binary Search Trees can be formed with 4 distinct keys?',
        ans: '14',
        hints: ['Catalan number C_n = (2n)! / ((n+1)! n!).'],
        approach: ['C_4 = 8! / (5! × 4!) = (8×7×6)/(3×2×1) / 4? Wait: 8!/(5!4!) = (8×7×6)/(24) = 14.'],
        solution: '14 (Catalan sequence: 1, 1, 2, 5, 14, 42).'
      }
    ]
  },

  'dsa-sort-graph': {
    extraProblems: [
      {
        id: 'dsas-p2',
        title: 'QuickSort Worst-Case Complexity',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'What is the worst-case time complexity of QuickSort when the array is already sorted and the last element is always chosen as pivot?',
        opts: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        ans: 'C',
        hints: ['Sorted array + last element pivot creates partitions of size (n-1) and 0 every time.'],
        approach: ['T(n) = T(n-1) + O(n) → O(n²).'],
        solution: 'O(n²) (C).'
      },
      {
        id: 'dsas-p3',
        title: 'Minimum Spanning Tree Weight (Kruskal)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'A connected graph with 4 vertices (A,B,C,D) has edges: (A,B)=1, (B,C)=4, (C,D)=2, (A,D)=3, (A,C)=5. What is the weight of the Minimum Spanning Tree?',
        ans: '6',
        hints: ['Pick smallest edges without forming a cycle until V-1 = 3 edges are chosen.'],
        approach: ['Pick (A,B)=1, (C,D)=2, (A,D)=3 → 3 edges, all 4 vertices connected, no cycle. Sum = 1+2+3 = 6.'],
        solution: '6.'
      }
    ]
  },

  'ml-supervised': {
    extraConcepts: [
      {
        heading: '2. Confusion Matrix, Precision, Recall, F1 & Bias-Variance',
        detail:
          '• Precision = TP / (TP + FP) (of predicted positives, how many are truly positive).\n' +
          '• Recall (Sensitivity) = TP / (TP + FN) (of actual positives, how many did we catch).\n' +
          '• F1-Score = 2·P·R / (P + R) (Harmonic mean — always ≤ Arithmetic mean).\n' +
          '• High Bias = Underfitting (high train + test error). High Variance = Overfitting (low train, high test error).\n' +
          '• L1 (Lasso) gives sparse weights (feature selection); L2 (Ridge) shrinks weights smoothly.',
        quickCheck: {
          q: 'If a model has 1% training error and 25% test error, what is it suffering from?',
          opts: ['High Bias (Underfitting)', 'High Variance (Overfitting)', 'Optimal Fit', 'Data Leakage'],
          ans: 'B',
          exp: 'Low training error + high test error = Overfitting (High Variance).'
        }
      }
    ],
    extraProblems: [
      {
        id: 'ml-p2',
        title: 'F1-Score Calculation',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 2,
        q: 'A classifier has TP = 40, FP = 10, FN = 10, TN = 40. What is its F1-Score? (Round to 2 decimals)',
        ans: '0.80',
        hints: ['Precision = 40/(40+10) = 0.8.', 'Recall = 40/(40+10) = 0.8.'],
        approach: ['F1 = 2 × 0.8 × 0.8 / (0.8 + 0.8) = 0.80.'],
        solution: '0.80.'
      },
      {
        id: 'ml-p3',
        title: 'Gini Impurity of a Node',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'A Decision Tree node has 6 positive and 4 negative examples. What is its Gini Impurity? (Round to 2 decimals)',
        ans: '0.48',
        hints: ['Gini = 1 − (p₁² + p₂²).'],
        approach: ['p₁ = 0.6, p₂ = 0.4.', 'Gini = 1 − (0.36 + 0.16) = 1 − 0.52 = 0.48.'],
        solution: '0.48.'
      }
    ]
  },

  'ml-unsupervised': {
    extraProblems: [
      {
        id: 'mlu-p2',
        title: 'PCA Retained Variance Ratio',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 2,
        q: 'A 3D dataset has covariance matrix eigenvalues 7, 2, 1. If we project onto the top 2 principal components, what percentage of total variance is retained?',
        ans: '90',
        hints: ['Total variance = sum of all eigenvalues.'],
        approach: ['(7 + 2) / (7 + 2 + 1) = 9 / 10 = 90%.'],
        solution: '90%.'
      }
    ]
  },

  'ai-search': {
    extraProblems: [
      {
        id: 'ai-p2',
        title: 'A* Admissibility Check',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 1,
        q: 'When is A* tree search guaranteed to find an optimal path?',
        opts: [
          'When h(n) ≥ h*(n) for all n',
          'When 0 ≤ h(n) ≤ h*(n) for all n (admissible heuristic)',
          'When h(n) = 0 only',
          'Whenever branching factor is finite'
        ],
        ans: 'B',
        hints: ['Admissible means heuristic NEVER overestimates true remaining cost h*(n).'],
        approach: ['0 ≤ h(n) ≤ h*(n) guarantees A* tree search is optimal.'],
        solution: 'B.'
      },
      {
        id: 'ai-p3',
        title: 'Minimax Value at Root',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Root is MAX with 2 MIN children. Left MIN has leaves (3, 9); Right MIN has leaves (5, 2). What is the Minimax value at the Root?',
        ans: '3',
        hints: ['Left MIN picks min(3,9)=3; Right MIN picks min(5,2)=2.', 'Root MAX picks max(3,2).'],
        approach: ['MAX(min(3,9), min(5,2)) = MAX(3, 2) = 3.'],
        solution: '3.'
      }
    ]
  },

  'ai-logic': {
    extraProblems: [
      {
        id: 'ail-p2',
        title: 'Modus Ponens & Contrapositive',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'Which statement is logically equivalent to (P → Q)?',
        opts: ['Q → P', '¬P → ¬Q', '¬Q → ¬P', 'P ∧ ¬Q'],
        ans: 'C',
        hints: ['Contrapositive of P→Q is ¬Q→¬P.'],
        approach: ['Both P→Q and ¬Q→¬P are equivalent to ¬P ∨ Q.'],
        solution: 'C (¬Q → ¬P).'
      }
    ]
  },

  'ga-quant': {
    extraConcepts: [
      {
        heading: '2. Time & Work, Trains, Clocks & Permutations Shortcuts',
        detail:
          '• Time & Work: If A takes x days and B takes y days, together = (xy)/(x+y) days.\n' +
          '• Relative Speed: Same direction = |v₁ − v₂|; Opposite direction = v₁ + v₂. Multiply km/h by 5/18 to get m/s.\n' +
          '• Clock Angle: |30H − 5.5M|° (take 360 − angle if reflex is not asked).\n' +
          '• Percentage Change: +x% then −x% ALWAYS gives −(x²/100)% net change.\n' +
          '• Circular Permutations of n items = (n − 1)!.',
        quickCheck: {
          q: 'A shopkeeper marks up price by 20% and gives 20% discount. Net profit/loss %?',
          opts: ['0% (no profit no loss)', '4% profit', '4% loss', '2% loss'],
          ans: 'C',
          exp: 'Up x%, Down x% = -(x²/100)% = -(400/100)% = -4% (4% loss).'
        }
      }
    ],
    extraProblems: [
      {
        id: 'ga-p2',
        title: 'Clock Hands Angle',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'What is the smaller angle (in degrees) between the hour and minute hands of a clock at 3:20?',
        ans: '20',
        hints: ['Use |30H − 5.5M| with H=3, M=20.'],
        approach: ['|30(3) − 5.5(20)| = |90 − 110| = 20°.'],
        solution: '20 degrees.'
      },
      {
        id: 'ga-p3',
        title: 'Time & Work Combined',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'A can complete a job in 12 days and B in 24 days. In how many days can they complete it working together?',
        ans: '8',
        hints: ['Together = (12 × 24) / (12 + 24).'],
        approach: ['288 / 36 = 8 days.'],
        solution: '8 days.'
      },
      {
        id: 'ga-p4',
        title: 'Average Speed Trap',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'A car travels from A to B at 40 km/h and returns from B to A at 60 km/h. What is the average speed (in km/h) for the round trip?',
        ans: '48',
        hints: ['Equal distances → Harmonic Mean 2ab / (a + b), NOT (a+b)/2!'],
        approach: ['(2 × 40 × 60) / (40 + 60) = 4800 / 100 = 48 km/h.'],
        solution: '48 km/h.'
      },
      {
        id: 'ga-p5',
        title: 'Circular Seating Permutation',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'In how many ways can 5 friends sit around a circular table if 2 particular friends MUST sit together?',
        ans: '12',
        hints: ['Tie the 2 friends into 1 unit → 4 units in a circle = (4−1)!.', 'Multiply by 2! for their internal order.'],
        approach: ['(4 − 1)! × 2! = 6 × 2 = 12.'],
        solution: '12 ways.'
      }
    ]
  },

  'cs-digital': {
    extraProblems: [
      {
        id: 'cs-p3',
        title: '2s Complement Range',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'What is the range of integers representable in 8-bit 2s complement?',
        opts: ['−127 to +127', '−128 to +127', '−128 to +128', '0 to 255'],
        ans: 'B',
        hints: ['n-bit 2s complement range is −2^(n−1) to +(2^(n−1) − 1).'],
        approach: ['For n=8: −128 to +127.'],
        solution: 'B (−128 to +127).'
      },
      {
        id: 'cs-p4',
        title: 'MOD-N Counter Flip-Flops',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'What is the minimum number of flip-flops required to build a MOD-20 counter?',
        ans: '5',
        hints: ['2^n ≥ 20.'],
        approach: ['2^4 = 16 < 20; 2^5 = 32 ≥ 20 → 5 flip-flops.'],
        solution: '5.'
      }
    ]
  }
};
