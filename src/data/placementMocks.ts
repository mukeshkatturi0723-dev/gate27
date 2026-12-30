import { MockTest } from '../types';

export const PLACEMENT_MOCK_OAS: MockTest[] = [
  {
    id: 'oa-1-service-foundation',
    title: 'OA 1: Service & Analyst Foundation (TCS / Infosys / Deloitte)',
    subtitle: 'Aptitude + Python/Java Basics + SQL Fundamentals • 60 Min',
    paper: 'BOTH',
    difficulty: 'Foundation',
    durationMin: 60,
    questions: [
      {
        n: 1,
        sec: 'GA',
        type: 'NAT',
        m: 1,
        q: 'A train 150m long passes a pole in 15 seconds. What is its speed in km/hr?',
        ans: '36',
        sol: 'Speed = 150/15 = 10 m/s. Convert to km/hr: 10 × 18/5 = 36 km/hr.'
      },
      {
        n: 2,
        sec: 'Coding',
        type: 'MCQ',
        m: 1,
        q: 'What is the output of Python: `a = [1, 2]; b = a; b.append(3); print(len(a))`?',
        opts: ['2', '3', 'Error', '1'],
        ans: 'B',
        sol: '`b = a` copies the reference, not the list. Appending to `b` mutates `a` as well → len(a) = 3.'
      },
      {
        n: 3,
        sec: 'SQL',
        type: 'MCQ',
        m: 1,
        q: 'Which SQL clause filters groups AFTER `GROUP BY` aggregation?',
        opts: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
        ans: 'B',
        sol: 'WHERE filters individual rows before grouping; HAVING filters aggregated groups.'
      },
      {
        n: 4,
        sec: 'Coding',
        type: 'MCQ',
        m: 2,
        q: 'Time complexity to check if an element exists in a Python `set` of n elements (average case)?',
        opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        ans: 'A',
        sol: 'Python sets use hash tables, giving O(1) average lookup.'
      },
      {
        n: 5,
        sec: 'SQL',
        type: 'MCQ',
        m: 2,
        q: 'Which join returns all rows from the left table and matched rows from the right table (NULL if no match)?',
        opts: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'CROSS JOIN'],
        ans: 'B',
        sol: 'LEFT JOIN preserves all rows from the left table.'
      }
    ]
  },
  {
    id: 'oa-2-sde-product',
    title: 'OA 2: SDE Product Round (Amazon / Flipkart / Oracle)',
    subtitle: 'DSA Patterns + OOP + DBMS/OS/CN • 75 Min',
    paper: 'CS',
    difficulty: 'Product SDE',
    durationMin: 75,
    questions: [
      {
        n: 1,
        sec: 'DSA',
        type: 'MCQ',
        m: 2,
        q: 'Which algorithm detects a cycle in a directed graph in O(V + E) using in-degrees?',
        opts: ["Dijkstra's Algorithm", "Kahn's Topological Sort (BFS)", "Prim's MST", 'Binary Search'],
        ans: 'B',
        sol: "If Kahn's algorithm processes fewer than V vertices, a directed cycle exists."
      },
      {
        n: 2,
        sec: 'DSA',
        type: 'MCQ',
        m: 2,
        q: 'Optimal time complexity of Longest Increasing Subsequence (LIS) using binary search on tails[]?',
        opts: ['O(n²)', 'O(n log n)', 'O(n)', 'O(2^n)'],
        ans: 'B',
        sol: 'Each of the n elements performs a binary search on tails[], taking O(n log n).'
      },
      {
        n: 3,
        sec: 'DBMS',
        type: 'MCQ',
        m: 1,
        q: 'A composite index is created on `(department, salary)`. Which query CANNOT efficiently use this index?',
        opts: [
          'WHERE department = "AI"',
          'WHERE department = "AI" AND salary > 50000',
          'WHERE salary > 50000',
          'ORDER BY department, salary'
        ],
        ans: 'C',
        sol: 'Leftmost-prefix rule: filtering only on `salary` skips the leading `department` column.'
      },
      {
        n: 4,
        sec: 'OS',
        type: 'MCQ',
        m: 1,
        q: 'Which of the following is NOT one of the 4 Coffman conditions for Deadlock?',
        opts: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'],
        ans: 'C',
        sol: 'The 4th condition is NO Preemption (not Preemption).'
      },
      {
        n: 5,
        sec: 'System Design',
        type: 'MCQ',
        m: 2,
        q: 'In the Cache-Aside pattern, what happens on a Cache Miss?',
        opts: [
          'Return 404 immediately',
          'Read from DB, populate Redis cache with TTL, and return data',
          'Delete the database row',
          'Restart the load balancer'
        ],
        ans: 'B',
        sol: 'Cache-Aside lazily loads from DB into cache on a miss.'
      }
    ]
  },
  {
    id: 'oa-3-ai-engineer',
    title: 'OA 3: AI Engineer Round (ML + NLP + RAG/Transformers)',
    subtitle: 'SMOTE, XGBoost, TF-IDF, Attention & FastAPI • 75 Min',
    paper: 'DA',
    difficulty: 'AI Engineer',
    durationMin: 75,
    questions: [
      {
        n: 1,
        sec: 'ML',
        type: 'MCQ',
        m: 2,
        q: 'In Customer Churn Prediction (95% non-churn, 5% churn), which metric best evaluates minority-class detection?',
        opts: ['Raw Accuracy', 'Precision-Recall AUC (PR-AUC)', 'Mean Absolute Error', 'R-squared'],
        ans: 'B',
        sol: 'PR-AUC focuses directly on Precision & Recall of the rare positive class.'
      },
      {
        n: 2,
        sec: 'NLP',
        type: 'NAT',
        m: 1,
        q: 'Dot product of two unit-normalized embedding vectors is 0.85. What is their Cosine Similarity?',
        ans: '0.85',
        sol: 'When ||A|| = ||B|| = 1, Cosine Similarity = A · B = 0.85.'
      },
      {
        n: 3,
        sec: 'GenAI',
        type: 'MCQ',
        m: 2,
        q: 'In RAGAS evaluation, what does "Faithfulness" measure?',
        opts: [
          'How fast the vector database responds',
          'Whether all claims in the generated answer are supported by the retrieved context',
          'Number of tokens in the prompt',
          'Whether the user clicked thumbs up'
        ],
        ans: 'B',
        sol: 'Faithfulness measures factual grounding of the LLM output in retrieved chunks (low hallucination).'
      },
      {
        n: 4,
        sec: 'Serving',
        type: 'MCQ',
        m: 1,
        q: 'Which Python web framework natively supports `async def` endpoints and automatic Pydantic OpenAPI docs?',
        opts: ['FastAPI', 'Flask 1.0', 'Tkinter', 'BeautifulSoup'],
        ans: 'A',
        sol: 'FastAPI is built on Starlette + Pydantic for async APIs and automatic OpenAPI schemas.'
      }
    ]
  },
  {
    id: 'oa-4-data-analytics-ai',
    title: 'OA 4: Data Analytics with AI Round (SQL + Pandas + A/B + BI)',
    subtitle: 'Window Functions, Hypothesis Testing, Power BI & Text-to-SQL • 60 Min',
    paper: 'DA',
    difficulty: 'Data & AI',
    durationMin: 60,
    questions: [
      {
        n: 1,
        sec: 'SQL',
        type: 'MCQ',
        m: 2,
        q: 'Which Window Function ranks rows [100, 100, 90] as 1, 1, 2?',
        opts: ['ROW_NUMBER()', 'RANK()', 'DENSE_RANK()', 'NTILE(3)'],
        ans: 'C',
        sol: 'DENSE_RANK() assigns consecutive ranks without gaps after ties.'
      },
      {
        n: 2,
        sec: 'Stats',
        type: 'MCQ',
        m: 2,
        q: 'In an A/B test, α = 0.05 and p-value = 0.012. What is the correct conclusion?',
        opts: [
          'Fail to reject H₀',
          'Reject H₀ — the difference is statistically significant at 5% level',
          'The treatment is guaranteed to fail in production',
          'Sample size was zero'
        ],
        ans: 'B',
        sol: 'Since p = 0.012 < α = 0.05, we reject the null hypothesis.'
      },
      {
        n: 3,
        sec: 'BI',
        type: 'MCQ',
        m: 1,
        q: 'In Power BI data modeling, which schema is best practice for fast DAX and clean filter propagation?',
        opts: ['Single flat 200-column table', 'Star Schema (Fact + Dimension tables)', 'Circular many-to-many graph', 'Unlinked CSVs'],
        ans: 'B',
        sol: 'Star Schema with 1-to-many single-direction filters is the Power BI gold standard.'
      }
    ]
  }
];
