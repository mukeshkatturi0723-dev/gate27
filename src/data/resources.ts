export type ResourceSubject =
  | 'General & PYQs'
  | 'Reference PDFs & Sheets'
  | 'Databases'
  | 'Python & DSA'
  | 'Probability & Stats'
  | 'Linear Algebra & Calculus'
  | 'ML & AI'
  | 'CS Core';

export interface ExternalResource {
  title: string;
  provider: string;
  paper: 'DA' | 'CS' | 'BOTH';
  type: 'Official' | 'Video Lectures' | 'PYQ Archive' | 'Notes & Quizzes';
  subject: ResourceSubject;
  url: string;
  whyUse: string;
}

export const ALL_INDIA_RESOURCES: ExternalResource[] = [
  {
    title: 'GATE 2027 Official Portal (IIT Madras)',
    provider: 'IIT Madras',
    paper: 'BOTH',
    type: 'Official',
    subject: 'General & PYQs',
    url: 'https://gate2027.iitm.ac.in',
    whyUse: 'Official 2027 CS & DA syllabus PDFs, exam dates (CS 6-7 Feb, DA 14 Feb), city allotment (4 Jan), and admit card.'
  },
  {
    title: 'GOAPS 2027 Candidate Login Portal',
    provider: 'IIT Madras',
    paper: 'BOTH',
    type: 'Official',
    subject: 'General & PYQs',
    url: 'https://goaps.iitm.ac.in',
    whyUse: 'Confirm both CS and DA papers on your application, download admit card, and check results (19 March 2027).'
  },
  {
    title: 'Official GATE Previous Year Papers & Keys (2007–2026)',
    provider: 'IIT Madras / Organizing IITs',
    paper: 'BOTH',
    type: 'PYQ Archive',
    subject: 'General & PYQs',
    url: 'https://gate2027.iitm.ac.in/download.html',
    whyUse: 'Download official DA 2024–2026 and CS 2015–2026 master PDFs and official answer keys.'
  },
  {
    title: 'GATE Virtual Scientific Calculator Simulator',
    provider: 'TCS iON / GATE Practice',
    paper: 'BOTH',
    type: 'Official',
    subject: 'General & PYQs',
    url: 'https://www.tcsion.com/OnlineAssessment/ScientificCalculator/Calculator.html',
    whyUse: 'Practice NAT numericals using the exact TCS iON calculator interface used in GATE 2027.'
  },
  {
    title: 'GateOverflow PYQ Archive & Virtual Books',
    provider: 'GateOverflow Community',
    paper: 'BOTH',
    type: 'PYQ Archive',
    subject: 'General & PYQs',
    url: 'https://gateoverflow.in',
    whyUse: 'India’s #1 free topic-wise GATE PYQ bank with peer-verified solutions, edge cases, and free downloadable PDF books.'
  },
  {
    title: 'GateOverflow GATE DA 2024–2026 Solved Papers',
    provider: 'GateOverflow',
    paper: 'DA',
    type: 'PYQ Archive',
    subject: 'General & PYQs',
    url: 'https://gateoverflow.in/exam/gate-da-2024',
    whyUse: 'Official GATE DA past papers with community-verified step-by-step solutions and edge-case discussions.'
  },
  {
    title: 'GeeksforGeeks GATE DA Tutorial & Quizzes',
    provider: 'GeeksforGeeks',
    paper: 'DA',
    type: 'Notes & Quizzes',
    subject: 'General & PYQs',
    url: 'https://www.geeksforgeeks.org/gate-data-science-and-artificial-intelligence-tutorial/',
    whyUse: 'Topic-by-topic concise notes and free subject quizzes tailored specifically to the GATE DA syllabus.'
  },
  {
    title: 'GeeksforGeeks GATE CS Notes & Last-Minute Sheets',
    provider: 'GeeksforGeeks',
    paper: 'CS',
    type: 'Notes & Quizzes',
    subject: 'CS Core',
    url: 'https://www.geeksforgeeks.org/gate-cs-notes-gq/',
    whyUse: 'Fast revision notes and quizzes for Digital Logic, COA, OS, Computer Networks, TOC, and Compiler Design.'
  },
  {
    title: 'NPTEL: Database Management System (Prof. Partha Pratim Das, IIT KGP)',
    provider: 'NPTEL / IIT Kharagpur',
    paper: 'BOTH',
    type: 'Video Lectures',
    subject: 'Databases',
    url: 'https://nptel.ac.in/courses/106105175',
    whyUse: 'Comprehensive coverage of ER Diagrams, Relational Algebra, SQL, Normal Forms, and B+ Tree indexing.'
  },
  {
    title: 'SQLBolt: Interactive SQL Practice Lessons',
    provider: 'SQLBolt',
    paper: 'BOTH',
    type: 'Notes & Quizzes',
    subject: 'Databases',
    url: 'https://sqlbolt.com/',
    whyUse: 'Hands-on interactive SQL queries (SELECT, JOIN, GROUP BY, HAVING, NULLs) for fast Day 1–2 mastery.'
  },
  {
    title: 'NPTEL: Programming, Data Structures & Algorithms using Python (IIT Madras)',
    provider: 'NPTEL / IIT Madras',
    paper: 'DA',
    type: 'Video Lectures',
    subject: 'Python & DSA',
    url: 'https://nptel.ac.in/courses/106106145',
    whyUse: 'IIT Madras Python + DSA course matching GATE DA output tracing, recursion, sorting, and graph traversal.'
  },
  {
    title: 'NPTEL: Data Structures & Algorithms (Prof. Naveen Garg, IITD)',
    provider: 'NPTEL / IIT Delhi',
    paper: 'BOTH',
    type: 'Video Lectures',
    subject: 'Python & DSA',
    url: 'https://nptel.ac.in/courses/106102064',
    whyUse: 'Gold-standard lectures for Trees, Hashing, Graphs, Sorting, and Asymptotic Complexity.'
  },
  {
    title: 'Python Tutor: Live Step-by-Step Code Visualizer',
    provider: 'Python Tutor',
    paper: 'DA',
    type: 'Notes & Quizzes',
    subject: 'Python & DSA',
    url: 'https://pythontutor.com/visualize.html',
    whyUse: 'Visualize mutability, nested list aliasing, recursion frames, and closures step by step.'
  },
  {
    title: 'NPTEL: Probability & Statistics (Prof. Somesh Kumar, IIT Kharagpur)',
    provider: 'NPTEL / IIT Kharagpur',
    paper: 'DA',
    type: 'Video Lectures',
    subject: 'Probability & Stats',
    url: 'https://nptel.ac.in/courses/111105041',
    whyUse: 'Covers the #1 weightage GATE DA subject (21 marks): Random Variables, Distributions, CLT, and Hypothesis Testing.'
  },
  {
    title: 'StatQuest with Josh Starmer (ML & Statistics)',
    provider: 'StatQuest',
    paper: 'DA',
    type: 'Notes & Quizzes',
    subject: 'Probability & Stats',
    url: 'https://statquest.org/',
    whyUse: 'Crystal-clear visual explanations for PCA, SVM, Ridge/Lasso, ROC-AUC, p-values, and Naive Bayes.'
  },
  {
    title: '3Blue1Brown: Essence of Linear Algebra',
    provider: '3Blue1Brown',
    paper: 'DA',
    type: 'Video Lectures',
    subject: 'Linear Algebra & Calculus',
    url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
    whyUse: 'Visual intuition for Rank, Nullity, Eigenvalues, Determinants, and SVD in under 3 hours total.'
  },
  {
    title: 'MIT 18.06 Linear Algebra (Prof. Gilbert Strang)',
    provider: 'MIT OpenCourseWare',
    paper: 'DA',
    type: 'Video Lectures',
    subject: 'Linear Algebra & Calculus',
    url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
    whyUse: 'Deep clarity on Ax = b, Projections, Least Squares, Orthogonal Matrices, and Positive Definiteness.'
  },
  {
    title: '3Blue1Brown: Essence of Calculus',
    provider: '3Blue1Brown',
    paper: 'DA',
    type: 'Video Lectures',
    subject: 'Linear Algebra & Calculus',
    url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr',
    whyUse: 'Intuitive mastery of Limits, Derivatives, Chain Rule, Optimization, and Taylor Series.'
  },
  {
    title: 'NPTEL: Introduction to Machine Learning (Prof. B. Ravindran, IITM)',
    provider: 'NPTEL / IIT Madras',
    paper: 'DA',
    type: 'Video Lectures',
    subject: 'ML & AI',
    url: 'https://nptel.ac.in/courses/106106139',
    whyUse: 'Taught by IIT Madras (the GATE 2027 organizing institute!). Best conceptual clarity for Regression, SVM, Trees, and PCA.'
  },
  {
    title: 'Stanford CS229: Machine Learning Lecture Notes',
    provider: 'Stanford University',
    paper: 'DA',
    type: 'Notes & Quizzes',
    subject: 'ML & AI',
    url: 'https://cs229.stanford.edu/main_notes.pdf',
    whyUse: 'Concise mathematical reference for Gradient Descent, Logistic Regression, SVM, k-Means, and PCA.'
  },
  {
    title: 'NPTEL: Artificial Intelligence Search Methods (Prof. Deepak Khemani, IITM)',
    provider: 'NPTEL / IIT Madras',
    paper: 'DA',
    type: 'Video Lectures',
    subject: 'ML & AI',
    url: 'https://nptel.ac.in/courses/106106126',
    whyUse: 'Best resource for A* admissibility/consistency, Minimax, Alpha-Beta Pruning, and Logic.'
  },
  {
    title: 'NPTEL: Operating Systems Fundamentals (Prof. Santanu Chattopadhyay, IIT KGP)',
    provider: 'NPTEL / IIT Kharagpur',
    paper: 'CS',
    type: 'Video Lectures',
    subject: 'CS Core',
    url: 'https://nptel.ac.in/courses/106105214',
    whyUse: 'High-yield CS lectures for CPU Scheduling, Semaphores, Deadlock, Paging, and TLB.'
  },
  {
    title: 'NPTEL: Computer Networks (Prof. Sujoy Ghosh, IIT Kharagpur)',
    provider: 'NPTEL / IIT Kharagpur',
    paper: 'CS',
    type: 'Video Lectures',
    subject: 'CS Core',
    url: 'https://nptel.ac.in/courses/106105081',
    whyUse: 'Master IPv4 CIDR subnetting, TCP congestion control, Sliding Window, and CRC for GATE CS.'
  },
  {
    title: 'NPTEL: Computer Organization & Architecture (IIT Kharagpur)',
    provider: 'NPTEL / IIT Kharagpur',
    paper: 'CS',
    type: 'Video Lectures',
    subject: 'CS Core',
    url: 'https://nptel.ac.in/courses/106105165',
    whyUse: 'Master Pipelining hazards, Cache Mapping, AMAT, and Instruction Formats for GATE CS.'
  },
  {
    title: 'GATE DA 2024–2026 Subject-Wise Question Bank (195 Official PYQs)',
    provider: 'Shared Reference PDF (IISc / IITR / IITG)',
    paper: 'DA',
    type: 'PYQ Archive',
    subject: 'Reference PDFs & Sheets',
    url: 'https://gate2027.iitm.ac.in/download.html',
    whyUse: '195 original GATE DA 2024–2026 questions grouped by topic with 3-year average marks analysis (Prob 18.3, PDSA 16.0, GA 15.0, ML 13.7, DBMS 12.0).'
  },
  {
    title: 'GATE CS 2027: 45-Day Sprint Plan & High-Yield Cheat Sheets',
    provider: 'Shared Reference PDF',
    paper: 'CS',
    type: 'Notes & Quizzes',
    subject: 'Reference PDFs & Sheets',
    url: 'https://gateoverflow.in',
    whyUse: '120-min daily study method (55m Concept + 50m PYQ + 15m Active Recall), 60% mastery rule, and cheat sheets for DSA, DBMS, OS, LA, and Digital Logic.'
  },
  {
    title: 'Quantitative Aptitude Formula & Shortcut Visual Sheets (13 Topics)',
    provider: 'Shared Reference PDF',
    paper: 'BOTH',
    type: 'Notes & Quizzes',
    subject: 'Reference PDFs & Sheets',
    url: 'https://www.geeksforgeeks.org/gate-cs-notes-gq/',
    whyUse: 'Visual cheat sheets for Logs, Indices, AP/GP, Time & Work (LCM method), Number System, Percentages, Mixture/Alligation, P&C, Trains, and DI.'
  },
  {
    title: 'NPTEL: Digital Circuits & Logic Design (IIT Madras)',
    provider: 'NPTEL / IIT Madras',
    paper: 'CS',
    type: 'Video Lectures',
    subject: 'CS Core',
    url: 'https://nptel.ac.in/courses/106106092',
    whyUse: 'Fast, clear coverage of Boolean Algebra, K-Maps, MUX, Flip-Flops, and Sequential Counters.'
  }
];
