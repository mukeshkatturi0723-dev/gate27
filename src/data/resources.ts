export interface ExternalResource {
  title: string;
  provider: string;
  paper: 'DA' | 'CS' | 'BOTH';
  type: 'Official' | 'Video Lectures' | 'PYQ Archive' | 'Notes & Quizzes';
  url: string;
  whyUse: string;
}

export const ALL_INDIA_RESOURCES: ExternalResource[] = [
  {
    title: 'GATE 2027 Official Portal (IIT Madras)',
    provider: 'IIT Madras',
    paper: 'BOTH',
    type: 'Official',
    url: 'https://gate2027.iitm.ac.in',
    whyUse: 'Official 2027 CS & DA syllabus PDFs, exam dates (CS 6-7 Feb, DA 14 Feb), city allotment (4 Jan), and admit card.'
  },
  {
    title: 'GOAPS 2027 Candidate Login Portal',
    provider: 'IIT Madras',
    paper: 'BOTH',
    type: 'Official',
    url: 'https://goaps.iitm.ac.in',
    whyUse: 'Confirm both CS and DA papers on your application, download admit card, and check results (19 March 2027).'
  },
  {
    title: 'Official GATE Previous Year Papers & Keys (2007–2026)',
    provider: 'IIT Madras / Organizing IITs',
    paper: 'BOTH',
    type: 'PYQ Archive',
    url: 'https://gate2027.iitm.ac.in/download.html',
    whyUse: 'Download official DA 2024–2026 and CS 2015–2026 master PDFs and official answer keys.'
  },
  {
    title: 'GateOverflow PYQ Archive & Virtual Books',
    provider: 'GateOverflow Community',
    paper: 'BOTH',
    type: 'PYQ Archive',
    url: 'https://gateoverflow.in',
    whyUse: 'India’s #1 free topic-wise GATE PYQ bank with peer-verified solutions, edge cases, and free downloadable PDF books.'
  },
  {
    title: 'NPTEL: Introduction to Machine Learning (Prof. B. Ravindran, IITM)',
    provider: 'NPTEL / IIT Madras',
    paper: 'DA',
    type: 'Video Lectures',
    url: 'https://nptel.ac.in/courses/106106139',
    whyUse: 'Taught by IIT Madras (the GATE 2027 organizing institute!). Best conceptual clarity for Regression, SVM, Trees, and PCA.'
  },
  {
    title: 'NPTEL: Data Structures & Algorithms (Prof. Naveen Garg, IITD)',
    provider: 'NPTEL / IIT Delhi',
    paper: 'BOTH',
    type: 'Video Lectures',
    url: 'https://nptel.ac.in/courses/106102064',
    whyUse: 'Gold-standard lectures for Trees, Hashing, Graphs, Sorting, and Asymptotic Complexity.'
  },
  {
    title: 'GeeksforGeeks GATE DA Tutorial & Quizzes',
    provider: 'GeeksforGeeks',
    paper: 'DA',
    type: 'Notes & Quizzes',
    url: 'https://www.geeksforgeeks.org/gate-data-science-and-artificial-intelligence-tutorial/',
    whyUse: 'Topic-by-topic concise notes and free subject quizzes tailored specifically to the GATE DA syllabus.'
  },
  {
    title: 'GeeksforGeeks GATE CS Notes & Last-Minute Sheets',
    provider: 'GeeksforGeeks',
    paper: 'CS',
    type: 'Notes & Quizzes',
    url: 'https://www.geeksforgeeks.org/gate-cs-notes-gq/',
    whyUse: 'Fast revision notes and quizzes for Digital Logic, COA, OS, Computer Networks, TOC, and Compiler Design.'
  },
  {
    title: 'NPTEL: Probability & Statistics (Prof. Somesh Kumar, IIT Kharagpur)',
    provider: 'NPTEL / IIT Kharagpur',
    paper: 'DA',
    type: 'Video Lectures',
    url: 'https://nptel.ac.in/courses/111105041',
    whyUse: 'Covers the #1 weightage GATE DA subject (21 marks): Random Variables, Distributions, CLT, and Hypothesis Testing.'
  },
  {
    title: '3Blue1Brown: Essence of Linear Algebra',
    provider: '3Blue1Brown',
    paper: 'DA',
    type: 'Video Lectures',
    url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
    whyUse: 'Visual intuition for Rank, Nullity, Eigenvalues, Determinants, and SVD in under 3 hours total.'
  },
  {
    title: 'MIT 18.06 Linear Algebra (Prof. Gilbert Strang)',
    provider: 'MIT OpenCourseWare',
    paper: 'DA',
    type: 'Video Lectures',
    url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
    whyUse: 'Deep clarity on Ax = b, Projections, Least Squares, Orthogonal Matrices, and Positive Definiteness.'
  },
  {
    title: 'NPTEL: Database Management System (Prof. Partha Pratim Das, IIT KGP)',
    provider: 'NPTEL / IIT Kharagpur',
    paper: 'BOTH',
    type: 'Video Lectures',
    url: 'https://nptel.ac.in/courses/106105175',
    whyUse: 'Comprehensive coverage of ER Diagrams, Relational Algebra, SQL, Normal Forms, and B+ Tree indexing.'
  },
  {
    title: 'NPTEL: Programming, Data Structures & Algorithms using Python (IIT Madras)',
    provider: 'NPTEL / IIT Madras',
    paper: 'DA',
    type: 'Video Lectures',
    url: 'https://nptel.ac.in/courses/106106145',
    whyUse: 'IIT Madras Python + DSA course matching GATE DA output tracing, recursion, sorting, and graph traversal.'
  },
  {
    title: 'NPTEL: Artificial Intelligence Search Methods (Prof. Deepak Khemani, IITM)',
    provider: 'NPTEL / IIT Madras',
    paper: 'DA',
    type: 'Video Lectures',
    url: 'https://nptel.ac.in/courses/106106126',
    whyUse: 'Best resource for A* admissibility/consistency, Minimax, Alpha-Beta Pruning, and Logic.'
  },
  {
    title: 'GateOverflow GATE DA 2024–2026 Solved Papers',
    provider: 'GateOverflow',
    paper: 'DA',
    type: 'PYQ Archive',
    url: 'https://gateoverflow.in/exam/gate-da-2024',
    whyUse: 'Official GATE DA past papers with community-verified step-by-step solutions and edge-case discussions.'
  },
  {
    title: 'GATE Virtual Scientific Calculator Simulator',
    provider: 'TCS iON / GATE Practice',
    paper: 'BOTH',
    type: 'Official',
    url: 'https://www.tcsion.com/OnlineAssessment/ScientificCalculator/Calculator.html',
    whyUse: 'Practice NAT numericals using the exact TCS iON calculator interface used in GATE 2027.'
  },
  {
    title: 'NPTEL: Operating Systems Fundamentals (Prof. Santanu Chattopadhyay, IIT KGP)',
    provider: 'NPTEL / IIT Kharagpur',
    paper: 'CS',
    type: 'Video Lectures',
    url: 'https://nptel.ac.in/courses/106105214',
    whyUse: 'High-yield CS lectures for CPU Scheduling, Semaphores, Deadlock, Paging, and TLB.'
  },
  {
    title: 'NPTEL: Computer Networks (Prof. Sujoy Ghosh, IIT Kharagpur)',
    provider: 'NPTEL / IIT Kharagpur',
    paper: 'CS',
    type: 'Video Lectures',
    url: 'https://nptel.ac.in/courses/106105081',
    whyUse: 'Master IPv4 CIDR subnetting, TCP congestion control, Sliding Window, and CRC for GATE CS.'
  },
  {
    title: 'StatQuest with Josh Starmer (ML & Statistics)',
    provider: 'StatQuest',
    paper: 'DA',
    type: 'Notes & Quizzes',
    url: 'https://statquest.org/',
    whyUse: 'Crystal-clear visual explanations for PCA, SVM, Ridge/Lasso, ROC-AUC, p-values, and Naive Bayes.'
  }
];
