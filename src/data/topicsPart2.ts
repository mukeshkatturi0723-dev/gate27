import { TopicLesson } from '../types';

export const EXTRA_TOPICS: TopicLesson[] = [
  {
    id: 'ga-verbal-spatial',
    title: 'Verbal, Analytical & Spatial Aptitude (All 4 Areas)',
    chapter: 'Ch 34 • Vol 9',
    paper: 'BOTH',
    priority: 'MUST ★★★',
    difficulty: 'EASY',
    marks: '6–8 Marks (Out of 15 GA)',
    intuition: 'Aptitude has 4 official sections: Verbal, Quant, Analytical, and Spatial. For Spatial, NEVER rotate the whole 3D object in your head — track just ONE marked corner or arrow! For Grammar, cross out prepositional phrases ("of the items") to find the true singular/plural subject.',
    tenglishTip: 'Spatial questions chala easy marks Mukesh! 1) 90° anticlockwise ante (x,y) → (-y,x). 2) Paper folding lo reverse order lo unfold chesthe holes double avtayi! 3) "Neither of", "Each of", "A list of" tarvata ALWAYS singular verb (is/was) ravali!',
    concepts: [
      {
        heading: '1. Verbal: Subject-Verb Agreement & Tenses',
        detail: 'Phrases starting with "of..." do NOT change the subject: "The quality of the mangoes IS good." "Neither of the boys IS here." Earlier of two past events takes "had + V3" (past perfect).',
        quickCheck: {
          q: 'By the time we arrived at the theatre, the film ___.',
          opts: ['has started', 'was start', 'had started', 'starts'],
          ans: 'C',
          exp: 'Two past actions: arriving and starting. The earlier action takes past perfect ("had started").'
        }
      },
      {
        heading: '2. Spatial: Rotations, Mirrors, Paper Folding & Painted Cubes',
        detail: '90° anticlockwise: (x,y)→(-y,x). 90° clockwise: (x,y)→(y,-x). Mirror across y-axis: (-x,y). Cube of side n painted & cut into unit cubes: 3 faces = 8 (corners), 2 faces = 12(n-2) (edges), 1 face = 6(n-2)², 0 faces = (n-2)³.',
        quickCheck: {
          q: 'Rotate point (2, 1) by 90 degrees anticlockwise about the origin:',
          opts: ['(1, -2)', '(-1, 2)', '(-2, -1)', '(2, -1)'],
          ans: 'B',
          exp: '90° anticlockwise maps (x, y) → (-y, x), so (2, 1) → (-1, 2).'
        }
      },
      {
        heading: '3. Analytical: Syllogisms, Seating & Clocks',
        detail: 'For "All A are B. No B is C", draw Venn circles and try to draw ONE counterexample that breaks the option. Clock hand angle = |30H - 5.5M|° (if >180°, take 360° - angle).',
        quickCheck: {
          q: 'Angle in degrees between hour and minute hands at 3:30?',
          opts: ['90', '75', '60', '105'],
          ans: 'B',
          exp: '|30(3) - 5.5(30)| = |90 - 165| = 75°.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="185" height="90" rx="8" fill="#1e293b" stroke="#a855f7"/><text x="112" y="50" fill="#a855f7" font-size="12" text-anchor="middle" font-weight="bold">90° CCW vs CW</text><text x="112" y="75" fill="#fff" font-size="12" text-anchor="middle">CCW: (-y, x) • CW: (y, -x)</text>
      <rect x="227" y="20" width="185" height="90" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="320" y="50" fill="#38bdf8" font-size="12" text-anchor="middle" font-weight="bold">n×n×n Painted Cube</text><text x="320" y="75" fill="#fff" font-size="11" text-anchor="middle">3F: 8 | 2F: 12(n-2) | 1F: 6(n-2)²</text>
      <rect x="435" y="20" width="185" height="90" rx="8" fill="#1e293b" stroke="#22c55e"/><text x="527" y="50" fill="#22c55e" font-size="12" text-anchor="middle" font-weight="bold">Clock &amp; Tournament</text><text x="527" y="75" fill="#fff" font-size="11" text-anchor="middle">|30H-5.5M|° • Matches = N-1</text>
    </svg>`,
    tricks: [
      'Knock-out tournament with N players ALWAYS needs exactly N - 1 matches (every match eliminates 1 player!).',
      'Cube nets: in a straight row of 4 squares, squares with 1 square between them are opposite faces.'
    ],
    mistakes: [
      'Using outside real-world knowledge in Reading Comprehension (choose ONLY what the passage supports!).',
      'Confusing mirror reflection (reverses handedness, e.g. b → d) with rotation (keeps handedness, e.g. b → q).'
    ],
    problems: [
      {
        id: 'gavs-p1',
        title: 'Painted 4×4×4 Cube (2 Faces)',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 2,
        q: 'A cube of side 4 is painted on all faces and cut into 64 unit cubes. How many unit cubes have exactly TWO painted faces?',
        ans: '24',
        hints: ['Hint 1: Cubes on corners have 3 painted faces; cubes on the middle of edges have 2 painted faces.', 'Hint 2: A cube has 12 edges, and each edge of length 4 has (4 - 2) middle cubes.'],
        approach: ['1. Total edges = 12.', '2. Non-corner cubes per edge = n - 2 = 4 - 2 = 2.', '3. 12 × 2 = 24.'],
        solution: '24 cubes.'
      },
      {
        id: 'gavs-p2',
        title: 'Paper Folding & Punching',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'A square paper is folded in half twice (creating 4 layers), and 1 circular hole is punched away from all folds and edges. How many holes appear when completely unfolded?',
        ans: '4',
        hints: ['Hint 1: Each unfold mirrors the existing holes across the crease, doubling the count.'],
        approach: ['1. 1 hole in 4-layer stack.', '2. Unfold 1 → 2 holes; Unfold 2 → 4 holes.'],
        solution: '4 holes.'
      },
      {
        id: 'gavs-p3',
        title: 'Knock-out Matches (CS1 2026)',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'In a single-elimination knock-out tournament with 64 players (no ties), how many matches are played to decide the winner?',
        ans: '63',
        hints: ['Hint 1: Every match eliminates exactly 1 loser. How many players must be eliminated?'],
        approach: ['1. 64 players → 1 winner means 63 losers.', '2. Each match removes 1 player → 63 matches.'],
        solution: '63 matches.'
      },
      {
        id: 'gavs-p4',
        title: 'Syllogism Counterexample',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'All roses are flowers. Some flowers fade quickly. Which conclusion MUST follow?',
        opts: ['All flowers are roses', 'Some roses fade quickly', 'None of these must follow', 'No rose fades quickly'],
        ans: 'C',
        hints: ['Hint 1: Draw a big circle for Flowers, a smaller circle Roses inside it, and put "fade quickly" outside Roses.'],
        approach: ['1. The quick-fading flowers can all be non-roses (e.g. lilies).', '2. So neither "some roses fade" nor "no rose fades" MUST follow.'],
        solution: 'None of these must follow (Option C).'
      }
    ]
  },

  {
    id: 'cs-os',
    title: 'CS: Operating Systems (CPU, Deadlock, Paging)',
    chapter: 'Ch 28–29 • Vol 8',
    paper: 'CS',
    priority: 'MUST ★★★',
    difficulty: 'MEDIUM',
    marks: '~8.3 Marks (CS)',
    intuition: 'CPU Scheduling is one kitchen serving many orders. Deadlock happens only when all 4 Coffman conditions hold together. Paging maps virtual pages to physical frames via TLB.',
    tenglishTip: 'Deadlock-free minimum resources formula: Σ(max_need - 1) + 1! Fork() n times in sequence creates 2^n total processes (2^n - 1 new!). Belady anomaly ONLY FIFO lo untundi!',
    concepts: [
      {
        heading: '1. CPU Scheduling & Gantt Charts',
        detail: 'Turnaround = Completion - Arrival. Waiting = Turnaround - CPU Burst. SJF/SRTF gives minimum average wait; Round Robin avoids starvation.',
        quickCheck: {
          q: 'SJF with bursts 6, 8, 7, 3 all arriving at t=0. Average waiting time?',
          opts: ['6', '7', '8', '5.5'],
          ans: 'B',
          exp: 'Order 3, 6, 7, 8 → waits 0, 3, 9, 16 → sum 28 / 4 = 7.'
        }
      },
      {
        heading: '2. Deadlock & Semaphores',
        detail: 'Wait(P) decrements; Signal(V) increments. Deadlock-free bound for identical resources = Σ(max_i - 1) + 1.',
        quickCheck: {
          q: 'Semaphore starts at 7; 20 P and 15 V operations complete. Final value?',
          opts: ['2', '12', '-3', '5'],
          ans: 'A',
          exp: '7 - 20 + 15 = 2.'
        }
      },
      {
        heading: '3. Paging, TLB & Page Replacement',
        detail: 'Effective Access Time = h(t + m) + (1 - h)(t + 2m). Internal fragmentation occurs in paging; external in contiguous allocation.',
        quickCheck: {
          q: 'Which replacement policy can suffer from Belady’s anomaly?',
          opts: ['LRU', 'Optimal', 'FIFO', 'All of these'],
          ans: 'C',
          exp: 'Only FIFO can have more page faults when given more frames!'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="30" width="115" height="44" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="77" y="56" fill="#fff" font-size="11" text-anchor="middle">Virtual Addr</text>
      <line x1="135" y1="52" x2="165" y2="52" stroke="#94a3b8"/>
      <rect x="165" y="30" width="120" height="44" rx="8" fill="#1e293b" stroke="#22c55e"/><text x="225" y="56" fill="#22c55e" font-size="11" text-anchor="middle">TLB Hit: t + m</text>
      <line x1="285" y1="52" x2="315" y2="52" stroke="#94a3b8"/>
      <rect x="315" y="30" width="145" height="44" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="387" y="56" fill="#ffa116" font-size="11" text-anchor="middle">TLB Miss: t + 2m</text>
      <line x1="460" y1="52" x2="490" y2="52" stroke="#94a3b8"/>
      <rect x="490" y="30" width="130" height="44" rx="8" fill="#1e293b" stroke="#a855f7"/><text x="555" y="56" fill="#fff" font-size="11" text-anchor="middle">Physical RAM</text>
    </svg>`,
    tricks: ['Swapping wait(empty) and wait(mutex) in producer-consumer causes deadlock!'],
    mistakes: ['Treating a TLB miss as a page fault; saying unsafe state = deadlocked.'],
    problems: [
      {
        id: 'os-p1',
        title: 'Deadlock-Free Resource Bound (CS1 2026)',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: '5 processes each need at most 2 instances of a single resource type. What is the minimum number of instances to guarantee no deadlock?',
        ans: '6',
        hints: ['Hint 1: Give every process 1 less than its max need, then add 1 spare instance.'],
        approach: ['1. Max need = 2 each → give 1 each = 5.', '2. Add 1 spare → 5 + 1 = 6.'],
        solution: '6 instances.'
      },
      {
        id: 'os-p2',
        title: 'TLB Effective Access Time',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'TLB lookup takes 10 ns, main memory access takes 100 ns, TLB hit ratio is 0.9. Find Effective Access Time (ns) assuming no page faults.',
        ans: '120',
        hints: ['Hint 1: Hit takes (10 + 100) ns; Miss takes (10 + 100 + 100) ns.'],
        approach: ['1. EAT = 0.9 × (10 + 100) + 0.1 × (10 + 200).', '2. 0.9(110) + 0.1(210) = 99 + 21 = 120 ns.'],
        solution: '120 ns.'
      },
      {
        id: 'os-p3',
        title: 'Inode Maximum File Size',
        difficulty: 'GATE-Level',
        type: 'NAT',
        marks: 2,
        q: 'An inode has 10 direct pointers and 1 single-indirect pointer. Block size is 1 KB and pointer size is 4 bytes. Maximum file size in KB?',
        ans: '266',
        hints: ['Hint 1: How many pointers fit in one 1 KB indirect block? 1024 / 4 = 256.'],
        approach: ['1. Direct blocks = 10.', '2. Single indirect blocks = 1024 / 4 = 256.', '3. Total = (10 + 256) × 1 KB = 266 KB.'],
        solution: '266 KB.'
      }
    ]
  },

  {
    id: 'cs-cn',
    title: 'CS: Computer Networks (IPv4, Sliding Window, TCP)',
    chapter: 'Ch 30 • Vol 8',
    paper: 'CS',
    priority: 'MUST ★★★',
    difficulty: 'MEDIUM',
    marks: '~8.0 Marks (CS)',
    intuition: 'Let a = Tp / Tt (propagation / transmission). Stop-and-wait efficiency is 1/(1+2a). Sliding window reaches 100% when W ≥ 1 + 2a.',
    tenglishTip: 'TCP Slow Start lo n RTTs tarvata (from cwnd=1) total 2^n - 1 segments sent avtayi! Timeout → cwnd=1; 3 Dup ACKs → cwnd=half!',
    concepts: [
      {
        heading: '1. IPv4 CIDR & Subnetting',
        detail: 'Usable hosts in /n = 2^(32-n) - 2. A block of size 2^h must start at an address divisible by 2^h!',
        quickCheck: {
          q: 'Usable IPv4 host addresses in a /26 subnet?',
          opts: ['64', '62', '30', '126'],
          ans: 'B',
          exp: '2^(32-26) - 2 = 64 - 2 = 62.'
        }
      },
      {
        heading: '2. Sliding Window & TCP Congestion Control',
        detail: 'Go-Back-N max window = 2^k - 1; Selective Repeat = 2^(k-1). Timeout: ssthresh = cwnd/2, cwnd = 1.',
        quickCheck: {
          q: 'Largest Selective Repeat window with 4 sequence bits?',
          opts: ['15', '16', '8', '7'],
          ans: 'C',
          exp: '2^(4-1) = 8.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="260" height="60" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="170" y="59" fill="#38bdf8" font-size="12" text-anchor="middle">Efficiency = min(1, W / (1 + 2a))</text>
      <rect x="340" y="25" width="260" height="60" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="470" y="59" fill="#ffa116" font-size="12" text-anchor="middle">Timeout: cwnd=1 • 3-Dup: cwnd=half</text>
    </svg>`,
    tricks: ['Slow start count: after n RTTs from cwnd=1, 2^n - 1 segments have been sent.'],
    mistakes: ['Mixing bits and bytes (1 byte = 8 bits; 1 Mbps = 10^6 bps).'],
    problems: [
      {
        id: 'cn-p1',
        title: 'Window Size for Full Utilization (CS1 2026)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Packet size 1000 bits, bandwidth 100 kbps, one-way propagation delay 100 ms. Minimum window size W for 100% link utilization?',
        ans: '21',
        hints: ['Hint 1: Compute Tt = 1000 / 100000 = 10 ms.', 'Hint 2: a = Tp / Tt = 100 / 10 = 10. Use W = 1 + 2a.'],
        approach: ['1. Tt = 10 ms, Tp = 100 ms → a = 10.', '2. W = 1 + 2(10) = 21.'],
        solution: '21 packets.'
      },
      {
        id: 'cn-p2',
        title: 'CSMA/CD Minimum Frame Size',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 1,
        q: 'Bandwidth 10 Mbps, one-way propagation delay 25.6 µs. Minimum Ethernet frame size in bits?',
        ans: '512',
        hints: ['Hint 1: Min frame = 2 × Tp × Bandwidth.'],
        approach: ['1. 2 × 25.6 µs = 51.2 µs.', '2. 10 × 10^6 × 51.2 × 10^-6 = 512 bits.'],
        solution: '512 bits.'
      }
    ]
  },

  {
    id: 'cs-coa',
    title: 'CS: Computer Organization (Cache & Pipeline)',
    chapter: 'Ch 27 • Vol 8',
    paper: 'CS',
    priority: 'MUST ★★★',
    difficulty: 'TRICKY',
    marks: '~9.2 Marks (CS)',
    intuition: 'Split every memory address into [ Tag | Index | Offset ]. Pipeline clock cycle = max(stage_delays) + latch_delay.',
    tenglishTip: 'Ways double chesthe Index bits 1 taggutundi, Tag bits 1 perugutundi!',
    concepts: [
      {
        heading: 'Cache Mapping & AMAT',
        detail: 'offset = log2(block), sets = cache / (block × ways), index = log2(sets), tag = addr - index - offset.',
        quickCheck: {
          q: 'AMAT (ns) for hit time 1 ns, miss rate 10%, miss penalty 20 ns?',
          opts: ['2', '3', '2.1', '11'],
          ans: 'B',
          exp: '1 + 0.1 × 20 = 3 ns.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="240" height="45" fill="#1e293b" stroke="#ffa116"/><text x="160" y="52" fill="#ffa116" font-size="12" text-anchor="middle">Tag = Addr - Index - Offset</text>
      <rect x="280" y="25" width="160" height="45" fill="#1e293b" stroke="#38bdf8"/><text x="360" y="52" fill="#38bdf8" font-size="12" text-anchor="middle">Index = log2(Sets)</text>
      <rect x="440" y="25" width="160" height="45" fill="#1e293b" stroke="#22c55e"/><text x="520" y="52" fill="#22c55e" font-size="12" text-anchor="middle">Offset = log2(Block)</text>
    </svg>`,
    tricks: ['Doubling ways at fixed cache & block size moves 1 bit from Index to Tag.'],
    mistakes: ['Using number of blocks instead of number of sets for Index.'],
    problems: [
      {
        id: 'coa-p1',
        title: 'Pipeline Speedup with Latch Delay',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'A 5-stage pipeline has stage delays 5, 4, 3, 6, 2 ns with 1 ns latch delay. Non-pipelined unit takes 20 ns. Ideal speedup (2 decimals)?',
        ans: '2.86',
        hints: ['Hint 1: Pipeline cycle = max(5,4,3,6,2) + 1 = 7 ns.'],
        approach: ['1. Max stage = 6 ns + 1 ns latch = 7 ns.', '2. Speedup = 20 / 7 ≈ 2.86.'],
        solution: '2.86.'
      }
    ]
  },

  {
    id: 'cs-toc-cd',
    title: 'CS: Automata & Compiler Design',
    chapter: 'Ch 31–32 • Vol 9',
    paper: 'CS',
    priority: 'SHOULD ★★',
    difficulty: 'TRICKY',
    marks: '~13.5 Marks (CS)',
    intuition: 'DFA = finite memory. PDA = 1 stack. TM = infinite tape. Regular languages are closed under everything; CFLs are NOT closed under intersection or complement.',
    tenglishTip: '"n-th symbol from end is a" over {a,b} ki minimal DFA states = 2^n! FOLLOW set lo ε eppudu undadu!',
    concepts: [
      {
        heading: 'Closure Properties & Parsers',
        detail: 'CFL ∩ Regular = CFL. LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1).',
        quickCheck: {
          q: 'Minimal DFA states for even number of a’s and even number of b’s?',
          opts: ['2', '3', '4', '8'],
          ans: 'C',
          exp: '2 parities × 2 parities = 4 states.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="25" width="260" height="50" rx="8" fill="#1e293b" stroke="#22c55e"/><text x="170" y="55" fill="#22c55e" font-size="12" text-anchor="middle">NFA (n states) → DFA (≤ 2^n)</text>
      <rect x="340" y="25" width="260" height="50" rx="8" fill="#1e293b" stroke="#ffa116"/><text x="470" y="55" fill="#ffa116" font-size="12" text-anchor="middle">SLR(1) ⊂ LALR(1) ⊂ CLR(1)</text>
    </svg>`,
    tricks: ['Left recursion or common prefix immediately rules out LL(1).'],
    mistakes: ['Putting ε in a FOLLOW set.'],
    problems: [
      {
        id: 'toc-p1',
        title: 'Minimal DFA Size',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Minimal number of DFA states for strings over {a, b} ending in "ab"?',
        ans: '3',
        hints: ['Hint 1: Track progress: nothing useful, just saw "a", just saw "ab".'],
        approach: ['1. q0 (start), q1 (ends in a), q2 (ends in ab, accept) → 3 states.'],
        solution: '3 states.'
      }
    ]
  },
  {
    id: 'cs-c-algo',
    title: 'C Programming, Recurrences, DP & Greedy (CS)',
    chapter: 'CS Core • Pointers & Algorithms',
    paper: 'CS',
    priority: 'MUST ★★★',
    difficulty: 'MEDIUM',
    marks: '8–10 Marks (CS)',
    intuition: 'C pointers are just memory addresses; static variables keep their value across function calls. Algorithms in GATE test Master Theorem, Greedy vs DP choices, and asymptotic bounds.',
    tenglishTip: 'Chudu Mukesh! C lo `static` variable okkasari matrame initialize avutundi, and `*p++` vs `(*p)++` difference chala important. Algorithms lo Master Theorem 3 cases gurthupettuko — 2 marks free!',
    concepts: [
      {
        heading: '1. C Pointers, Arrays, Static Scope & Recursion',
        detail:
          '• `arr[i]` is identical to `*(arr + i)` and `i[arr]`.\n' +
          '• `*p++` dereferences old `p` then increments pointer `p`; `(*p)++` increments the VALUE pointed to by `p`.\n' +
          '• `static` local variables retain values across calls and are initialized to 0 by default.\n' +
          '• Dynamic Scoping vs Static (Lexical) Scoping: C uses Static Scoping (resolved by where function is defined, not called).',
        quickCheck: {
          q: 'If `int a[] = {10, 20, 30}; int *p = a;`, what does `*(p + 2)` equal?',
          opts: ['10', '20', '30', 'Address of a[2]'],
          ans: 'C',
          exp: 'p + 2 points to a[2], and dereferencing gives 30.'
        }
      },
      {
        heading: '2. Master Theorem, Greedy vs Dynamic Programming',
        detail:
          '• Master Theorem for T(n) = aT(n/b) + f(n) (a ≥ 1, b > 1): Compare f(n) with n^(log_b a).\n' +
          '  Case 1: f(n) = O(n^(log_b a − ε)) → T(n) = Θ(n^(log_b a)).\n' +
          '  Case 2: f(n) = Θ(n^(log_b a) log^k n) → T(n) = Θ(n^(log_b a) log^(k+1) n).\n' +
          '  Case 3: f(n) = Ω(n^(log_b a + ε)) (regularity holds) → T(n) = Θ(f(n)).\n' +
          '• Greedy works for: Fractional Knapsack, Huffman Coding, Kruskal/Prim MST, Dijkstra (non-negative weights), Activity Selection.\n' +
          '• DP required for: 0/1 Knapsack, Matrix Chain Multiplication (O(n³)), LCS (O(mn)), Floyd-Warshall (O(V³)).',
        quickCheck: {
          q: 'What is the time complexity of T(n) = 2T(n/2) + n log n?',
          opts: ['Θ(n log n)', 'Θ(n log² n)', 'Θ(n²)', 'Θ(n)'],
          ans: 'B',
          exp: 'n^(log_2 2) = n. f(n) = n log¹ n falls in Case 2 with k=1 → Θ(n log² n).'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 140" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="280" height="95" rx="8" fill="#1e293b" stroke="#3b82f6"/>
      <text x="160" y="45" fill="#38bdf8" font-size="13" text-anchor="middle" font-weight="bold">Master Theorem: T(n)=aT(n/b)+f(n)</text>
      <text x="160" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Compare f(n) vs n^(log_b a)</text>
      <text x="160" y="92" fill="#94a3b8" font-size="11" text-anchor="middle">Equal → multiply by log n!</text>
      <rect x="330" y="20" width="290" height="95" rx="8" fill="#1e293b" stroke="#22c55e"/>
      <text x="475" y="45" fill="#4ade80" font-size="13" text-anchor="middle" font-weight="bold">Greedy vs DP Split</text>
      <text x="475" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Greedy: Fractional Knapsack, MST, Huffman</text>
      <text x="475" y="92" fill="#ffa116" font-size="11" text-anchor="middle">DP: 0/1 Knapsack, LCS, MCM, Bellman-Ford</text>
    </svg>`,
    tricks: [
      'If T(n) = T(n-1) + n → sum 1..n = Θ(n²). If T(n) = 2T(n-1) + 1 → Θ(2ⁿ).',
      'Static variable inside a recursive C function is shared by ALL recursive calls!'
    ],
    mistakes: [
      'Applying Greedy to 0/1 Knapsack (Greedy is suboptimal for 0/1 Knapsack!).',
      'Using Master Theorem when a < 1 or b ≤ 1.'
    ],
    problems: [
      {
        id: 'c-algo-p1',
        title: 'Static Variable Recursion Trace',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'int f(int n) { static int r = 0; if (n <= 0) return 1; if (n > 3) { r = n; return f(n-2) + 2; } return f(n-1) + r; }\nWhat does f(5) return?',
        ans: '18',
        hints: ['Trace r carefully! When n=5: r becomes 5, calls f(3)+2.', 'In f(3): r is STILL 5!'],
        approach: [
          'f(5): r=5, returns f(3) + 2.',
          'f(3): returns f(2) + 5.',
          'f(2): returns f(1) + 5.',
          'f(1): returns f(0) + 5.',
          'f(0) = 1 → f(1)=6 → f(2)=11 → f(3)=16 → f(5)=16+2 = 18.'
        ],
        solution: '18.'
      },
      {
        id: 'c-algo-p2',
        title: 'Master Theorem Case 1',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'Solve the recurrence T(n) = 4T(n/2) + n:',
        opts: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(n² log n)'],
        ans: 'C',
        hints: ['Compute n^(log_2 4) = n².'],
        approach: ['f(n) = n is polynomially smaller than n² (Case 1) → T(n) = Θ(n²).'],
        solution: 'Θ(n²) (C).'
      },
      {
        id: 'c-algo-p3',
        title: 'Matrix Chain Multiplication Cost',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Three matrices A₁(10×20), A₂(20×5), A₃(5×30) are multiplied. What is the MINIMUM scalar multiplications needed?',
        ans: '2500',
        hints: ['Compare ((A₁A₂)A₃) vs (A₁(A₂A₃)).'],
        approach: [
          'Option 1: (A₁A₂)A₃ = 10×20×5 + 10×5×30 = 1000 + 1500 = 2500.',
          'Option 2: A₁(A₂A₃) = 20×5×30 + 10×20×30 = 3000 + 6000 = 9000.',
          'Min = 2500.'
        ],
        solution: '2500.'
      }
    ]
  },
  {
    id: 'cs-discrete',
    title: 'Discrete Mathematics: Relations, Graphs & Combinatorics (CS)',
    chapter: 'CS Core • Discrete Math',
    paper: 'CS',
    priority: 'HIGH ★★',
    difficulty: 'MEDIUM',
    marks: '7–9 Marks (CS)',
    intuition: 'Discrete Math gives clean counting formulas: Handshaking lemma for graphs, Euler formula for planar graphs, and Pigeonhole Principle.',
    tenglishTip: 'Chudu Mukesh! Graph Theory lo 3 formulas chalu: Σdeg = 2E, Planar V − E + F = 2, and Tree has (V−1) edges. Relations lo Reflexive, Symmetric, Antisymmetric, Transitive table okkasari revise cheste 4 marks easy!',
    concepts: [
      {
        heading: '1. Relations, Equivalence & Partial Orders (Posets)',
        detail:
          '• On set of size n: Total relations = 2^(n²). Reflexive = 2^(n²−n). Symmetric = 2^(n(n+1)/2).\n' +
          '• Equivalence Relation = Reflexive + Symmetric + Transitive (partitions set into disjoint equivalence classes; count = Bell number).\n' +
          '• Partial Order (Poset) = Reflexive + Antisymmetric + Transitive (represented by Hasse Diagram).',
        quickCheck: {
          q: 'How many reflexive relations exist on a set of 3 elements?',
          opts: ['8', '64', '512', '16'],
          ans: 'B',
          exp: '2^(n² − n) = 2^(9 − 3) = 2^6 = 64.'
        }
      },
      {
        heading: '2. Graph Theory & Combinatorics Essentials',
        detail:
          '• Handshaking Lemma: Σ deg(v) = 2|E| (number of odd-degree vertices is ALWAYS even!).\n' +
          '• Connected Planar Graph: V − E + F = 2; and E ≤ 3V − 6 (if triangle-free / bipartite: E ≤ 2V − 4).\n' +
          '• Eulerian Circuit exists iff connected & ALL vertices have even degree.\n' +
          '• Bipartite Graph ↔ No odd-length cycles (2-colorable).',
        quickCheck: {
          q: 'A connected planar graph has 6 vertices and 10 edges. How many faces (regions) does it have?',
          opts: ['4', '5', '6', '8'],
          ans: 'C',
          exp: 'V − E + F = 2 → 6 − 10 + F = 2 → F = 6.'
        }
      }
    ],
    diagramSvg: `<svg viewBox="0 0 640 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="280" height="90" rx="8" fill="#1e293b" stroke="#3b82f6"/>
      <text x="160" y="45" fill="#38bdf8" font-size="13" text-anchor="middle" font-weight="bold">Relations on n Elements</text>
      <text x="160" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Reflexive: 2^(n²-n) | Symmetric: 2^(n(n+1)/2)</text>
      <text x="160" y="92" fill="#94a3b8" font-size="11" text-anchor="middle">Equivalence = R + S + T | Poset = R + AntiS + T</text>
      <rect x="330" y="20" width="290" height="90" rx="8" fill="#1e293b" stroke="#ffa116"/>
      <text x="475" y="45" fill="#ffa116" font-size="13" text-anchor="middle" font-weight="bold">Graph Theory Shortcuts</text>
      <text x="475" y="70" fill="#e2e8f0" font-size="11" text-anchor="middle">Σdeg(v) = 2|E| | Planar: V - E + F = 2</text>
      <text x="475" y="92" fill="#4ade80" font-size="11" text-anchor="middle">Tree: E = V - 1 | Bipartite ↔ No Odd Cycle</text>
    </svg>`,
    tricks: [
      'A relation can be BOTH Symmetric AND Antisymmetric (e.g., Identity relation {(1,1), (2,2)}).',
      'K_n complete graph has n(n-1)/2 edges and chromatic number n.'
    ],
    mistakes: [
      'Thinking Antisymmetric means "not symmetric" — they are NOT opposites!'
    ],
    problems: [
      {
        id: 'disc-p1',
        title: 'Handshaking Lemma Degree Count',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'A graph has 21 edges, 3 vertices of degree 4, and all remaining vertices of degree 3. Total number of vertices in the graph?',
        ans: '13',
        hints: ['Sum of degrees = 2 × 21 = 42.', '3(4) + k(3) = 42.'],
        approach: ['12 + 3k = 42 → 3k = 30 → k = 10.', 'Total vertices = 3 + 10 = 13.'],
        solution: '13 vertices.'
      },
      {
        id: 'disc-p2',
        title: 'Pigeonhole Principle Guarantee',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'What is the minimum number of students needed in a class to guarantee that at least 3 students were born in the same month?',
        ans: '25',
        hints: ['12 months = 12 pigeonholes. Worst case: 2 per month = 24.'],
        approach: ['2 × 12 + 1 = 25 students.'],
        solution: '25.'
      }
    ]
  }
];
