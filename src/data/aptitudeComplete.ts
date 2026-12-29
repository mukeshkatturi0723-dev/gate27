import { TopicExpansion } from './topicExpansions';

export const APTITUDE_COMPLETE_EXPANSIONS: Record<string, TopicExpansion> = {
  'ga-quant': {
    extraConcepts: [
      {
        heading: '3. Number System, Cyclicity (Last Digit) & Remainder Theorem',
        detail:
          '• Last Digit (Unit Digit) Cyclicity: Every digit 0–9 repeats its last digit every 4 powers (or fewer)! Shortcut: For a^n, compute r = n mod 4 (if r = 0, use 4), then find unit digit of (last_digit(a))^r.\n' +
          '  - 0, 1, 5, 6 → ALWAYS same unit digit!\n' +
          '  - 4: odd power → 4, even power → 6.  9: odd power → 9, even power → 1.\n' +
          '  - 2, 3, 7, 8 → cycle of 4 (e.g., 7¹=7, 7²=9, 7³=3, 7⁴=1).\n' +
          '• Trailing Zeros in n!: Count powers of 5 → ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...\n' +
          '• Remainder Shortcut: (a × b) mod m = [(a mod m) × (b mod m)] mod m. Use negative remainders (e.g., 9 ≡ -1 mod 10) to simplify powers fast!',
        quickCheck: {
          q: 'What is the unit digit of 7^2027?',
          opts: ['1', '3', '7', '9'],
          ans: 'B',
          exp: '2027 mod 4 = 3. 7³ = 343 → unit digit is 3.'
        }
      },
      {
        heading: '4. Ratios, Mixtures & Alligation Cross-Method',
        detail:
          '• Alligation Rule (for mixing two items of price/concentration C₁ and C₂ to get mean C_m):\n' +
          '  Quantity₁ / Quantity₂ = (C₂ − C_m) / (C_m − C₁). Draw the X-cross diagram!\n' +
          '• Repeated Replacement Formula: If a vessel of V litres of pure milk has R litres drawn and replaced with water n times, final milk = V × (1 − R/V)ⁿ.\n' +
          '• Partnership Profit Ratio = (Investment₁ × Time₁) : (Investment₂ × Time₂).',
        quickCheck: {
          q: 'In what ratio must ₹40/kg rice be mixed with ₹70/kg rice to get a mixture worth ₹50/kg?',
          opts: ['1:2', '2:1', '3:1', '1:3'],
          ans: 'B',
          exp: 'Alligation: (70 - 50) : (50 - 40) = 20 : 10 = 2 : 1.'
        }
      },
      {
        heading: '5. Logarithms, Exponents & AP / GP Series',
        detail:
          '• Log Laws (base > 0, ≠ 1): log(ab) = log a + log b; log(a/b) = log a − log b; log(a^k) = k log a; Base Change: log_b(a) = log(a)/log(b).\n' +
          '• Crucial Trap: log_b(a) is ONLY defined for a > 0, b > 0, b ≠ 1. Always check domain in equation questions!\n' +
          '• AP: T_n = a + (n−1)d; S_n = (n/2)[2a + (n−1)d].\n' +
          '• GP: T_n = ar^(n−1); Infinite GP sum (|r| < 1) = a / (1 − r).',
        quickCheck: {
          q: 'If log₂(x) + log₂(x − 2) = 3, what is x?',
          opts: ['4', '-2', '4 and -2', '8'],
          ans: 'A',
          exp: 'x(x-2) = 2³ = 8 → x² - 2x - 8 = 0 → x = 4 or -2. Since x > 2 for log domain, ONLY x = 4 is valid!'
        }
      },
      {
        heading: '6. Mensuration, Geometry & Data Interpretation (DI)',
        detail:
          '• Scaling Trick: If all linear sides/radius scale by factor k → Area scales by k², Volume scales by k³!\n' +
          '• Circle: Area = πr², Circumference = 2πr. Cylinder Vol = πr²h. Cone Vol = (1/3)πr²h. Sphere Vol = (4/3)πr³, Surface = 4πr².\n' +
          '• Data Interpretation (DI): Always read axis units (%, thousands, millions) FIRST. For "% increase", use (New − Old) / Old × 100. Use fraction equivalents (1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%) to calculate 3× faster without a calculator!',
        quickCheck: {
          q: 'If the radius of a sphere is doubled, by what percentage does its volume increase?',
          opts: ['100%', '300%', '700%', '800%'],
          ans: 'C',
          exp: 'Radius × 2 → Volume × 2³ = 8×. Percentage increase = (8 − 1) × 100% = 700%!'
        }
      }
    ],
    extraTricks: [
      'Percentage-to-Fraction Table: 12.5% = 1/8, 16.67% = 1/6, 20% = 1/5, 25% = 1/4, 33.33% = 1/3, 37.5% = 3/8, 66.67% = 2/3.',
      'LCM Method for Time & Work: Assume Total Work = LCM(days_A, days_B) so you work with integers, never fractions!',
      'Boats & Streams: Speed downstream = B + S, upstream = B − S → Boat speed B = (Down + Up)/2, Stream S = (Down − Up)/2.'
    ],
    extraMistakes: [
      'Forgetting domain check (argument > 0) in logarithmic equations — rejecting negative roots saves 2 marks!',
      'Confusing "volume becomes 8 times" (800%) with "volume increases by 700%".'
    ],
    extraProblems: [
      {
        id: 'ga-p6',
        title: 'Unit Digit of Large Power (Number System)',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'What is the units digit of (13)^2027 + (17)^2026?',
        ans: '6',
        hints: ['Find unit digit of 3^2027 and 7^2026 separately using mod 4.', '2027 mod 4 = 3; 2026 mod 4 = 2.'],
        approach: ['3³ = 27 → unit digit 7.', '7² = 49 → unit digit 9.', '7 + 9 = 16 → unit digit 6.'],
        solution: '6.'
      },
      {
        id: 'ga-p7',
        title: 'Trailing Zeros in Factorial',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'How many trailing zeros are there in 100! (100 factorial)?',
        ans: '24',
        hints: ['Count factors of 5: ⌊100/5⌋ + ⌊100/25⌋ + ⌊100/125⌋.'],
        approach: ['⌊100/5⌋ = 20.', '⌊100/25⌋ = 4.', '20 + 4 = 24 trailing zeros.'],
        solution: '24.'
      },
      {
        id: 'ga-p8',
        title: 'Profit & Loss (Selling Price Equal Trap)',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'A trader sells two laptops for ₹40,000 each. On one he gains 25%, and on the other he loses 25%. What is his overall net gain or loss %?',
        ans: 'C',
        opts: ['No profit no loss', '6.25% gain', '6.25% loss', '12.5% loss'],
        hints: ['When TWO items have the SAME Selling Price, one at +x% and one at −x%, there is ALWAYS a loss of (x²/100)%!'],
        approach: ['Loss % = (25² / 100)% = 625 / 100 = 6.25% loss.'],
        solution: '6.25% loss (C).'
      },
      {
        id: 'ga-p9',
        title: 'Pipes & Cisterns (Leakage Problem)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'A pipe fills a tank in 6 hours. Due to a leak at the bottom, it takes 8 hours to fill the tank. If the tank is full, in how many hours will the leak alone empty it?',
        ans: '24',
        hints: ['Use LCM(6, 8) = 24 units as tank capacity.', 'Fill rate = +4 units/hr; Net rate = +3 units/hr.'],
        approach: ['Leak rate = 4 − 3 = 1 unit/hr.', 'Time for leak to empty 24 units = 24 / 1 = 24 hours.'],
        solution: '24 hours.'
      },
      {
        id: 'ga-p10',
        title: 'Train Crossing Platform (Relative Speed)',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'A 150 m long train running at 72 km/h crosses a 250 m long platform. How many seconds does it take to cross the platform completely?',
        ans: '20',
        hints: ['Convert 72 km/h to m/s by multiplying by 5/18.', 'Total distance = train length + platform length.'],
        approach: ['Speed = 72 × 5/18 = 20 m/s.', 'Total distance = 150 + 250 = 400 m.', 'Time = 400 / 20 = 20 seconds.'],
        solution: '20 seconds.'
      },
      {
        id: 'ga-p11',
        title: 'Mixture & Repeated Replacement',
        difficulty: 'GATE-Level',
        type: 'NAT',
        marks: 2,
        q: 'A container holds 40 litres of pure milk. 4 litres of milk is drawn and replaced with water. This operation is done 2 times in total. How many litres of milk remain in the container?',
        ans: '32.4',
        hints: ['Use V(1 − R/V)ⁿ with V=40, R=4, n=2.'],
        approach: ['40 × (1 − 4/40)² = 40 × (0.9)² = 40 × 0.81 = 32.4 litres.'],
        solution: '32.4 litres.'
      },
      {
        id: 'ga-p12',
        title: 'Logarithm Equation with Domain Check',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'Solve for real x: log₁₀(x + 3) + log₁₀(x − 3) = 1. What is x? (Round to 2 decimals)',
        ans: '4.36',
        hints: ['Combine logs: log₁₀((x+3)(x-3)) = 1 → x² − 9 = 10¹.', 'Take positive root since x > 3.'],
        approach: ['x² − 9 = 10 → x² = 19 → x = √19 ≈ 4.36 (reject −√19 as x−3 < 0).'],
        solution: '4.36 (√19).'
      }
    ]
  },

  'ga-verbal-spatial': {
    extraConcepts: [
      {
        heading: '4. English Grammar: Subject-Verb Agreement, Tenses & Conditionals',
        detail:
          '• "Each / Every / Neither / Either / Everyone" → ALWAYS take a SINGULAR verb (e.g., "Each of the students IS present").\n' +
          '• "Neither A nor B" / "Either A or B" → verb agrees with the NEARER subject B!\n' +
          '• "A number of" = plural verb ("A number of students ARE..."); "The number of" = singular verb ("The number of students IS...").\n' +
          '• Conditionals: Type 2 (hypothetical present): "If I WERE rich, I would..." Type 3 (past unreal): "If he HAD studied, he WOULD HAVE passed."',
        quickCheck: {
          q: 'Choose the correct sentence:',
          opts: [
            'Neither the teacher nor the students was late.',
            'Neither the teacher nor the students were late.',
            'Each of the boys were given a prize.',
            'The number of applicants are increasing.'
          ],
          ans: 'B',
          exp: 'With "Neither A nor B", the verb agrees with the nearer noun "students" (plural → were).'
        }
      },
      {
        heading: '5. Prepositions, Articles & Reading Inference Rules',
        detail:
          '• Common GATE Prepositions: "comprise" (NO "of" in active voice!), "consist OF", "different FROM" (not than), "prefer A TO B" (not than), "capable OF", "comply WITH".\n' +
          '• Articles: Use "an" before vowel SOUNDS ("an honest man", "an M.Tech", "a university").\n' +
          '• Inference/Assumption Questions: Eliminate options with extreme words ("always", "never", "only", "all") unless explicitly stated in the passage!',
        quickCheck: {
          q: 'Fill in the blank: "She prefers classical music ___ pop music."',
          opts: ['than', 'over', 'to', 'from'],
          ans: 'C',
          exp: '"Prefer" ALWAYS takes the preposition "to" (prefer X to Y).'
        }
      },
      {
        heading: '6. Analytical Reasoning: Syllogisms, Blood Relations & Series',
        detail:
          '• Syllogisms: Draw Venn diagrams for ALL possible overlaps. A conclusion is TRUE ONLY if it holds in EVERY valid Venn diagram (not just one!).\n' +
          '• "Some A are B" does NOT imply "Some A are not B".\n' +
          '• Blood Relations: Draw a quick family tree (+ for male, − for female, = for married, | for parent-child).',
        quickCheck: {
          q: 'Statements: All pens are books. Some books are blue. Conclusion I: Some pens are blue. Conclusion II: Some blue are books.',
          opts: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
          ans: 'B',
          exp: 'Some books are blue directly implies Some blue are books (II). Pens and blue need not overlap (I fails).'
        }
      }
    ],
    extraTricks: [
      'Grammar Elimination: Spot "neither...nor", "as well as" (verb agrees with FIRST subject!), and "prefer...to" — these 3 rules cover 60% of GATE Verbal MCQs.',
      'Spatial Paper Folding: Unfold step-by-step in reverse! Every fold line acts like a mirror reflecting all punched holes across that line.',
      'Syllogism "Either-Or" Pair: When both conclusions fail individually, have the SAME subject & predicate, and form a complementary pair (Some + No, or All + Some not), pick "Either I or II".'
    ],
    extraMistakes: [
      'Writing "comprises of" or "discuss about" or "return back" — all three are redundant in GATE English!',
      'Using "would have" inside the IF clause ("If I would have known" is WRONG; use "If I had known").'
    ],
    extraProblems: [
      {
        id: 'gavs-p5',
        title: 'Subject-Verb Agreement ("As well as")',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'The professor, as well as her three PhD students, ___ attending the conference in Chennai.',
        opts: ['are', 'were', 'is', 'have been'],
        ans: 'C',
        hints: ['Phrases like "as well as", "along with", "together with" do NOT make a singular subject plural.'],
        approach: ['The main subject is "The professor" (singular) → singular verb "is".'],
        solution: 'is (C).'
      },
      {
        id: 'gavs-p6',
        title: 'Conditional Grammar Trap',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'If Mukesh ___ earlier, he would have caught the morning train.',
        opts: ['left', 'had left', 'would leave', 'has left'],
        ans: 'B',
        hints: ['Main clause has "would have caught" (Type 3 Conditional).'],
        approach: ['Type 3 pattern: If + Past Perfect (had + V3), ... would have + V3 → "had left".'],
        solution: 'had left (B).'
      },
      {
        id: 'gavs-p7',
        title: 'Painted Cube: 0-Face Painted (Inner Cubes)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'A 5×5×5 cube is painted red on all 6 faces and then cut into 125 unit cubes of 1×1×1. How many unit cubes have NO face painted at all?',
        ans: '27',
        hints: ['Inner unpainted core has dimensions (n−2) × (n−2) × (n−2).'],
        approach: ['(5 − 2)³ = 3³ = 27.'],
        solution: '27.'
      },
      {
        id: 'gavs-p8',
        title: 'Paper Folding & Punching (Spatial)',
        difficulty: 'Medium',
        type: 'NAT',
        marks: 2,
        q: 'A square sheet of paper is folded in half vertically, then folded in half horizontally into a smaller square. A single circular hole is punched through the center of the folded square. How many holes appear when the sheet is completely unfolded?',
        ans: '4',
        hints: ['Each fold in half doubles the number of layers: 1 → 2 → 4 layers.'],
        approach: ['2 folds = 2² = 4 layers. Punching at the center (away from fold edges) creates 4 distinct holes.'],
        solution: '4.'
      },
      {
        id: 'gavs-p9',
        title: 'Logical Deduction / Syllogism',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'Statements: (1) All algorithms are programs. (2) No program is buggy.\nWhich conclusion MUST be true?',
        opts: [
          'Some algorithms are buggy',
          'No algorithm is buggy',
          'All programs are algorithms',
          'Some buggy things are programs'
        ],
        ans: 'B',
        hints: ['Draw nested circles: Algorithms ⊂ Programs, and Programs ∩ Buggy = ∅.'],
        approach: ['Since Algorithms are completely inside Programs, and no Program is buggy, no Algorithm can be buggy.'],
        solution: 'No algorithm is buggy (B).'
      },
      {
        id: 'gavs-p10',
        title: 'Number & Letter Series Pattern',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Find the missing number in the series: 3, 7, 15, 31, 63, ___',
        ans: '127',
        hints: ['Check differences: +4, +8, +16, +32... or 2×prev + 1.'],
        approach: ['2×63 + 1 = 127 (also 2^n − 1 pattern: 2²−1, 2³−1, ..., 2⁷−1 = 127).'],
        solution: '127.'
      }
    ]
  }
};
