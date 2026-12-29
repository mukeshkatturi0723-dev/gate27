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
  }
];
