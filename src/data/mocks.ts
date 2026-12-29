import { MockTest, MockQuestion } from '../types';
import { DA_MOCKS, PYQ_BANK } from './daMocksData';

export { PYQ_BANK };

export const CS_HIGH_YIELD_MOCK: MockTest = {
  id: 'cs-mock-1',
  title: 'CS High-Yield Sprint Mock (Vols 7–9)',
  subtitle: '20 Real CS1/CS2 PYQs & Practice • Digital Logic, COA, OS, CN, C, TOC • 45 Min',
  paper: 'CS',
  difficulty: 'CS Core',
  durationMin: 45,
  questions: [
    { n: 1, sec: 'CS', type: 'NAT', m: 1, q: 'Decimal magnitude of 8-bit 2’s complement 11101100?', ans: '20', sol: '-128 + 64 + 32 + 8 + 4 = -20 → magnitude 20.' },
    { n: 2, sec: 'CS', type: 'NAT', m: 1, q: 'Minimum flip-flops needed for a mod-10 counter?', ans: '4', sol: '2^3 = 8 < 10 ≤ 16 = 2^4 → 4.' },
    { n: 3, sec: 'CS', type: 'NAT', m: 2, q: 'Tag bits for 64 KB 4-way cache, 64-byte blocks, 32-bit address?', ans: '18', sol: 'Offset 6, sets 256 (index 8) → 32 - 14 = 18.' },
    { n: 4, sec: 'CS', type: 'NAT', m: 1, q: 'AMAT (ns) for hit time 1 ns, miss rate 10%, miss penalty 20 ns?', ans: '3', sol: '1 + 0.1 × 20 = 3.' },
    { n: 5, sec: 'CS', type: 'NAT', m: 1, q: '4 processes need at most 3 instances each. Minimum instances to rule out deadlock?', ans: '9', sol: '4×(3-1) + 1 = 9.' },
    { n: 6, sec: 'CS', type: 'NAT', m: 1, q: 'New processes created by three fork() calls in sequence?', ans: '7', sol: '2^3 - 1 = 7.' },
    { n: 7, sec: 'CS', type: 'NAT', m: 2, q: 'Effective access time (ns) with TLB 10 ns, memory 100 ns, hit ratio 0.9?', ans: '120', sol: '0.9(110) + 0.1(210) = 120.' },
    { n: 8, sec: 'CS', type: 'NAT', m: 1, q: 'Usable IPv4 hosts in a /26 subnet?', ans: '62', sol: '64 - 2 = 62.' },
    { n: 9, sec: 'CS', type: 'NAT', m: 1, q: 'Largest Selective Repeat window with 4 sequence bits?', ans: '8', sol: '2^(4-1) = 8.' },
    { n: 10, sec: 'CS', type: 'NAT', m: 2, q: 'Packet 1000 bits at 100 kbps, propagation 100 ms. Window for full use?', ans: '21', sol: 'Tt = 10 ms, a = 10 → W = 1 + 2a = 21.' },
    { n: 11, sec: 'CS', type: 'NAT', m: 2, q: 'int arr[5]={30,50,10}; ptr=&arr[0]+1; a=*ptr; (*ptr)++; ptr++; print(a + *ptr + arr[1]);', ans: '111', sol: '50 + 10 + 51 = 111.' },
    { n: 12, sec: 'CS', type: 'NAT', m: 1, q: 'Minimal DFA states for strings over {a,b} ending in ab?', ans: '3', sol: 'Start, just saw a, just saw ab → 3.' },
    { n: 13, sec: 'CS', type: 'NAT', m: 1, q: 'Maximum DFA states from a 4-state NFA?', ans: '16', sol: '2^4 = 16.' },
    { n: 14, sec: 'CS', type: 'MCQ', m: 1, q: 'Most powerful LR parser?', opts: ['SLR(1)', 'LALR(1)', 'CLR(1)', 'LR(0)'], ans: 'C', sol: 'LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1).' },
    { n: 15, sec: 'CS', type: 'NAT', m: 2, q: 'R(A,B,C,D) has candidate keys AB and AC. Total superkeys?', ans: '6', sol: '4 + 4 - 2 = 6.' },
    { n: 16, sec: 'CS', type: 'MCQ', m: 1, q: 'T(n) = 3T(n/3) + n is', opts: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(log n)'], ans: 'B', sol: 'Case 2 of Master Theorem: c = 1 → Θ(n log n).' },
    { n: 17, sec: 'CS', type: 'NAT', m: 1, q: 'Edges in a forest with 20 vertices and 4 trees?', ans: '16', sol: '20 - 4 = 16.' },
    { n: 18, sec: 'CS', type: 'NAT', m: 2, q: 'Matchings (including empty) of a path on 8 vertices?', ans: '34', sol: 'Fibonacci: m(0)=1, m(1)=1, ..., m(8)=34.' },
    { n: 19, sec: 'CS', type: 'NAT', m: 1, q: 'Semaphore starts at 7; 20 P and 15 V complete. Final value?', ans: '2', sol: '7 - 20 + 15 = 2.' },
    { n: 20, sec: 'CS', type: 'NAT', m: 1, q: 'Minimum Ethernet frame in bits at 10 Mbps with one-way propagation 25.6 µs?', ans: '512', sol: '10 Mbps × 51.2 µs = 512 bits.' }
  ]
};

export const MINI_MOCKS: MockTest[] = [
  {
    id: 'mini-ga',
    title: 'Mini Sprint: General Aptitude (15M)',
    subtitle: '10 High-Yield GA Questions • 20 Min • Instant Boost',
    paper: 'BOTH',
    difficulty: 'Easy Scoring',
    durationMin: 20,
    questions: DA_MOCKS[0].questions.slice(0, 10)
  },
  {
    id: 'mini-prob',
    title: 'Mini Sprint: Probability & Stats',
    subtitle: '10 Core Prob/Stats Questions • 25 Min',
    paper: 'DA',
    difficulty: 'High Weightage',
    durationMin: 25,
    questions: DA_MOCKS[2].questions.filter(q => (q.n >= 11 && q.n <= 14) || (q.n >= 36 && q.n <= 40)).map((q, i) => ({ ...q, n: i + 1 }))
  },
  {
    id: 'mini-db-py',
    title: 'Mini Sprint: Databases & Python',
    subtitle: '10 Easy-Scoring DB & Python Questions • 20 Min',
    paper: 'DA',
    difficulty: 'Easy Scoring',
    durationMin: 20,
    questions: DA_MOCKS[2].questions.filter(q => [20, 21, 27, 28, 29, 46, 47, 48, 52, 53].includes(q.n)).map((q, i) => ({ ...q, n: i + 1 }))
  }
];

export const ALL_MOCKS: MockTest[] = [...DA_MOCKS, CS_HIGH_YIELD_MOCK, ...MINI_MOCKS];

export function buildCustomMock(mode: 'MIXED' | 'EASY_GA' | 'HARD_2M', count: number): MockTest {
  const pool: MockQuestion[] = [];
  DA_MOCKS.forEach(m => {
    m.questions.forEach(q => {
      if (mode === 'EASY_GA' && q.sec === 'GA') pool.push(q);
      else if (mode === 'HARD_2M' && q.m === 2) pool.push(q);
      else if (mode === 'MIXED') pool.push(q);
    });
  });
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count).map((q, idx) => ({ ...q, n: idx + 1 }));
  return {
    id: `custom-${Date.now()}`,
    title: `Custom ${mode === 'EASY_GA' ? 'Aptitude' : mode === 'HARD_2M' ? '2-Mark Hard' : 'Mixed DA'} Practice (${count} Qs)`,
    subtitle: `Generated Practice Set • ${count} Questions • Tutor/Exam Ready`,
    paper: 'DA',
    difficulty: 'Custom',
    durationMin: Math.max(15, count * 2),
    questions: shuffled
  };
}
