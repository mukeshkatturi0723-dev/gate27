import { MockTest } from "../types";

export const DA_MOCKS: MockTest[] = [
  {
    "id": "mock1",
    "title": "DA Mock Test 1 (Baseline)",
    "subtitle": "Vol 10 Part A • 65 Questions • 100 Marks • 180 Min",
    "difficulty": "Foundation",
    "questions": [
      {
        "n": 1,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "Choose the correct word: Neither of the two answers ___ correct.",
        "opts": [
          "were",
          "have been",
          "are",
          "is"
        ],
        "ans": "D",
        "sol": "'Neither of' takes a singular verb in formal grammar."
      },
      {
        "n": 2,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "Pen is to Write as Knife is to ___.",
        "opts": [
          "Kitchen",
          "Sharp",
          "Steel",
          "Cut"
        ],
        "ans": "D",
        "sol": "Tool and its use."
      },
      {
        "n": 3,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "Find the next term: 3, 8, 15, 24, 35, ___",
        "ans": "48",
        "sol": "Differences 5, 7, 9, 11, then 13. 35 + 13 = 48."
      },
      {
        "n": 4,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "A price rises by 20% and then falls by 20%. The net change is",
        "opts": [
          "no change",
          "4% decrease",
          "4% increase",
          "2% decrease"
        ],
        "ans": "B",
        "sol": "1.2 × 0.8 = 0.96 (-4%)."
      },
      {
        "n": 5,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "The average of 5 numbers is 18. One number is removed and the average becomes 16. What was removed?",
        "ans": "26",
        "sol": "5×18 - 4×16 = 90 - 64 = 26."
      },
      {
        "n": 6,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "A does a job in 12 days and B in 6 days. Working together, how many days do they need?",
        "ans": "4",
        "sol": "1/12 + 1/6 = 1/4 → 4 days."
      },
      {
        "n": 7,
        "sec": "GA",
        "type": "MCQ",
        "m": 2,
        "q": "All roses are flowers. Some flowers fade quickly. Which conclusion must follow?",
        "opts": [
          "All flowers are roses",
          "Some roses fade quickly",
          "None of these must follow",
          "No rose fades quickly"
        ],
        "ans": "C",
        "sol": "The fast-fading flowers need not include any rose."
      },
      {
        "n": 8,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "How many distinct arrangements are there of the letters of LEVEL?",
        "ans": "30",
        "sol": "5!/(2! 2!) = 30."
      },
      {
        "n": 9,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "A train 150 m long moving at 54 km/h crosses a 300 m platform. Time in seconds?",
        "ans": "30",
        "sol": "54 km/h = 15 m/s. (150+300)/15 = 30 s."
      },
      {
        "n": 10,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Two fair dice are thrown. In how many of the 36 outcomes is the sum a prime number?",
        "ans": "15",
        "sol": "Sums 2,3,5,7,11 occur 1+2+4+6+2 = 15 times."
      },
      {
        "n": 11,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "P(A)=0.5, P(B)=0.4, A and B independent. P(A or B)?",
        "ans": "0.7",
        "sol": "0.5 + 0.4 - 0.2 = 0.7."
      },
      {
        "n": 12,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "For X ~ Poisson(4), the variance is",
        "opts": [
          "4",
          "16",
          "0.25",
          "2"
        ],
        "ans": "A",
        "sol": "Mean and variance both equal λ = 4."
      },
      {
        "n": 13,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "X is uniform on [2, 8]. Find Var(X).",
        "ans": "3",
        "sol": "(8-2)²/12 = 36/12 = 3."
      },
      {
        "n": 14,
        "sec": "DA",
        "type": "MSQ",
        "m": 1,
        "q": "Which statements are always true?",
        "opts": [
          "Cov(X,X) = Var(X)",
          "Mutually exclusive events with non-zero probability are independent",
          "Var(aX+b) = a^2 Var(X)",
          "If A and B are independent, so are A and not-B"
        ],
        "ans": [
          "A",
          "C",
          "D"
        ],
        "sol": "Exclusive events with P>0 give P(A∩B)=0 ≠ P(A)P(B)."
      },
      {
        "n": 15,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Determinant of [[2,1],[1,3]]?",
        "ans": "5",
        "sol": "2×3 - 1×1 = 5."
      },
      {
        "n": 16,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "A 4 x 6 matrix has rank 3. Its nullity is",
        "ans": "3",
        "sol": "rank + nullity = columns → 6 - 3 = 3."
      },
      {
        "n": 17,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "If P^2 = P (idempotent), each eigenvalue of P is",
        "opts": [
          "any real number",
          "1 or -1",
          "0 or 1",
          "only 1"
        ],
        "ans": "C",
        "sol": "λ² = λ → 0 or 1."
      },
      {
        "n": 18,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "f(x) = x^2 - 6x + 11. Minimum value?",
        "ans": "2",
        "sol": "f = (x-3)² + 2 → min 2."
      },
      {
        "n": 19,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Limit of (sin 3x)/x as x tends to 0?",
        "ans": "3",
        "sol": "sin 3x behaves as 3x."
      },
      {
        "n": 20,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Output of print([x*x for x in range(5) if x % 2])",
        "opts": [
          "[1, 9, 25]",
          "[1, 9]",
          "[0, 4, 16]",
          "[1, 4, 9]"
        ],
        "ans": "B",
        "sol": "Odd x in 0..4 are 1 and 3 → [1, 9]."
      },
      {
        "n": 21,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Worst-case comparisons in binary search on n sorted items grow as",
        "opts": [
          "log n",
          "1",
          "n log n",
          "n"
        ],
        "ans": "A",
        "sol": "Range halves each step."
      },
      {
        "n": 22,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Push 1, 2, 3; pop; push 4; pop; pop. Which value is popped last?",
        "ans": "2",
        "sol": "Pops give 3, 4, 2."
      },
      {
        "n": 23,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "A binary tree has 10 nodes with two children. How many leaves?",
        "ans": "11",
        "sol": "Leaves = two-child nodes + 1 = 11."
      },
      {
        "n": 24,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which sort is stable in its usual form?",
        "opts": [
          "Heap sort",
          "Selection sort",
          "Merge sort",
          "In-place quicksort"
        ],
        "ans": "C",
        "sol": "Merge sort keeps equal keys in order."
      },
      {
        "n": 25,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Edges in a tree with 25 vertices?",
        "ans": "24",
        "sol": "n - 1 = 24."
      },
      {
        "n": 26,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which SQL clause filters groups?",
        "opts": [
          "ORDER BY",
          "HAVING",
          "WHERE",
          "DISTINCT"
        ],
        "ans": "B",
        "sol": "WHERE filters rows; HAVING filters groups."
      },
      {
        "n": 27,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "R(A,B,C,D) has the single candidate key AB. Number of superkeys?",
        "ans": "4",
        "sol": "AB plus any subset of CD: 2² = 4."
      },
      {
        "n": 28,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which measure is holistic?",
        "opts": [
          "Median",
          "Average",
          "Sum",
          "Count"
        ],
        "ans": "A",
        "sol": "No fixed-size partial summary gives the median."
      },
      {
        "n": 29,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Min-max scale 45 from [20, 120] to [0, 1].",
        "ans": "0.25",
        "sol": "25/100 = 0.25."
      },
      {
        "n": 30,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "In k-NN, increasing k usually",
        "opts": [
          "lowers bias and raises variance",
          "raises both",
          "changes neither",
          "raises bias and lowers variance"
        ],
        "ans": "D",
        "sol": "More neighbours give a smoother boundary."
      },
      {
        "n": 31,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "How many models are trained in leave-one-out cross-validation on 80 samples?",
        "ans": "80",
        "sol": "One per held-out sample."
      },
      {
        "n": 32,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Ridge regression adds which penalty?",
        "opts": [
          "Sum of squared weights",
          "No penalty",
          "Sum of absolute weights",
          "Number of non-zero weights"
        ],
        "ans": "A",
        "sol": "L2 penalty."
      },
      {
        "n": 33,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "A linear SVM with hard margin chooses the separating hyperplane with",
        "opts": [
          "zero weight vector",
          "most support vectors",
          "minimum margin",
          "maximum margin"
        ],
        "ans": "D",
        "sol": "Maximises 2/||w||."
      },
      {
        "n": 34,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which search is complete and optimal when all step costs are equal?",
        "opts": [
          "Depth-first",
          "Breadth-first",
          "Greedy best-first",
          "Hill climbing"
        ],
        "ans": "B",
        "sol": "BFS finds the shallowest goal."
      },
      {
        "n": 35,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "P -> Q is logically equivalent to",
        "opts": [
          "P and Q",
          "(not P) or Q",
          "(not Q) -> P",
          "P or (not Q)"
        ],
        "ans": "B",
        "sol": "Material implication."
      },
      {
        "n": 36,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Disease prevalence 1%. Test sensitivity 90%, false positive rate 9%. P(disease | positive), to 3 decimals?",
        "ans": "0.092",
        "sol": "0.009/(0.009 + 0.99×0.09) = 0.0917 ≈ 0.092."
      },
      {
        "n": 37,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Three fair coins. X = number of heads. E[X | X >= 1], to 2 decimals?",
        "ans": "1.71",
        "sol": "E[X]=1.5; P(X>=1)=7/8; 1.5/(7/8) = 12/7 ≈ 1.71."
      },
      {
        "n": 38,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "X exponential with rate 0.5. P(X > 4 | X > 2), to 3 decimals?",
        "ans": "0.368",
        "sol": "Memoryless: P(X>2) = e^-1 ≈ 0.368."
      },
      {
        "n": 39,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Sample of 64, mean 50, known SD 16. Upper end of the 95% confidence interval (z=1.96)?",
        "ans": "53.92",
        "sol": "SE = 16/8 = 2; 50 + 1.96×2 = 53.92."
      },
      {
        "n": 40,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "A fair die is rolled until the first six. Expected number of rolls?",
        "ans": "6",
        "sol": "Geometric: 1/p = 6."
      },
      {
        "n": 41,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Largest eigenvalue of [[4,1],[2,3]]?",
        "ans": "5",
        "sol": "λ² - 7λ + 10 = 0 → 5, 2."
      },
      {
        "n": 42,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Projection of b=(3,4) onto a=(1,0) has length",
        "ans": "3",
        "sol": "(a·b)/||a|| = 3."
      },
      {
        "n": 43,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "For A = [[1,2],[2,4]], which are true?",
        "opts": [
          "A is invertible",
          "0 is an eigenvalue",
          "5 is an eigenvalue",
          "rank is 1"
        ],
        "ans": [
          "B",
          "C",
          "D"
        ],
        "sol": "det = 0, trace = 5, rank = 1."
      },
      {
        "n": 44,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "A = [[3,0],[4,0]]. Largest singular value?",
        "ans": "5",
        "sol": "A^T A = [[25,0],[0,0]] → √25 = 5."
      },
      {
        "n": 45,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Maximum value of x e^(-x) for x >= 0, to 3 decimals?",
        "ans": "0.368",
        "sol": "At x=1, value 1/e ≈ 0.368."
      },
      {
        "n": 46,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Coefficient of x^3 in the Taylor series of e^(2x) at 0, to 3 decimals?",
        "ans": "1.333",
        "sol": "2³/3! = 8/6 = 1.333."
      },
      {
        "n": 47,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "What is the output?\ndef f(n):\n  return n if n < 2 else f(n-1) + f(n-2)\nprint(f(7))",
        "ans": "13",
        "sol": "Fibonacci: 0,1,1,2,3,5,8,13."
      },
      {
        "n": 48,
        "sec": "DA",
        "type": "MCQ",
        "m": 2,
        "q": "What is the output?\na = [[1], [2]]; b = a[:]; b[0].append(3); b.append([4]); print(a)",
        "opts": [
          "[[1, 3], [2], [4]]",
          "[[1], [2], [4]]",
          "[[1], [2]]",
          "[[1, 3], [2]]"
        ],
        "ans": "D",
        "sol": "Shallow copy: inner lists shared, outer list separate."
      },
      {
        "n": 49,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Number of comparisons made by insertion sort (ascending) on [4, 3, 2, 1]?",
        "ans": "6",
        "sol": "1 + 2 + 3 = 6."
      },
      {
        "n": 50,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Keys 10, 22, 31, 4, 15 go into a table of size 11 with h(k)=k mod 11 and linear probing. Slot of 15?",
        "ans": "5",
        "sol": "10→10, 22→0, 31→9, 4→4; 15 mod 11 = 4 is full, so 5."
      },
      {
        "n": 51,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Undirected edges with weights: AB 4, AC 1, CB 2, BD 5, CD 8. Shortest distance A to D?",
        "ans": "8",
        "sol": "A-C-B-D = 1 + 2 + 5 = 8."
      },
      {
        "n": 52,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "Which are true of quicksort and mergesort?",
        "opts": [
          "Quicksort is always stable",
          "Array mergesort usually needs O(n) extra space",
          "Quicksort worst case is O(n^2)",
          "Mergesort worst case is O(n log n)"
        ],
        "ans": [
          "B",
          "C",
          "D"
        ],
        "sol": "Partition swaps can reorder equal keys (not stable)."
      },
      {
        "n": 53,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Block size 1024 bytes, record 100 bytes, unspanned, 5000 records. Number of blocks?",
        "ans": "500",
        "sol": "10 records per block → 5000/10 = 500."
      },
      {
        "n": 54,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "R = {(1,x),(2,y),(3,z)} on (A,B); S = {(x,10),(x,20),(y,30)} on (B,C). Rows in natural join?",
        "ans": "3",
        "sol": "x matches twice, y once → 3."
      },
      {
        "n": 55,
        "sec": "DA",
        "type": "MCQ",
        "m": 2,
        "q": "R(A,B,C) with A -> B and B -> C. The highest normal form is",
        "opts": [
          "1NF",
          "2NF",
          "BCNF",
          "3NF"
        ],
        "ans": "B",
        "sol": "B -> C is transitive."
      },
      {
        "n": 56,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Dimensions: time has 3 levels, item 2, place 4 (excluding 'all'). Number of cuboids?",
        "ans": "60",
        "sol": "4 × 3 × 5 = 60."
      },
      {
        "n": 57,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Fit y = wx (no intercept) by least squares to (1,2), (2,3), (3,5). w to 2 decimals?",
        "ans": "1.64",
        "sol": "sum xy / sum x² = 23/14 ≈ 1.64."
      },
      {
        "n": 58,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Same data, ridge with loss sum (y-wx)^2 + 9w^2. Find w.",
        "ans": "1",
        "sol": "23 / (14 + 9) = 1."
      },
      {
        "n": 59,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Logistic regression: w=2, b=-4. For which x is P(y=1)=0.5?",
        "ans": "2",
        "sol": "2x - 4 = 0 → x = 2."
      },
      {
        "n": 60,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Confusion counts TP=40, FP=10, FN=20, TN=30. F1 score to 3 decimals?",
        "ans": "0.727",
        "sol": "Precision 0.8, recall 2/3, F1 = 80/110 = 0.727."
      },
      {
        "n": 61,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "A node has 4 positive and 4 negative samples. A split gives children (4,0) and (0,4). Information gain in bits?",
        "ans": "1",
        "sol": "Parent entropy 1, children 0 → gain 1."
      },
      {
        "n": 62,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "Which statements are true?",
        "opts": [
          "k-means can converge to a local optimum",
          "k-medoid centres need not be data points",
          "Single-linkage uses the closest pair between clusters",
          "PCA directions are eigenvectors of the covariance matrix"
        ],
        "ans": [
          "A",
          "C",
          "D"
        ],
        "sol": "A medoid is always a data point."
      },
      {
        "n": 63,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Minimax: MAX root has three MIN children with leaves (3,12,8), (2,4,6), (14,5,2). Root value?",
        "ans": "3",
        "sol": "Children give 3, 2, 2 → MAX = 3."
      },
      {
        "n": 64,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "For A* search, which are true?",
        "opts": [
          "An admissible heuristic never overestimates",
          "Tree search with an admissible heuristic is optimal (usual conditions)",
          "Every admissible heuristic is consistent",
          "With h = 0 it behaves like uniform-cost search"
        ],
        "ans": [
          "A",
          "B",
          "D"
        ],
        "sol": "Consistency is the stronger property."
      },
      {
        "n": 65,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Chain A -> B -> C, all binary. P(A=1)=0.5, P(B=1|A=1)=0.8, P(B=1|A=0)=0.2, P(C=1|B=1)=0.9, P(C=1|B=0)=0.3. P(C=1)?",
        "ans": "0.6",
        "sol": "P(B=1)=0.5. Then 0.5×0.9 + 0.5×0.3 = 0.6."
      }
    ],
    "paper": "DA",
    "durationMin": 180
  },
  {
    "id": "mock2",
    "title": "DA Mock Test 2",
    "subtitle": "Vol 10 Part A • 65 Questions • 100 Marks • 180 Min",
    "difficulty": "Foundation+",
    "questions": [
      {
        "n": 1,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "Choose the correct preposition: She is good ___ chess.",
        "opts": [
          "in",
          "on",
          "for",
          "at"
        ],
        "ans": "D",
        "sol": "'good at' a skill."
      },
      {
        "n": 2,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "The word closest in meaning to 'frugal' is",
        "opts": [
          "generous",
          "wasteful",
          "fragile",
          "thrifty"
        ],
        "ans": "D",
        "sol": "Frugal means careful with money."
      },
      {
        "n": 3,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "Next term: 2, 6, 12, 20, 30, ___",
        "ans": "42",
        "sol": "n(n+1): 6 × 7 = 42."
      },
      {
        "n": 4,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "If 3x + 5 = 26, find x.",
        "ans": "7",
        "sol": "3x = 21 → x = 7."
      },
      {
        "n": 5,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "A square's side doubles. Its area becomes",
        "opts": [
          "4 times",
          "2 times",
          "8 times",
          "3 times"
        ],
        "ans": "A",
        "sol": "Area goes as side squared."
      },
      {
        "n": 6,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Marked price 800, discount 15%. Selling price?",
        "ans": "680",
        "sol": "800 × 0.85 = 680."
      },
      {
        "n": 7,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Ratio of boys to girls is 3:2 in a class of 40. Number of girls?",
        "ans": "16",
        "sol": "2/5 of 40 = 16."
      },
      {
        "n": 8,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Simple interest on 5000 at 8% a year for 3 years?",
        "ans": "1200",
        "sol": "5000 × 0.08 × 3 = 1200."
      },
      {
        "n": 9,
        "sec": "GA",
        "type": "MCQ",
        "m": 2,
        "q": "Five people sit in a row: A is left of B, C is right of B, D is left of A, E is right of C. Who is in the middle?",
        "opts": [
          "B",
          "C",
          "A",
          "D"
        ],
        "ans": "A",
        "sol": "Order D, A, B, C, E → B is middle."
      },
      {
        "n": 10,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "How many integers from 1 to 100 are divisible by 4 or 6?",
        "ans": "33",
        "sol": "25 + 16 - 8 = 33."
      },
      {
        "n": 11,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "A bag has 3 red and 2 blue balls. Two are drawn without replacement. P(both red)?",
        "ans": "0.3",
        "sol": "3/5 × 2/4 = 0.3."
      },
      {
        "n": 12,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "X ~ Binomial(10, 0.3). E[X]?",
        "ans": "3",
        "sol": "np = 3."
      },
      {
        "n": 13,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "If X and Y are independent, then",
        "opts": [
          "Cov(X,Y) = 0",
          "X = Y",
          "E[XY] = 0",
          "Var(X+Y) = 0"
        ],
        "ans": "A",
        "sol": "E[XY] = E[X]E[Y] → Cov = 0."
      },
      {
        "n": 14,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Data: 2, 3, 3, 5, 12. Which is largest?",
        "opts": [
          "mean",
          "mode",
          "mean and median are equal",
          "median"
        ],
        "ans": "A",
        "sol": "Mean 5, median 3, mode 3."
      },
      {
        "n": 15,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Trace of [[2,7,1],[0,3,4],[5,0,6]]?",
        "ans": "11",
        "sol": "2 + 3 + 6 = 11."
      },
      {
        "n": 16,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Rank of [[1,2,3],[2,4,6],[1,1,1]]?",
        "ans": "2",
        "sol": "Row 2 = 2×Row 1; Row 3 independent → 2."
      },
      {
        "n": 17,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "An orthogonal matrix Q satisfies",
        "opts": [
          "det Q = 0",
          "Q^T Q = I",
          "Q^T = -Q",
          "Q^2 = Q"
        ],
        "ans": "B",
        "sol": "Columns are orthonormal."
      },
      {
        "n": 18,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "f(x) = x^3 - 3x. Local minimum value?",
        "ans": "-2",
        "sol": "f'=0 at 1 and -1; f''(1)>0; f(1) = -2."
      },
      {
        "n": 19,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "f(x) = |x| at x = 0 is",
        "opts": [
          "continuous but not differentiable",
          "differentiable",
          "discontinuous",
          "undefined"
        ],
        "ans": "A",
        "sol": "Left and right slopes differ."
      },
      {
        "n": 20,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "print('data'[1:3])",
        "opts": [
          "ata",
          "ta",
          "at",
          "da"
        ],
        "ans": "C",
        "sol": "Indices 1 and 2 → 'at'."
      },
      {
        "n": 21,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "d = {1:'a', 2:'b'}; d[1] = 'c'; d[3] = 'd'; print(len(d))",
        "ans": "3",
        "sol": "Key 1 overwritten, key 3 added → 3."
      },
      {
        "n": 22,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "A FIFO structure is a",
        "opts": [
          "tree",
          "heap",
          "queue",
          "stack"
        ],
        "ans": "C",
        "sol": "First in, first out."
      },
      {
        "n": 23,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Maximum nodes in a binary tree of height 4 (root at height 0)?",
        "ans": "31",
        "sol": "2^5 - 1 = 31."
      },
      {
        "n": 24,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Inorder traversal of a binary search tree gives keys in",
        "opts": [
          "increasing order",
          "random order",
          "decreasing order",
          "level order"
        ],
        "ans": "A",
        "sol": "Left, node, right."
      },
      {
        "n": 25,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Edges in a complete undirected graph on 8 vertices?",
        "ans": "28",
        "sol": "8×7/2 = 28."
      },
      {
        "n": 26,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which relational operator keeps selected columns?",
        "opts": [
          "Projection",
          "Renaming",
          "Union",
          "Selection"
        ],
        "ans": "A",
        "sol": "Pi keeps columns."
      },
      {
        "n": 27,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "A foreign key value may be",
        "opts": [
          "any value",
          "null or a matching referenced value",
          "only unique",
          "only non-null"
        ],
        "ans": "B",
        "sol": "Unless declared NOT NULL."
      },
      {
        "n": 28,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Moving from city-level to country-level totals is",
        "opts": [
          "roll-up",
          "drill-down",
          "pivot",
          "slice"
        ],
        "ans": "A",
        "sol": "Summarising up a hierarchy."
      },
      {
        "n": 29,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "z-score of 85 when mean is 70 and SD is 10?",
        "ans": "1.5",
        "sol": "15/10 = 1.5."
      },
      {
        "n": 30,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "High training accuracy with much lower test accuracy shows",
        "opts": [
          "perfect generalisation",
          "overfitting",
          "underfitting",
          "high bias only"
        ],
        "ans": "B",
        "sol": "High variance / overfitting."
      },
      {
        "n": 31,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Models trained in 5-fold cross-validation for one setting?",
        "ans": "5",
        "sol": "One per fold."
      },
      {
        "n": 32,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Naive Bayes assumes features are",
        "opts": [
          "identical",
          "conditionally independent given the class",
          "uncorrelated with the class",
          "normally distributed in all cases"
        ],
        "ans": "B",
        "sol": "Naive assumption."
      },
      {
        "n": 33,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "LDA seeks a projection that",
        "opts": [
          "minimises margin",
          "separates class means relative to within-class scatter",
          "clusters unlabeled points",
          "maximises total variance ignoring labels"
        ],
        "ans": "B",
        "sol": "Fisher criterion."
      },
      {
        "n": 34,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Alpha-beta pruning compared with plain minimax",
        "opts": [
          "gives an approximate value",
          "always halves the nodes exactly",
          "gives the same root value",
          "needs a heuristic"
        ],
        "ans": "C",
        "sol": "Skips only branches that cannot matter."
      },
      {
        "n": 35,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "The negation of 'for all x, P(x)' is",
        "opts": [
          "there exists x with not P(x)",
          "for all x, not P(x)",
          "there exists x with P(x)",
          "no x exists"
        ],
        "ans": "A",
        "sol": "Quantifier negation."
      },
      {
        "n": 36,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Box 1: 2 white, 3 black. Box 2: 4 white, 1 black. Random box, white ball drawn. P(Box 2)?",
        "ans": "0.667",
        "sol": "0.4 / (0.2 + 0.4) = 2/3 ≈ 0.667."
      },
      {
        "n": 37,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Joint pmf on (X,Y): (0,0)=0.4, (0,1)=0.1, (1,0)=0.1, (1,1)=0.4. Cov(X,Y)?",
        "ans": "0.15",
        "sol": "0.4 - 0.5×0.5 = 0.15."
      },
      {
        "n": 38,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "f(x)=2x on [0,1]. Var(X), to 4 decimals?",
        "ans": "0.0556",
        "sol": "E[X]=2/3, E[X²]=1/2 → 1/18 = 0.0556."
      },
      {
        "n": 39,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "H0: mean=100. n=25, sample mean 104, known SD 10. z statistic?",
        "ans": "2",
        "sol": "4 / (10/5) = 2."
      },
      {
        "n": 40,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "X, Y independent standard normals. E[(X+Y)^2]?",
        "ans": "2",
        "sol": "Var(X+Y) = 2, mean 0."
      },
      {
        "n": 41,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "det of [[1,2,0],[0,3,0],[4,5,2]]?",
        "ans": "6",
        "sol": "2 × (1×3 - 2×0) = 6."
      },
      {
        "n": 42,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Solve x+y=5, 2x-y=4. Value of x?",
        "ans": "3",
        "sol": "Add: 3x = 9 → x = 3."
      },
      {
        "n": 43,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "P = a a^T/(a^T a) for non-zero a in R^3. Which are true?",
        "opts": [
          "P^2 = P",
          "rank of P is 1",
          "det P = 1",
          "P is symmetric"
        ],
        "ans": [
          "A",
          "B",
          "D"
        ],
        "sol": "Rank-1 projection in R^3 is singular (det 0)."
      },
      {
        "n": 44,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Quadratic form x^2 + 4xy + y^2 = x^T A x with symmetric A. Smallest eigenvalue of A?",
        "ans": "-1",
        "sol": "A=[[1,2],[2,1]], eigenvalues 3, -1."
      },
      {
        "n": 45,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Minimum of x + 4/x for x > 0?",
        "ans": "4",
        "sol": "Derivative 0 at x=2 → 2 + 2 = 4."
      },
      {
        "n": 46,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Limit of (e^x - 1 - x)/x^2 as x tends to 0?",
        "ans": "0.5",
        "sol": "Taylor: x²/2 / x² = 0.5."
      },
      {
        "n": 47,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "def g(x, a=[]): a.append(x); return len(a)\nprint(g(1) + g(2) + g(3, []))",
        "ans": "4",
        "sol": "1 + 2 + 1 = 4."
      },
      {
        "n": 48,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "s = 0\nfor i in range(1, 6):\n  for j in range(i):\n    if (i + j) % 2 == 0: s += 1\nprint(s)",
        "ans": "6",
        "sol": "Matches per i = 0,1,1,2,2 → sum 6."
      },
      {
        "n": 49,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Swaps made by bubble sort on [3,1,4,5,2]?",
        "ans": "4",
        "sol": "Inversions: (3,1),(3,2),(4,2),(5,2) = 4."
      },
      {
        "n": 50,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Insert 50,30,70,20,40,60,80 into empty BST. Delete 50 using inorder successor. New root key?",
        "ans": "60",
        "sol": "Successor of 50 is smallest on its right = 60."
      },
      {
        "n": 51,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Directed edges: 1->2, 1->3, 2->4, 3->4, 4->5. Number of topological orders?",
        "ans": "2",
        "sol": "1, then (2,3) or (3,2), then 4, 5 → 2."
      },
      {
        "n": 52,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "Which are true of Dijkstra and BFS?",
        "opts": [
          "BFS gives shortest paths in unweighted graphs",
          "Dijkstra works correctly with any negative edge",
          "BFS with adjacency lists is O(V+E)",
          "Dijkstra requires non-negative weights for its guarantee"
        ],
        "ans": [
          "A",
          "C",
          "D"
        ],
        "sol": "Negative edges break Dijkstra's greedy choice."
      },
      {
        "n": 53,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "B+ tree: block 2048, key 12, block pointer 8 bytes. Maximum child pointers?",
        "ans": "103",
        "sol": "8n + 12(n-1) ≤ 2048 → 20n ≤ 2060 → 103."
      },
      {
        "n": 54,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Table T has column v with values 1, 2, 2, NULL. SELECT SUM(v) + COUNT(v) + COUNT(*) FROM T?",
        "ans": "12",
        "sol": "5 + 3 + 4 = 12."
      },
      {
        "n": 55,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "R(A,B,C,D) with A->B, B->C, C->D, D->A. Number of candidate keys?",
        "ans": "4",
        "sol": "Each single attribute determines all → 4."
      },
      {
        "n": 56,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Equal-width binning of values from 10 to 90 into 4 bins. Width?",
        "ans": "20",
        "sol": "80/4 = 20."
      },
      {
        "n": 57,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Least-squares slope for points (1,3), (2,5), (3,7), (4,9)?",
        "ans": "2",
        "sol": "Points lie on y = 2x + 1."
      },
      {
        "n": 58,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "k-means in 1D: points 1,2,3,10,11,12, initial centres 1 and 2. Final larger centre?",
        "ans": "11",
        "sol": "Centres move to (1, 7.6), then (2, 11)."
      },
      {
        "n": 59,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Perceptron: step(x1 + x2 - 1.5) with binary inputs. For how many of the 4 inputs is output 1?",
        "ans": "1",
        "sol": "Only (1,1): computes AND."
      },
      {
        "n": 60,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "MLP with 4 inputs, one hidden layer of 5 units, 2 outputs, with biases. Number of parameters?",
        "ans": "37",
        "sol": "4×5+5 = 25; 5×2+2 = 12; total 37."
      },
      {
        "n": 61,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Single-linkage on points 0, 1, 3, 7 on a line. Distance at the final merge?",
        "ans": "4",
        "sol": "Merges at 1, 2, then 7-3 = 4."
      },
      {
        "n": 62,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Eigenvalues of a covariance matrix are 6, 3, 1. Fraction of variance kept by two components?",
        "ans": "0.9",
        "sol": "9/10 = 0.9."
      },
      {
        "n": 63,
        "sec": "DA",
        "type": "MCQ",
        "m": 2,
        "q": "A* from S: edges S-A 1, S-B 4, A-B 2, A-G 6, B-G 2. h(S)=4, h(A)=3, h(B)=2, h(G)=0. Path cost returned?",
        "opts": [
          "5",
          "6",
          "3",
          "7"
        ],
        "ans": "A",
        "sol": "S-A-B-G = 1+2+2 = 5."
      },
      {
        "n": 64,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "Which sentences are tautologies?",
        "opts": [
          "((P -> Q) and P) -> Q",
          "(P -> Q) -> (Q -> P)",
          "P or not P",
          "(P -> Q) <-> (not Q -> not P)"
        ],
        "ans": [
          "A",
          "C",
          "D"
        ],
        "sol": "B fails for P false, Q true."
      },
      {
        "n": 65,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "A and B independent causes of C (A -> C <- B). P(A=1)=0.5, P(B=1)=0.5, C = A or B. P(A=1 | C=1) to 3 decimals?",
        "ans": "0.667",
        "sol": "P(C=1)=0.75; 0.5/0.75 = 0.667."
      }
    ],
    "paper": "DA",
    "durationMin": 180
  },
  {
    "id": "mock3",
    "title": "DA Mock Test 3 (Harder)",
    "subtitle": "Vol 10 Part B • 65 Questions • 100 Marks • 180 Min",
    "difficulty": "GATE-Level",
    "questions": [
      {
        "n": 1,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "By the time we arrived, the film ___.",
        "opts": [
          "has started",
          "was start",
          "had started",
          "starts"
        ],
        "ans": "C",
        "sol": "Earlier of two past events takes past perfect."
      },
      {
        "n": 2,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "Antonym of 'scarce'.",
        "opts": [
          "rare",
          "meagre",
          "abundant",
          "costly"
        ],
        "ans": "C",
        "sol": "Scarce means in short supply."
      },
      {
        "n": 3,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "Next term: 1, 4, 27, 256, ___",
        "ans": "3125",
        "sol": "n^n: 5^5 = 3125."
      },
      {
        "n": 4,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "20% of a number is 45. What is 60% of it?",
        "ans": "135",
        "sol": "3 × 45 = 135."
      },
      {
        "n": 5,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "If CAT is coded DBU, then DOG is coded",
        "opts": [
          "CNF",
          "EPH",
          "FQI",
          "EPG"
        ],
        "ans": "B",
        "sol": "Each letter +1."
      },
      {
        "n": 6,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "A sum doubles in 8 years at simple interest. Rate per year in percent? (1 decimal)",
        "ans": "12.5",
        "sol": "100/8 = 12.5."
      },
      {
        "n": 7,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Two pipes fill a tank in 10 h and 15 h; a third empties it in 30 h. All open: hours to fill? (1 decimal)",
        "ans": "7.5",
        "sol": "1/10 + 1/15 - 1/30 = 2/15 → 7.5 h."
      },
      {
        "n": 8,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "A committee of 3 is chosen from 5 men and 4 women with at least one woman. Ways?",
        "ans": "74",
        "sol": "C(9,3) - C(5,3) = 84 - 10 = 74."
      },
      {
        "n": 9,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Man walks 6 km north, 8 km east, then 12 km north. Straight-line distance from start (km)? (2 decimals)",
        "ans": "19.70",
        "sol": "sqrt(8² + 18²) = 19.70."
      },
      {
        "n": 10,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Ratio of two numbers is 5:7. Adding 8 to each makes it 7:9. Smaller number?",
        "ans": "20",
        "sol": "(5k+8)/(7k+8)=7/9 → k=4 → 20."
      },
      {
        "n": 11,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "P(A)=0.6, P(B|A)=0.5, P(B|not A)=0.25. P(A|B)? (2 decimals)",
        "ans": "0.75",
        "sol": "0.30/(0.30+0.10) = 0.75."
      },
      {
        "n": 12,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "X ~ Binomial(8, 0.25). Var(X)? (2 decimals)",
        "ans": "1.50",
        "sol": "np(1-p) = 1.50."
      },
      {
        "n": 13,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "X ~ Poisson(2). P(X >= 2)? (3 decimals)",
        "ans": "0.594",
        "sol": "1 - e^-2(1+2) = 0.594."
      },
      {
        "n": 14,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Five distinct books on a shelf with two particular books not adjacent. Arrangements?",
        "ans": "72",
        "sol": "120 - 48 = 72."
      },
      {
        "n": 15,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Dimension of {x in R^5 : x1+x2+x3=0 and x4=x5}?",
        "ans": "3",
        "sol": "5 - 2 = 3."
      },
      {
        "n": 16,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "For a real m x n matrix A, A^T A is always",
        "opts": [
          "symmetric positive semidefinite",
          "invertible",
          "positive definite",
          "orthogonal"
        ],
        "ans": "A",
        "sol": "x^T A^T A x = ||Ax||² >= 0."
      },
      {
        "n": 17,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "A 3 x 3 matrix has eigenvalues 1, 2, 3. det(2A)?",
        "ans": "48",
        "sol": "2³ × 6 = 48."
      },
      {
        "n": 18,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "f(x)=x^4-4x^3 on [-1, 4]. Minimum value?",
        "ans": "-27",
        "sol": "Critical points 0, 3; f(3) = -27."
      },
      {
        "n": 19,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Limit of x ln x as x tends to 0 from the right?",
        "ans": "0",
        "sol": "ln x / (1/x) → -x → 0."
      },
      {
        "n": 20,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "a = list(range(10)); print(sum(a[1:8:3]))",
        "ans": "12",
        "sol": "1 + 4 + 7 = 12."
      },
      {
        "n": 21,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "t = ([1], 2); u = t; t[0].append(5); print(len(u[0]) + u[1])",
        "ans": "4",
        "sol": "2 + 2 = 4."
      },
      {
        "n": 22,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Elements 1..6 enqueued. Twice: dequeue one and enqueue it again. Front element now?",
        "ans": "3",
        "sol": "Rotation by two → 3."
      },
      {
        "n": 23,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Minimum height of a binary tree with 100 nodes (root at height 0)?",
        "ans": "6",
        "sol": "2^6 - 1 = 63 < 100 <= 127."
      },
      {
        "n": 24,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Maximum comparisons for binary search in 1000 sorted items?",
        "ans": "10",
        "sol": "floor(log2 1000) + 1 = 10."
      },
      {
        "n": 25,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which sort does at most n-1 swaps?",
        "opts": [
          "Mergesort",
          "Bubble sort",
          "Insertion sort",
          "Selection sort"
        ],
        "ans": "D",
        "sol": "One swap per pass."
      },
      {
        "n": 26,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Simple undirected graph has 7 vertices and 3 connected components. Maximum edges?",
        "ans": "10",
        "sol": "5 vertices in one clique → 10."
      },
      {
        "n": 27,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "In tuple relational calculus, which quantifier most directly expresses relational division?",
        "opts": [
          "only existential",
          "negation alone",
          "universal (for all)",
          "none"
        ],
        "ans": "C",
        "sol": "Division asks for 'related to all'."
      },
      {
        "n": 28,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "R(A,B,C,D,E) with candidate keys A and BC. Number of superkeys?",
        "ans": "20",
        "sol": "16 + 8 - 4 = 20."
      },
      {
        "n": 29,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "A table's records can be physically ordered by",
        "opts": [
          "only a secondary index",
          "a dense index only",
          "any number of clustered indexes",
          "at most one clustered index"
        ],
        "ans": "D",
        "sol": "One physical order."
      },
      {
        "n": 30,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Sampling that draws separately from each class is",
        "opts": [
          "stratified",
          "cluster",
          "systematic",
          "with replacement"
        ],
        "ans": "A",
        "sol": "Each stratum is represented."
      },
      {
        "n": 31,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which usually reduces variance?",
        "opts": [
          "lowering k in k-NN",
          "adding more training data",
          "lowering ridge penalty",
          "deepening a tree"
        ],
        "ans": "B",
        "sol": "More data stabilises the fit."
      },
      {
        "n": 32,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Gini impurity of a node with 3 positive and 1 negative? (3 decimals)",
        "ans": "0.375",
        "sol": "1 - 9/16 - 1/16 = 0.375."
      },
      {
        "n": 33,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Weights (3,4), hard-margin SVM. Margin width 2/||w||? (1 decimal)",
        "ans": "0.4",
        "sol": "2/5 = 0.4."
      },
      {
        "n": 34,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Depth-first search (tree version) with branching factor b and depth m uses memory of order",
        "opts": [
          "bm",
          "b^m",
          "b",
          "m^b"
        ],
        "ans": "A",
        "sol": "Only one path and its siblings."
      },
      {
        "n": 35,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "The negation of P -> Q is",
        "opts": [
          "not P and Q",
          "not P -> not Q",
          "P and not Q",
          "Q -> P"
        ],
        "ans": "C",
        "sol": "P and not Q."
      },
      {
        "n": 36,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Urn: 4 red, 6 blue. Ball drawn, returned with 2 more of its colour, then 2nd drawn. Given 2nd is red, P(first red)? (2 decimals)",
        "ans": "0.50",
        "sol": "0.4×6/12 = 0.2; 0.6×4/12 = 0.2 → 0.50."
      },
      {
        "n": 37,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Fair coin tossed until two heads in a row. Expected tosses?",
        "ans": "6",
        "sol": "E = 2^2 + 2 = 6."
      },
      {
        "n": 38,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "f(x,y)=x+y on unit square. E[XY]? (3 decimals)",
        "ans": "0.333",
        "sol": "1/6 + 1/6 = 1/3 ≈ 0.333."
      },
      {
        "n": 39,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "n=16, sample mean 52, sample SD 8, H0: mean=48. t statistic? (2 decimals)",
        "ans": "2.00",
        "sol": "SE = 2 → (52-48)/2 = 2.00."
      },
      {
        "n": 40,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "2x2 table has rows (30,20) and (20,30). Chi-squared statistic? (2 decimals)",
        "ans": "4.00",
        "sol": "Expected 25 each, 4×(25/25) = 4.00."
      },
      {
        "n": 41,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "A = [[2,1,1],[1,2,1],[1,1,2]]. Largest eigenvalue?",
        "ans": "4",
        "sol": "I + all-ones → 1 + 3 = 4."
      },
      {
        "n": 42,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "For which k does x+y+z=3, x+2y+3z=6, x+3y+kz=9 have infinitely many solutions?",
        "ans": "5",
        "sol": "Row 3 = 2(Row 2) - Row 1 when k=5."
      },
      {
        "n": 43,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "LU without pivoting of [[2,4,2],[4,11,7],[2,7,9]] with unit diagonal L. Third pivot U33?",
        "ans": "4",
        "sol": "det / (U11 U22); U11=2, U22=3 → U33=4."
      },
      {
        "n": 44,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Project b=(1,2,3) onto span of (1,1,0) and (0,0,1). Squared length of projection? (1 decimal)",
        "ans": "13.5",
        "sol": "Projection (1.5, 1.5, 3) → 2.25+2.25+9 = 13.5."
      },
      {
        "n": 45,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Rectangle has perimeter 20 and is rotated about one side to form a cylinder. Side used as radius for max volume? (2 decimals)",
        "ans": "6.67",
        "sol": "Maximise r²(10-r): r = 20/3 ≈ 6.67."
      },
      {
        "n": 46,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "def f(n, memo={}):\n  global c; c += 1\n  if n < 2: return n\n  if n not in memo: memo[n] = f(n-1) + f(n-2)\n  return memo[n]\nc = 0; f(6); print(c)",
        "ans": "11",
        "sol": "Each n from 6 to 2 expands once: 5×2 + 1 = 11."
      },
      {
        "n": 47,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "fs = [lambda: i for i in range(4)]\ngs = [lambda i=i: i for i in range(4)]\nprint(sum(f() for f in fs) + sum(g() for g in gs))",
        "ans": "18",
        "sol": "Late binding gives 3×4=12; defaults give 0+1+2+3=6 → 18."
      },
      {
        "n": 48,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "a = [[0]] * 3; a[0].append(1); a[1] = [2]; print(sum(map(len, a)))",
        "ans": "5",
        "sol": "2 + 1 + 2 = 5."
      },
      {
        "n": 49,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Postorder is D E B F C A and inorder is D B E A C F (C has only right child F). Number of leaves?",
        "ans": "3",
        "sol": "Leaves D, E, F → 3."
      },
      {
        "n": 50,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Table size 7, h(k)=k mod 7, linear probing. Insert 50, 700, 76, 85, 92, 73, 101. Total probes used?",
        "ans": "13",
        "sol": "Count each slot examined including empty one = 13."
      },
      {
        "n": 51,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "Which are true?",
        "opts": [
          "BFS tree edges of undirected graph join levels differing by 1",
          "A DAG has at least one topological order",
          "A connected graph with V-1 edges is a tree",
          "Every shortest path tree is a minimum spanning tree"
        ],
        "ans": [
          "A",
          "B",
          "C"
        ],
        "sol": "Shortest path trees minimise distance from source, not total weight."
      },
      {
        "n": 52,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Emp(id,dept,sal) rows (1,A,50),(2,A,70),(3,B,60),(4,B,60),(5,C,90). How many earn more than their dept avg?",
        "ans": "1",
        "sol": "Only employee 2."
      },
      {
        "n": 53,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "R has values 1,2,NULL; S has 2,NULL. Rows returned by SELECT * FROM R WHERE a NOT IN (SELECT a FROM S)?",
        "ans": "0",
        "sol": "NULL makes NOT IN false/unknown → 0."
      },
      {
        "n": 54,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "B+ tree: every internal node holds up to 100 child pointers and each leaf up to 99 keys. Max keys with 3 levels?",
        "ans": "990000",
        "sol": "100 × 100 × 99 = 990000."
      },
      {
        "n": 55,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "R(A,B,C,D), A->B, C->D, split into (A,B), (C,D), (A,C). Which are true?",
        "opts": [
          "R itself is in 2NF",
          "It preserves both dependencies",
          "Each part is in BCNF",
          "The decomposition is lossless"
        ],
        "ans": [
          "B",
          "C",
          "D"
        ],
        "sol": "Key of R is AC; both dependencies are partial so R is 1NF."
      },
      {
        "n": 56,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Points (1,2),(2,4),(3,5),(4,8). Least-squares slope with intercept? (2 decimals)",
        "ans": "1.90",
        "sol": "Sxy = 9.5, Sxx = 5 → 1.90."
      },
      {
        "n": 57,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Logistic model w=1, b=0. Cross-entropy loss (natural log) for x=2, y=0? (3 decimals)",
        "ans": "2.127",
        "sol": "-ln(1 - 0.8808) = 2.127."
      },
      {
        "n": 58,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Naive Bayes: P(spam)=0.4. P(w1|spam)=0.5, P(w1|ham)=0.1; P(w2|spam)=0.2, P(w2|ham)=0.4. Both words present. P(spam|words)? (3 decimals)",
        "ans": "0.625",
        "sol": "0.04 / (0.04 + 0.024) = 0.625."
      },
      {
        "n": 59,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Node has 6 positive, 2 negative. Split gives (4,0) and (2,2). Information gain in bits? (3 decimals)",
        "ans": "0.311",
        "sol": "0.811 - 0.5 = 0.311."
      },
      {
        "n": 60,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Points (2,0),(-2,0),(0,1),(0,-1). Fraction of variance on first principal component? (2 decimals)",
        "ans": "0.80",
        "sol": "Scatter 8 on x, 2 on y → 8/10 = 0.80."
      },
      {
        "n": 61,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "k-means on 0, 4, 5, 9, 14 with initial centres 0 and 14. Final smaller centre? (2 decimals)",
        "ans": "3.00",
        "sol": "{0,4,5} → 3.00."
      },
      {
        "n": 62,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "ReLU network: h1=max(0,x1-x2), h2=max(0,x1+x2-1), y=2h1-h2+1. y at x=(2,0.5)? (1 decimal)",
        "ans": "2.5",
        "sol": "h1=1.5, h2=1.5 → y = 3 - 1.5 + 1 = 2.5."
      },
      {
        "n": 63,
        "sec": "DA",
        "type": "MCQ",
        "m": 2,
        "q": "Game tree: MAX root, MIN children left to right with leaves (6,8), (4,9), (7,3). Which leaves pruned by alpha-beta?",
        "opts": [
          "9 and 3",
          "none",
          "only 3",
          "only 9"
        ],
        "ans": "D",
        "sol": "After 4 <= alpha=6, skip 9. Third node 7 > 6, so 3 must be read."
      },
      {
        "n": 64,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Edges S-A 2, S-B 5, A-B 1, A-C 6, B-C 2, C-G 3, B-G 7. Cheapest S to G cost?",
        "ans": "8",
        "sol": "S-A-B-C-G = 2+1+2+3 = 8."
      },
      {
        "n": 65,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "Which formulas are valid in every non-empty domain?",
        "opts": [
          "exists y for all x R(x,y) -> for all x exists y R(x,y)",
          "for all x exists y R(x,y) -> exists y for all x R(x,y)",
          "not exists x P(x) <-> for all x not P(x)",
          "(for all x P(x)) -> (exists x P(x))"
        ],
        "ans": [
          "A",
          "C",
          "D"
        ],
        "sol": "One y for all x is stronger than a y for each x."
      }
    ],
    "paper": "DA",
    "durationMin": 180
  },
  {
    "id": "mock4",
    "title": "DA Mock Test 4 (Harder)",
    "subtitle": "Vol 10 Part B • 65 Questions • 100 Marks • 180 Min",
    "difficulty": "GATE-Level+",
    "questions": [
      {
        "n": 1,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "The committee has not yet ___ its decision.",
        "opts": [
          "announced",
          "announcing",
          "announces",
          "announce"
        ],
        "ans": "A",
        "sol": "'has' takes past participle."
      },
      {
        "n": 2,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "'Once in a blue moon' means",
        "opts": [
          "very rarely",
          "every month",
          "at night",
          "suddenly"
        ],
        "ans": "A",
        "sol": "Idiom for rarity."
      },
      {
        "n": 3,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "Next term: 5, 11, 23, 47, ___",
        "ans": "95",
        "sol": "Double and add 1."
      },
      {
        "n": 4,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "Price after a 25% rise is 500. Original price?",
        "ans": "400",
        "sol": "500 / 1.25 = 400."
      },
      {
        "n": 5,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "All A are B. No B is C. Which follows?",
        "opts": [
          "No A is C",
          "Some A are C",
          "All C are B",
          "All B are A"
        ],
        "ans": "A",
        "sol": "A lies inside B, which misses C."
      },
      {
        "n": 6,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Average speed for equal distances at 40 and 60 km/h?",
        "ans": "48",
        "sol": "2ab/(a+b) = 48."
      },
      {
        "n": 7,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Compound interest on 10000 at 10% a year for 2 years?",
        "ans": "2100",
        "sol": "10000 × (1.21 - 1) = 2100."
      },
      {
        "n": 8,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Probability of at least one six in two dice? (3 decimals)",
        "ans": "0.306",
        "sol": "1 - (5/6)² = 11/36 ≈ 0.306."
      },
      {
        "n": 9,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "A cube of side 4 is painted and cut into unit cubes. How many have exactly two painted faces?",
        "ans": "24",
        "sol": "12 edges × (4-2) = 24."
      },
      {
        "n": 10,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Angle in degrees between clock hands at 3:30?",
        "ans": "75",
        "sol": "|105 - 180| = 75."
      },
      {
        "n": 11,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "P(A)=0.3, P(B)=0.5, P(A or B)=0.65. P(A and not B)? (2 decimals)",
        "ans": "0.15",
        "sol": "P(A or B) - P(B) = 0.15."
      },
      {
        "n": 12,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "E[X]=2, Var(X)=5. E[(3X-1)^2]?",
        "ans": "70",
        "sol": "Var(3X-1) + (E[3X-1])² = 45 + 25 = 70."
      },
      {
        "n": 13,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Z standard normal, P(Z<1)=0.8413. X ~ N(10, 4) with variance 4. P(8<X<12)? (4 decimals)",
        "ans": "0.6826",
        "sol": "Within one SD: 0.6826."
      },
      {
        "n": 14,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Ways to place 10 identical balls in 4 distinct boxes, none empty?",
        "ans": "84",
        "sol": "C(9, 3) = 84."
      },
      {
        "n": 15,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Rank of the 4 x 4 matrix with entries i+j (i, j from 1 to 4)?",
        "ans": "2",
        "sol": "Two independent patterns: i and 1 → rank 2."
      },
      {
        "n": 16,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "If A^2 = A and A is not I, then A is",
        "opts": [
          "zero necessarily",
          "singular",
          "orthogonal",
          "invertible"
        ],
        "ans": "B",
        "sol": "An invertible idempotent equals I."
      },
      {
        "n": 17,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "x^T A x for A=[[2,-1],[-1,3]] at x=(1,2)?",
        "ans": "10",
        "sol": "2(1) - 2(2) + 3(4) = 10."
      },
      {
        "n": 18,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "f(x)=x/(x^2+1). Maximum value? (1 decimal)",
        "ans": "0.5",
        "sol": "Attained at x=1 → 0.5."
      },
      {
        "n": 19,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "f(x)=x^3 at x=0 has",
        "opts": [
          "a local maximum",
          "a point of inflection",
          "no derivative",
          "a local minimum"
        ],
        "ans": "B",
        "sol": "f' does not change sign."
      },
      {
        "n": 20,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "s = 'database'; print(len(set(s)) + s.count('a'))",
        "ans": "9",
        "sol": "6 + 3 = 9."
      },
      {
        "n": 21,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "def f(x, y=2, *z): return x + y + len(z)\nprint(f(1) + f(1, 3, 5, 7))",
        "ans": "9",
        "sol": "3 + 6 = 9."
      },
      {
        "n": 22,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "x = 10\ndef g():\n  x = 3\n  def h(): return x * 2\n  return h()\nprint(g() + x)",
        "ans": "16",
        "sol": "6 + 10 = 16."
      },
      {
        "n": 23,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Postfix 5 2 3 * + 4 - evaluates to?",
        "ans": "7",
        "sol": "5 + 6 - 4 = 7."
      },
      {
        "n": 24,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Edges in a forest with 20 vertices and 4 trees?",
        "ans": "16",
        "sol": "V - components = 16."
      },
      {
        "n": 25,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Quicksort with first element as pivot is worst on",
        "opts": [
          "it has no worst case",
          "random input",
          "already sorted input",
          "a balanced pivot sequence"
        ],
        "ans": "C",
        "sol": "Each split is 0 and n-1."
      },
      {
        "n": 26,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Minimum comparisons to merge two sorted lists of sizes 5 and 8 in the best case?",
        "ans": "5",
        "sol": "All of shorter list is smaller."
      },
      {
        "n": 27,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which algebra result has no duplicate rows by definition?",
        "opts": [
          "SQL SELECT without DISTINCT",
          "UNION ALL",
          "a multiset join",
          "projection"
        ],
        "ans": "D",
        "sol": "Relations are sets."
      },
      {
        "n": 28,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "A weak entity is identified by",
        "opts": [
          "partial key alone",
          "owner key plus partial key",
          "a surrogate only, by definition",
          "any foreign key"
        ],
        "ans": "B",
        "sol": "Borrows owner's key."
      },
      {
        "n": 29,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "File has 20000 records, 20 per block. Dense secondary index holds 200 entries per block. Index blocks at first level?",
        "ans": "100",
        "sol": "20000/200 = 100."
      },
      {
        "n": 30,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "A fact constellation has",
        "opts": [
          "one fact table only",
          "no dimensions",
          "only normalised facts",
          "several fact tables sharing dimensions"
        ],
        "ans": "D",
        "sol": "Galaxy schema."
      },
      {
        "n": 31,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Leave-one-out compared with 5-fold usually",
        "opts": [
          "costs more computation",
          "needs no labels",
          "costs less",
          "uses less training data per fit"
        ],
        "ans": "A",
        "sol": "n fits vs 5 fits."
      },
      {
        "n": 32,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "TP=30, FP=20, FN=10. Recall? (2 decimals)",
        "ans": "0.75",
        "sol": "30/40 = 0.75."
      },
      {
        "n": 33,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Ridge coefficients as the penalty grows",
        "opts": [
          "grow",
          "shrink towards zero",
          "do not change",
          "become exactly zero at any small penalty"
        ],
        "ans": "B",
        "sol": "L2 shrinkage."
      },
      {
        "n": 34,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Hierarchical clustering that starts with every point alone is",
        "opts": [
          "supervised",
          "k-medoid",
          "bottom-up (agglomerative)",
          "top-down"
        ],
        "ans": "C",
        "sol": "Clusters are merged."
      },
      {
        "n": 35,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Uniform-cost search expands the node with the lowest",
        "opts": [
          "heuristic h",
          "depth",
          "path cost g",
          "g - h"
        ],
        "ans": "C",
        "sol": "Cheapest path first."
      },
      {
        "n": 36,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Three machines make 50%, 30%, 20% with defect rates 2%, 3%, 5%. P(third machine | defective)? (3 decimals)",
        "ans": "0.345",
        "sol": "10/(10+9+10) = 0.345."
      },
      {
        "n": 37,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Draw two cards from {1,2,3,4,5} without replacement. E[maximum]? (2 decimals)",
        "ans": "4.00",
        "sol": "Average over 10 pairs = 4.00."
      },
      {
        "n": 38,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "X ~ Exponential(rate 1), Y ~ Exponential(rate 3), independent. P(X<Y)? (2 decimals)",
        "ans": "0.25",
        "sol": "1/(1+3) = 0.25."
      },
      {
        "n": 39,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Joint pmf p(x,y) = (x+y)/9 for x in {0,1,2}, y in {0,1}. E[Y | X=1]? (3 decimals)",
        "ans": "0.667",
        "sol": "Weights at X=1 are 1 and 2 → 2/3 = 0.667."
      },
      {
        "n": 40,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Sample of 100 with 60 successes. Upper 95% limit for p (z=1.96)? (3 decimals)",
        "ans": "0.696",
        "sol": "0.6 + 1.96×0.049 = 0.696."
      },
      {
        "n": 41,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Die rolled 60 times gives counts 5,8,9,8,10,20. Chi-squared statistic against fairness? (1 decimal)",
        "ans": "13.4",
        "sol": "Expected 10 each → 13.4."
      },
      {
        "n": 42,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "A = [[1,2],[2,4]] + 3I. Smallest eigenvalue?",
        "ans": "3",
        "sol": "Original 0 and 5, shifted by 3 → 3."
      },
      {
        "n": 43,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "A = [[1,1],[0,1],[1,0]]. Largest singular value? (3 decimals)",
        "ans": "1.732",
        "sol": "A^T A = [[2,1],[1,2]] → √3 = 1.732."
      },
      {
        "n": 44,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "x+2y+z=8, 2x+y+z=7, x+y+2z=9. Value of z?",
        "ans": "3",
        "sol": "z = 3."
      },
      {
        "n": 45,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "f(x)=x^2 e^(-x) for x>=0. Maximum value? (3 decimals)",
        "ans": "0.541",
        "sol": "Max at x=2 → 4e^-2 = 0.541."
      },
      {
        "n": 46,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Gradient descent on f(x)=(x-3)^2 from x=0, step 0.25. x after 3 steps? (3 decimals)",
        "ans": "2.625",
        "sol": "Error halves each step: 3 - 3/8 = 2.625."
      },
      {
        "n": 47,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "def h(n):\n  if n == 0: return []\n  r = h(n // 2); r.append(n % 2); return r\nprint(sum(h(45)))",
        "ans": "4",
        "sol": "Binary 101101 has 4 ones."
      },
      {
        "n": 48,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "def gen():\n  x = 1\n  while True: yield x; x = x * 2 + 1\ng = gen(); next(g); print(next(g) + next(g))",
        "ans": "10",
        "sol": "3 + 7 = 10."
      },
      {
        "n": 49,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "d = {}\nfor i, w in enumerate(['a','b','a','c','b','a']): d.setdefault(w, []).append(i)\nprint(max(d['a']) + len(d) + sum(d['b']))",
        "ans": "13",
        "sol": "5 + 3 + 5 = 13."
      },
      {
        "n": 50,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Insert 8,3,10,1,6,14,4,7,13 into a BST. Height (root at 0)?",
        "ans": "3",
        "sol": "Deepest keys 4, 7, 13 at depth 3."
      },
      {
        "n": 51,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "DAG edges A-B 3, A-C 6, B-C 2, B-D 8, C-D 1 (directed). Shortest A to D?",
        "ans": "6",
        "sol": "A-B-C-D = 6."
      },
      {
        "n": 52,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Student(s) has 1,2,3; Course(c) has x,y; Takes rows (1,x),(1,y),(2,x),(3,y),(3,x). Rows in Takes divided by Course?",
        "ans": "2",
        "sol": "Students 1 and 3."
      },
      {
        "n": 53,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "T(g,v): (a,1),(a,2),(b,5),(c,1),(c,1),(c,3). SELECT COUNT(*) FROM (SELECT g FROM T GROUP BY g HAVING SUM(v)>=4 AND COUNT(DISTINCT v)>=2)?",
        "ans": "1",
        "sol": "Only group c."
      },
      {
        "n": 54,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "A LEFT OUTER JOIN B on k, where A.k = 1,2,3 and B.k = 1,1,4. Rows returned?",
        "ans": "4",
        "sol": "Two matches for 1, plus padded 2 and 3 → 4."
      },
      {
        "n": 55,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "R(A,B,C) with AB -> C and C -> B. Which are true?",
        "opts": [
          "R is in 3NF",
          "A BCNF decomposition can lose AB -> C",
          "R is in BCNF",
          "AB and AC are candidate keys"
        ],
        "ans": [
          "A",
          "B",
          "D"
        ],
        "sol": "C is not superkey, but B is prime."
      },
      {
        "n": 56,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Block 4096 bytes, leaf has 8-byte next pointer, key 12, record pointer 8. Max keys in B+ tree leaf?",
        "ans": "204",
        "sol": "20m <= 4088 → 204."
      },
      {
        "n": 57,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Ridge without intercept: points (1,1),(2,3), penalty 5 in sum of squares + 5w^2. w? (2 decimals)",
        "ans": "0.70",
        "sol": "7 / (5 + 5) = 0.70."
      },
      {
        "n": 58,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "k-NN with k=3: class P at (1,1),(4,4); class Q at (2,1),(5,4),(1,3). P votes for query (2,2), Euclidean?",
        "ans": "1",
        "sol": "3 nearest: (2,1)[Q], (1,1)[P], (1,3)[Q] → 1 P vote."
      },
      {
        "n": 59,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "LDA with equal priors, shared variance 1, class means 2 and 6 in 1D. Decision threshold?",
        "ans": "4",
        "sol": "Midpoint = 4."
      },
      {
        "n": 60,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Perceptron w <- w + yx from w=(0,0,0): (1,2,1) y=+1, then (1,1,3) y=-1 if misclassified (predict +1 iff w.x>0). Second component of w?",
        "ans": "1",
        "sol": "(1,2,1) then (0,1,-2) → 1."
      },
      {
        "n": 61,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Network with layers 10-8-4-1, all dense with biases. Parameters?",
        "ans": "129",
        "sol": "88 + 36 + 5 = 129."
      },
      {
        "n": 62,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Complete linkage on points 0, 2, 5, 9. Height of the final merge?",
        "ans": "9",
        "sol": "Farthest pair 0 and 9 → 9."
      },
      {
        "n": 63,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "About PCA, which are true?",
        "opts": [
          "Projected variances equal eigenvalues",
          "Components are mutually orthogonal",
          "PCA uses class labels",
          "Centring changes the result in general"
        ],
        "ans": [
          "A",
          "B",
          "D"
        ],
        "sol": "PCA is unsupervised."
      },
      {
        "n": 64,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Complete minimax tree with branching 3 and depth 4. Leaves examined by alpha-beta with perfect move ordering?",
        "ans": "17",
        "sol": "3^2 + 3^2 - 1 = 17."
      },
      {
        "n": 65,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Chain A->B->C: P(A)=0.2; P(B|A)=0.7, P(B|not A)=0.1; P(C|B)=0.8, P(C|not B)=0.2. P(A|C)? (3 decimals)",
        "ans": "0.373",
        "sol": "0.124/(0.124+0.208) = 0.373."
      }
    ],
    "paper": "DA",
    "durationMin": 180
  },
  {
    "id": "mock5",
    "title": "DA Mock Test 5 (Final)",
    "subtitle": "Vol 10 Part B • 65 Questions • 100 Marks • 180 Min",
    "difficulty": "GATE-Level+",
    "questions": [
      {
        "n": 1,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "Choose the correctly spelt word.",
        "opts": [
          "acommodate",
          "accommadate",
          "accomodate",
          "accommodate"
        ],
        "ans": "D",
        "sol": "Double c, double m."
      },
      {
        "n": 2,
        "sec": "GA",
        "type": "MCQ",
        "m": 1,
        "q": "Doctor is to Hospital as Teacher is to",
        "opts": [
          "Lesson",
          "Book",
          "Student",
          "School"
        ],
        "ans": "D",
        "sol": "Worker and workplace."
      },
      {
        "n": 3,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "Next term: 2, 3, 5, 7, 11, ___",
        "ans": "13",
        "sol": "Primes."
      },
      {
        "n": 4,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "A number increased by its 40% is 98. The number?",
        "ans": "70",
        "sol": "1.4x = 98 → 70."
      },
      {
        "n": 5,
        "sec": "GA",
        "type": "NAT",
        "m": 1,
        "q": "8 workers finish a job in 15 days. Days for 12 workers?",
        "ans": "10",
        "sol": "120 / 12 = 10."
      },
      {
        "n": 6,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Mean age of 30 students is 14; with teacher it is 15. Teacher's age?",
        "ans": "45",
        "sol": "31×15 - 30×14 = 45."
      },
      {
        "n": 7,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "How many 3-digit even numbers use digits 1,2,3,4,5 without repetition?",
        "ans": "24",
        "sol": "2 choices for units × 4 × 3 = 24."
      },
      {
        "n": 8,
        "sec": "GA",
        "type": "MCQ",
        "m": 2,
        "q": "P is Q's mother. R is Q's brother. S is R's father. S is Q's",
        "opts": [
          "grandfather",
          "brother",
          "uncle",
          "father"
        ],
        "ans": "D",
        "sol": "Assuming full siblings, father."
      },
      {
        "n": 9,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Mixture of 40 L has milk:water 3:1. Water to add for 2:1?",
        "ans": "5",
        "sol": "30 milk needs 15 water; 10 present → add 5."
      },
      {
        "n": 10,
        "sec": "GA",
        "type": "NAT",
        "m": 2,
        "q": "Area of a triangle with sides 13, 14, 15?",
        "ans": "84",
        "sol": "Heron s=21 → 84."
      },
      {
        "n": 11,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Independent events with P(A)=0.2, P(B)=0.5. P(exactly one)? (2 decimals)",
        "ans": "0.50",
        "sol": "0.1 + 0.4 = 0.50."
      },
      {
        "n": 12,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "X uniform on {1,...,10}. Var(X)? (2 decimals)",
        "ans": "8.25",
        "sol": "(100-1)/12 = 8.25."
      },
      {
        "n": 13,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Data 4, 8, 6, 5, 7. Sample variance? (2 decimals)",
        "ans": "2.50",
        "sol": "Sum of squares 10 / 4 = 2.50."
      },
      {
        "n": 14,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Correlation of X and Y = -2X + 7 (X non-constant)?",
        "ans": "-1",
        "sol": "Exact decreasing line → -1."
      },
      {
        "n": 15,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "The columns of a 5 x 3 matrix of rank 3 are",
        "opts": [
          "a basis of R^5",
          "linearly independent",
          "dependent",
          "orthonormal necessarily"
        ],
        "ans": "B",
        "sol": "Full column rank."
      },
      {
        "n": 16,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Trace of the projection matrix onto a 2-dimensional subspace of R^6?",
        "ans": "2",
        "sol": "Trace equals rank = 2."
      },
      {
        "n": 17,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "det [[a,0,0],[5,b,0],[7,8,c]] with a=2, b=3, c=4?",
        "ans": "24",
        "sol": "Triangular: 2×3×4 = 24."
      },
      {
        "n": 18,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Derivative of x^x at x=1?",
        "ans": "1",
        "sol": "x^x(ln x + 1) = 1."
      },
      {
        "n": 19,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Number of local minima of f(x)=x^4-2x^2?",
        "ans": "2",
        "sol": "At -1 and 1 → 2."
      },
      {
        "n": 20,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "print(len([1,2,3][1:100]) + len('abc'[5:]))",
        "ans": "2",
        "sol": "2 + 0 = 2."
      },
      {
        "n": 21,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "a = [3,1,2]; b = sorted(a); c = a.sort(); print(b[0] + a[-1] + (c is None))",
        "ans": "5",
        "sol": "1 + 3 + 1 = 5."
      },
      {
        "n": 22,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "print(sum(range(10, 0, -3)))",
        "ans": "22",
        "sol": "10 + 7 + 4 + 1 = 22."
      },
      {
        "n": 23,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Minimum queues needed to implement a stack?",
        "ans": "1",
        "sol": "Rotate single queue after each push."
      },
      {
        "n": 24,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Nodes in a full binary tree with 21 leaves?",
        "ans": "41",
        "sol": "2L - 1 = 41."
      },
      {
        "n": 25,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Searching a singly linked sorted list of n items takes, in the worst case,",
        "opts": [
          "O(n log n)",
          "O(1)",
          "O(n)",
          "O(log n)"
        ],
        "ans": "C",
        "sol": "No random access."
      },
      {
        "n": 26,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which traversal finds shortest paths in an unweighted graph?",
        "opts": [
          "BFS",
          "DFS",
          "inorder",
          "postorder"
        ],
        "ans": "A",
        "sol": "Level by level."
      },
      {
        "n": 27,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which can a PRIMARY KEY column never hold?",
        "opts": [
          "NULL",
          "a referenced value",
          "text",
          "a number"
        ],
        "ans": "A",
        "sol": "Entity integrity."
      },
      {
        "n": 28,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Minimum relations for an M:N relationship between two entity sets with no multivalued attributes?",
        "ans": "3",
        "sol": "Two entities and one junction."
      },
      {
        "n": 29,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Cuboids for 3 dimensions each having 3 levels excluding 'all'?",
        "ans": "64",
        "sol": "(3+1)^3 = 64."
      },
      {
        "n": 30,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Dropping the month dimension from a sales cube is a",
        "opts": [
          "pivot",
          "drill-down",
          "dice",
          "roll-up"
        ],
        "ans": "D",
        "sol": "Less detail."
      },
      {
        "n": 31,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Which is unsupervised?",
        "opts": [
          "logistic regression",
          "k-medoid",
          "naive Bayes",
          "SVM classification"
        ],
        "ans": "B",
        "sol": "No labels."
      },
      {
        "n": 32,
        "sec": "DA",
        "type": "NAT",
        "m": 1,
        "q": "Mean squared error of predictions 2, 5, 9 against 3, 5, 7? (2 decimals)",
        "ans": "1.67",
        "sol": "(1+0+4)/3 = 1.67."
      },
      {
        "n": 33,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Support vectors are training points that",
        "opts": [
          "determine the separating boundary",
          "are farthest from it",
          "are always misclassified",
          "are cluster centres"
        ],
        "ans": "A",
        "sol": "Lie on or inside margin."
      },
      {
        "n": 34,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "Iterative deepening combines",
        "opts": [
          "DFS memory with BFS completeness",
          "BFS memory with DFS order",
          "greedy speed with A* cost",
          "none of these"
        ],
        "ans": "A",
        "sol": "Repeated depth limits."
      },
      {
        "n": 35,
        "sec": "DA",
        "type": "MCQ",
        "m": 1,
        "q": "'Every student reads some book' is",
        "opts": [
          "for all s for all b Reads(s,b)",
          "for all s (Student(s) -> exists b (Book(b) and Reads(s,b)))",
          "exists b for all s Reads(s,b)",
          "for all s (Student(s) and exists b Reads(s,b))"
        ],
        "ans": "B",
        "sol": "Implication under forall, conjunction under exists."
      },
      {
        "n": 36,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Toss a fair coin 5 times. P(at least two consecutive heads)? (3 decimals)",
        "ans": "0.594",
        "sol": "Strings without HH: 13 → 19/32 = 0.594."
      },
      {
        "n": 37,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Test positive with prob 0.95 if ill, 0.10 if not. Prevalence 0.05. Two independent positives. P(ill)? (3 decimals)",
        "ans": "0.826",
        "sol": "0.045125 / (0.045125 + 0.0095) = 0.826."
      },
      {
        "n": 38,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "N ~ Poisson(4) customers, each buys with prob 0.5 independently. Var of number who buy?",
        "ans": "2",
        "sol": "Thinned Poisson(2) → Var = 2."
      },
      {
        "n": 39,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "X ~ N(0,1), Y = X^2. Cov(X,Y)?",
        "ans": "0",
        "sol": "E[X^3] = 0."
      },
      {
        "n": 40,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Mean of 36 values is 103, population SD 12, H0: 100. z? (2 decimals)",
        "ans": "1.50",
        "sol": "3 / (12/6) = 1.50."
      },
      {
        "n": 41,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "X has density 3x^2 on [0,1]. Median of X? (3 decimals)",
        "ans": "0.794",
        "sol": "x^3 = 0.5 → 0.794."
      },
      {
        "n": 42,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "A = [[0,1],[-2,3]]. Trace of A^5?",
        "ans": "33",
        "sol": "Eigenvalues 1 and 2 → 1 + 32 = 33."
      },
      {
        "n": 43,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Nullity of the 3 x 5 matrix with rows (1,2,0,1,1), (0,0,1,1,1), (1,2,1,2,2)?",
        "ans": "3",
        "sol": "Row 3 = Row 1 + Row 2 → rank 2 → nullity 3."
      },
      {
        "n": 44,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Distance from (1,1,1) to the plane x+2y+2z=0? (3 decimals)",
        "ans": "1.667",
        "sol": "|1+2+2|/3 = 5/3 = 1.667."
      },
      {
        "n": 45,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "For H = I - 2uu^T with unit u in R^3, which are true?",
        "opts": [
          "H is orthogonal",
          "det H = -1",
          "H is symmetric",
          "H is idempotent"
        ],
        "ans": [
          "A",
          "B",
          "C"
        ],
        "sol": "Reflection: H² = I, not H."
      },
      {
        "n": 46,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Minimise the sum (x-1)^2 + (x-4)^2 + (x-10)^2. Optimal x?",
        "ans": "5",
        "sol": "Mean of 1, 4, 10 = 5."
      },
      {
        "n": 47,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Limit of (1 - cos 2x)/x^2 as x tends to 0?",
        "ans": "2",
        "sol": "(2x)²/2 / x² = 2."
      },
      {
        "n": 48,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "def f(a): a += [4]; a = a + [5]; return a\nx = [1,2,3]; y = f(x); print(len(x)*10 + len(y))",
        "ans": "45",
        "sol": "+= mutates x (len 4); + makes new list y (len 5) → 45."
      },
      {
        "n": 49,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Linked list head insertion of 1,2,3,4 then reversed: print(p.v*10 + p.n.v)",
        "ans": "12",
        "sol": "Reversing 4,3,2,1 gives 1,2,3,4 → 12."
      },
      {
        "n": 50,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "def p(s):\n  if not s: return 1\n  return p(s[1:]) + (p(s[2:]) if len(s) > 1 else 0)\nprint(p('abcde'))",
        "ans": "8",
        "sol": "Fibonacci-style count = 8."
      },
      {
        "n": 51,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "A stack receives 1,2,3 in order with pops allowed at any time. Possible output orders?",
        "ans": "5",
        "sol": "Catalan(3) = 5."
      },
      {
        "n": 52,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Quicksort partition (Lomuto, last element pivot) on [7,2,9,4,5]. Final index of pivot (0-based)?",
        "ans": "2",
        "sol": "Two elements smaller than 5 → index 2."
      },
      {
        "n": 53,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Undirected edges AB 2, AC 5, BC 1, BD 7, CD 3, CE 8, DE 2. Shortest A to E?",
        "ans": "8",
        "sol": "A-B-C-D-E = 2+1+3+2 = 8."
      },
      {
        "n": 54,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "R(A,B): (1,2),(2,3),(3,4),(2,4). Rows in self-join SELECT * FROM R x, R y WHERE x.B = y.A?",
        "ans": "3",
        "sol": "(1,2) joins 2 rows, (2,3) joins 1 → 3."
      },
      {
        "n": 55,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Marks: 90, 90, 80, 70. SELECT COUNT(*) FROM S a WHERE (SELECT COUNT(DISTINCT m) FROM S b WHERE b.m > a.m) = 1?",
        "ans": "1",
        "sol": "Rows with 1 distinct higher mark: the 80 → 1."
      },
      {
        "n": 56,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "R(A,B,C,D,E): AB->C, C->D, D->E, E->A. Number of candidate keys?",
        "ans": "4",
        "sol": "AB, BC, BD, BE → 4."
      },
      {
        "n": 57,
        "sec": "DA",
        "type": "MSQ",
        "m": 2,
        "q": "Which decompositions of R(A,B,C) with A->B are lossless?",
        "opts": [
          "(A,B) and (A,C)",
          "(A) and (B,C)",
          "(A,B) and (B,C)",
          "(A,C) and (B,C)"
        ],
        "ans": [
          "A"
        ],
        "sol": "Shared attribute must determine one side."
      },
      {
        "n": 58,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Equal-frequency binning of 3,5,6,9,10,18 into 3 bins, smoothing by bin means. Value replacing 9? (1 decimal)",
        "ans": "7.5",
        "sol": "Middle bin {6,9} → mean 7.5."
      },
      {
        "n": 59,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Data (0,1),(1,3),(2,4). Least-squares intercept? (3 decimals)",
        "ans": "1.167",
        "sol": "Slope 1.5, intercept 8/3 - 1.5 = 1.167."
      },
      {
        "n": 60,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Logistic regression 1 gradient step from w=0 (no bias), x=2, y=1, rate 0.5. New w? (2 decimals)",
        "ans": "0.50",
        "sol": "Gradient (0.5-1)×2 = -1 → 0 - 0.5(-1) = 0.50."
      },
      {
        "n": 61,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Node with 5 pos, 5 neg split into (4,1) and (1,4). Weighted Gini after split? (2 decimals)",
        "ans": "0.32",
        "sol": "Each child 1 - 0.64 - 0.04 = 0.32."
      },
      {
        "n": 62,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Bias 2, variance 3, noise variance 1. Expected squared error?",
        "ans": "8",
        "sol": "2² + 3 + 1 = 8."
      },
      {
        "n": 63,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "1D hard-margin SVM: negatives at 1, 2; positives at 6, 9. Margin width?",
        "ans": "4",
        "sol": "Boundary at 4; margins at 2 and 6 → width 4."
      },
      {
        "n": 64,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "k-medoid (1 cluster) on 1, 2, 4, 20 with absolute distance. Total cost of best medoid?",
        "ans": "21",
        "sol": "Medoid 2 or 4 gives 21."
      },
      {
        "n": 65,
        "sec": "DA",
        "type": "NAT",
        "m": 2,
        "q": "Bayes net A->B, A->C. P(A)=0.5; B and C each have P(true|A)=0.8, P(true|not A)=0.2. P(C|B)? (2 decimals)",
        "ans": "0.68",
        "sol": "P(B)=0.5; P(B,C)=0.34 → 0.68."
      }
    ],
    "paper": "DA",
    "durationMin": 180
  }
];

export const PYQ_BANK = [
  {
    "id": "pyq1",
    "tag": "DA",
    "year": "DA 2026 Q.19",
    "type": "MCQ",
    "marks": 1,
    "q": "A non-empty subset of {1, ..., 2026} is picked at random. Chance that product of its elements is even?",
    "ans": "2^1013(2^1013 - 1) / (2^2026 - 1)",
    "sol": "Total non-empty = 2^2026 - 1. Odd product means all elements odd (1013 odds → 2^1013 - 1 subsets). Subtract from total."
  },
  {
    "id": "pyq2",
    "tag": "DA",
    "year": "DA 2026 Q.34",
    "type": "NAT",
    "marks": 1,
    "q": "Exponential X has P(X > 5) = 0.35. Find P(X > 10 | X > 5).",
    "ans": "0.35",
    "sol": "Memoryless property: P(X > 5+5 | X > 5) = P(X > 5) = 0.35."
  },
  {
    "id": "pyq3",
    "tag": "DA",
    "year": "DA 2026 Q.32",
    "type": "NAT",
    "marks": 1,
    "q": "B+ tree block 4096 bytes, block ptr P=10, key K=11, record ptr Pr=12. Max child pointers in internal node?",
    "ans": "195",
    "sol": "10n + 11(n-1) ≤ 4096 → 21n ≤ 4107 → n = 195. (Record pointer is a distractor!)"
  },
  {
    "id": "pyq4",
    "tag": "DA",
    "year": "DA 2026 Q.52",
    "type": "MSQ",
    "marks": 2,
    "q": "Centring matrix M = I - (1/n) 1 1^T. Which hold? (A) Symmetric (B) M^2 = I (C) Trace = n (D) Projection",
    "ans": "A, D",
    "sol": "M^T = M (symmetric) and M^2 = M (projection/idempotent). Trace = n - 1."
  },
  {
    "id": "pyq5",
    "tag": "DA",
    "year": "DA 2026 Q.56",
    "type": "NAT",
    "marks": 2,
    "q": "Dense neural network with layers 30, 4, 3, 1 WITHOUT bias. Total parameters?",
    "ans": "135",
    "sol": "30×4 + 4×3 + 3×1 = 120 + 12 + 3 = 135."
  },
  {
    "id": "pyq6",
    "tag": "CS",
    "year": "CS1 2026 Q.65",
    "type": "NAT",
    "marks": 2,
    "q": "R(A,B,C,D) has candidate keys AB and AC. Number of superkeys?",
    "ans": "6",
    "sol": "Supersets of AB (4) + AC (4) - ABC (2) = 6."
  },
  {
    "id": "pyq7",
    "tag": "CS",
    "year": "CS1 2026 Q.35",
    "type": "NAT",
    "marks": 1,
    "q": "5 processes need at most 2 instances each. Minimum instances to rule out deadlock?",
    "ans": "6",
    "sol": "5 × (2-1) + 1 = 6."
  },
  {
    "id": "pyq8",
    "tag": "CS",
    "year": "CS1 2026 Q.45",
    "type": "MCQ",
    "marks": 2,
    "q": "Packet 1000 bits at 100 kbps, propagation delay 100 ms. Window size for 100% utilization?",
    "ans": "21",
    "sol": "Tt = 10 ms, a = 100/10 = 10, W = 1 + 2a = 21."
  },
  {
    "id": "pyq9",
    "tag": "EXPECTED",
    "year": "2027 Expected",
    "type": "NAT",
    "marks": 2,
    "q": "R(A,B,C,D,E) with candidate keys A and BC. Total superkeys?",
    "ans": "20",
    "sol": "Supersets of A: 2^4=16. Supersets of BC: 2^3=8. Supersets of ABC: 2^2=4. Total = 16 + 8 - 4 = 20."
  },
  {
    "id": "pyq10",
    "tag": "EXPECTED",
    "year": "2027 Expected",
    "type": "NAT",
    "marks": 2,
    "q": "Bayes Net A→B→C: P(A)=0.2, P(B|A)=0.7, P(B|¬A)=0.1, P(C|B)=0.8, P(C|¬B)=0.2. P(A|C) to 3 decimals?",
    "ans": "0.373",
    "sol": "P(A,C)=0.2(0.7×0.8+0.3×0.2)=0.124; P(¬A,C)=0.8(0.1×0.8+0.9×0.2)=0.208. Ratio=0.124/0.332=0.373."
  },
  {
    "id": "pyq11",
    "tag": "EXPECTED",
    "year": "2027 Expected",
    "type": "NAT",
    "marks": 2,
    "q": "Python: a = [[0]] * 3; a[0].append(1); a[1] = [2]; print(sum(map(len, a)))",
    "ans": "5",
    "sol": "a[0] and a[2] share [0,1] (len 2 each), a[1] is [2] (len 1). Sum = 5."
  },
  {
    "id": "pyq12",
    "tag": "EXPECTED",
    "year": "2027 Expected",
    "type": "NAT",
    "marks": 2,
    "q": "SQL: R has {1,2,NULL}; S has {2,NULL}. Rows in SELECT * FROM R WHERE a NOT IN (SELECT a FROM S)?",
    "ans": "0",
    "sol": "NULL in subquery makes NOT IN return 0 rows always!"
  }
];