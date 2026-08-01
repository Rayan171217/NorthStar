import {
  StudentProfile,
  Opportunity,
  RoadmapMilestone,
  EssayDraft,
  CourseModule,
  SampleConversation,
} from './types';

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  name: 'Aarav Mehta',
  gradeAge: 'Grade 11, age 16',
  school: 'Delhi Public School, R.K. Puram, New Delhi',
  targetPathways: 'US/UK CS + Business programs, backup: IIT via JEE',
  profileScore: 78,
  previousScore: 61,
  streakDays: 14,
  careerDirections: [
    '1. Product-minded Software Engineer',
    '2. Tech Entrepreneur',
    '3. Business Analyst (tech sector)',
  ],
  recommendedSubjects: ['Computer Science', 'Mathematics', 'Economics'],
  signatureAchievement: 'Founded and taught a school coding club; team shipped two Android apps',
  budgetConstraint: 'Mid-range — needs financial aid/scholarship options for study abroad',
  gpa: '96.2% (Grade 10 CBSE)',
  satScore: '1510 (Practice Diagnostic)',
  satTarget: '1560+',
  apCourses: ['AP Computer Science A (Score 5)', 'AP Calculus BC', 'AP Physics C'],
  targetUniversities: [
    {
      id: 'u1',
      name: 'Stanford University',
      country: 'United States',
      program: 'BS Computer Science & Management',
      fitScore: 88,
      tier: 'Reach',
      deadline: 'Nov 1 (REA) / Jan 5 (RD)',
      acceptanceRate: '3.9%',
      location: 'Stanford, CA',
    },
    {
      id: 'u2',
      name: 'Massachusetts Institute of Technology (MIT)',
      country: 'United States',
      program: 'BSc Computer Science and Molecular Engineering',
      fitScore: 84,
      tier: 'Reach',
      deadline: 'Nov 1 (EA) / Jan 1 (RD)',
      acceptanceRate: '3.8%',
      location: 'Cambridge, MA',
    },
    {
      id: 'u3',
      name: 'Imperial College London',
      country: 'United Kingdom',
      program: 'MEng Computing (Software Engineering)',
      fitScore: 94,
      tier: 'Target',
      deadline: 'Oct 15 (UCAS)',
      acceptanceRate: '11.2%',
      location: 'London, UK',
    },
    {
      id: 'u4',
      name: 'University of Cambridge',
      country: 'United Kingdom',
      program: 'BA (Hons) Computer Science',
      fitScore: 89,
      tier: 'Reach',
      deadline: 'Oct 15 (UCAS)',
      acceptanceRate: '9.8%',
      location: 'Cambridge, UK',
    },
    {
      id: 'u5',
      name: 'IIT Bombay',
      country: 'India',
      program: 'B.Tech Computer Science Engineering',
      fitScore: 92,
      tier: 'Target',
      deadline: 'JEE Advanced (June 2027)',
      acceptanceRate: '0.1%',
      location: 'Mumbai, India',
    },
  ],
  extracurriculars: [
    {
      id: 'ec1',
      title: 'Founder & Lead Instructor',
      role: 'Founder',
      organization: 'DPS RK Puram CodeLab',
      hoursPerWeek: 8,
      weeksPerYear: 36,
      impact: 'Built a 45-member coding club; led student devs to publish 2 Google Play Android apps with 1,800+ total active downloads across NCR.',
      tier: 'Tier 1 (National/Global)',
      category: 'Leadership & STEM',
    },
    {
      id: 'ec2',
      title: 'Lead Software & Computer Vision Engineer',
      role: 'Tech Lead',
      organization: 'School Robotics & AI Team',
      hoursPerWeek: 6,
      weeksPerYear: 30,
      impact: 'Designed autonomous OpenCV pathfinding algorithm for national FIRST Tech Challenge team, placing 2nd overall in North India Finals.',
      tier: 'Tier 2 (State/Regional)',
      category: 'Leadership & STEM',
    },
    {
      id: 'ec3',
      title: 'Volunteer Python Tutor',
      role: 'Head Coordinator',
      organization: 'Digital Literacy for NCR Youth',
      hoursPerWeek: 4,
      weeksPerYear: 28,
      impact: 'Mentored 30+ underprivileged middle school students in basic computer literacy and Python syntax; raised $1,200 for refurbished laptops.',
      tier: 'Tier 2 (State/Regional)',
      category: 'Community',
    },
  ],
  honors: [
    {
      id: 'h1',
      title: '1st Place & $1,500 Grant - National High School App Innovation Challenge',
      level: 'National',
      year: '2025',
    },
    {
      id: 'h2',
      title: 'Top 1% Ranker - Indian National Olympiad in Informatics (INOI)',
      level: 'National',
      year: '2025',
    },
    {
      id: 'h3',
      title: 'High Distinction - Australian Mathematics Competition (Senior Division)',
      level: 'International',
      year: '2024',
    },
  ],
};

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'op1',
    title: 'IRIS National Science & Engineering Fair 2026',
    organizer: 'Department of Science & Technology & Intel',
    category: 'Research',
    region: 'India',
    deadline: 'Aug 25, 2026',
    prizeOrPerk: 'Selection for ISEF (USA) + ₹2,00,000 Research Grant',
    eligibility: 'Grades 9–12 students with original STEM research',
    tags: ['ISEF Qualifier', 'Computer Science', 'AI Research'],
    bookmarked: true,
    applied: false,
  },
  {
    id: 'op2',
    title: 'MIT PRIMES-USA Mathematics & CS Fellowship',
    organizer: 'MIT Department of Mathematics',
    category: 'Research',
    region: 'US',
    deadline: 'Nov 30, 2026',
    prizeOrPerk: '1-on-1 Mentorship by MIT PhDs + Peer-reviewed publication',
    eligibility: 'High school juniors with advanced math/CS background',
    tags: ['Pre-College', 'Algorithms', 'MIT Mentorship'],
    bookmarked: true,
    applied: false,
  },
  {
    id: 'op3',
    title: 'Google Code-in Youth Open Source Hackathon',
    organizer: 'Google Education & Open Source Team',
    category: 'Hackathon',
    region: 'Global',
    deadline: 'Sep 15, 2026',
    prizeOrPerk: 'Google HQ Trip + $1,000 Cloud Credits',
    eligibility: 'Age 13–18 global student devs',
    tags: ['Open Source', 'Full Stack', 'Global Stage'],
    bookmarked: false,
    applied: true,
  },
  {
    id: 'op4',
    title: 'Oxford University Isaac Newton Math & Computing Essay Competition',
    organizer: 'University of Oxford',
    category: 'Competition',
    region: 'UK',
    deadline: 'Oct 05, 2026',
    prizeOrPerk: '£500 Book Grant + Guaranteed Interview Recommendation',
    eligibility: 'Global secondary students applying to Oxbridge CS/Math',
    tags: ['Essay', 'Oxbridge Prep', 'Theory of Computation'],
    bookmarked: true,
    applied: false,
  },
  {
    id: 'op5',
    title: 'Tata Trusts Global Study Abroad Merit Scholarship',
    organizer: 'Tata Endowment for Higher Education',
    category: 'Scholarship',
    region: 'India',
    deadline: 'Dec 15, 2026',
    prizeOrPerk: 'Up to $35,000 USD Annual Tuition Grant',
    eligibility: 'Indian students accepted to Top 20 Global Universities',
    tags: ['Need-Blind', 'Financial Aid', 'Study Abroad'],
    bookmarked: false,
    applied: false,
  },
];

export const MOCK_ROADMAP: RoadmapMilestone[] = [
  {
    id: 'm1',
    grade: 'Grade 10',
    quarter: 'Q4',
    title: 'CBSE Board Examinations & CodeLab Launch',
    category: 'Academics',
    status: 'Completed',
    dueDate: 'March 2025',
    description: 'Secured 96.2% overall aggregate. Founded DPS CodeLab and onboarded initial 15 student members.',
  },
  {
    id: 'm2',
    grade: 'Grade 11',
    quarter: 'Q1',
    title: 'Android Apps Release & INOI Olympiad Qualification',
    category: 'Leadership',
    status: 'Completed',
    dueDate: 'June 2025',
    description: 'Shipped two community apps on Google Play Store; qualified for INOI National round.',
  },
  {
    id: 'm3',
    grade: 'Grade 11',
    quarter: 'Q2',
    title: 'SAT Diagnostic (Target 1550+) & AP CS Prep',
    category: 'Testing',
    status: 'In Progress',
    dueDate: 'August 2026',
    description: 'Scored 1510 on initial diagnostic. Complete daily SAT math and AP CS practice modules.',
    actionItem: 'Take SAT Digital Practice Test #4 by Friday',
  },
  {
    id: 'm4',
    grade: 'Grade 11',
    quarter: 'Q3',
    title: 'IRIS Science Fair Paper & Hackathon Submission',
    category: 'Leadership',
    status: 'Upcoming',
    dueDate: 'October 2026',
    description: 'Draft 8-page computer vision paper on real-time traffic signal optimization for Indian roads.',
  },
  {
    id: 'm5',
    grade: 'Grade 12',
    quarter: 'Q1',
    title: 'Common App Main Essay & Early Decision (Stanford REA)',
    category: 'Applications',
    status: 'Upcoming',
    dueDate: 'November 1, 2026',
    description: 'Finalize Common App personal statement and Stanford REA supplemental essays.',
  },
];

export const MOCK_ESSAYS: EssayDraft[] = [
  {
    id: 'e1',
    promptTitle: 'Common App Prompt #1: Background, Identity, or Interest',
    category: 'Common App Main',
    maxWords: 650,
    lastUpdated: '12 mins ago',
    content: `When our Android app crashed for the fourth time in front of 40 expectant ninth graders, my face flushed hot. As founder of our school’s CodeLab, I had promised to turn complete beginners into app creators in eight weeks. Instead, a single null-pointer exception had silenced the room.

Growing up in New Delhi, I saw technology everywhere—yet most students around me viewed code as a sterile, exam-driven requirement rather than a canvas. That evening, instead of just fixing the syntax error myself, I re-architected our lesson. I brought in live debugging challenges, encouraging students to treat error logs as mysteries rather than failures. 

Over the next six months, our club shipped two Android apps now used by 1,800+ locals. Teaching others taught me that software engineering isn't just about elegant algorithms; it's about building bridges between human intention and execution.`,
    feedback: {
      hookScore: 84,
      voiceScore: 90,
      impactScore: 82,
      overallScore: 85,
      strengths: [
        'Engaging narrative opening grounded in a specific vulnerable moment.',
        'Clear link between leadership, technical troubleshooting, and community mindset.',
        'Concrete metric (1,800+ local users) quantifies student impact.',
      ],
      improvements: [
        'Expand slightly on how your personal worldview evolved beyond just managing the club.',
        'Refine the conclusion to seamlessly bridge into your target CS + Business university goals.',
      ],
      revisedSnippet: `When our Android app crashed for the fourth time in front of 40 expectant ninth graders, my face flushed hot. As founder of our school’s CodeLab, I had promised to turn complete beginners into app creators. A single null-pointer exception stood between us and our launch—and forcing myself to embrace that failure live on stage reshaped how I view human-centered software.`,
    },
  },
  {
    id: 'e2',
    promptTitle: 'UC PIQ #2: Creative Expression & Innovation',
    category: 'UC PIQ #1',
    maxWords: 350,
    lastUpdated: '2 hours ago',
    content: `Creativity to me lives at the intersection of computer vision and urban traffic chaos. Driving through Delhi's chaotic intersections daily, I noticed how static traffic timers failed during peak rush hours. 

For my independent project, I trained an OpenCV object-detection model on local dashcam footage to dynamically adjust signal durations based on real-time vehicle queue density. Synthesizing algorithm design with urban necessity transformed abstract math into a tool that cut simulated commute delays by 18%.`,
  },
];

export const MOCK_COURSES: CourseModule[] = [
  {
    id: 'c1',
    title: 'SAT Digital Math Mastery: Advanced Algebra & Data Analysis',
    subject: 'SAT Math',
    progress: 78,
    lessonsCount: 24,
    duration: '12 hrs total',
    difficulty: 'Advanced',
    tags: ['Digital SAT', 'Hard Math', 'Target 800'],
  },
  {
    id: 'c2',
    title: 'AP Computer Science A: Data Structures & Java Algorithms',
    subject: 'AP CS A',
    progress: 92,
    lessonsCount: 30,
    duration: '18 hrs total',
    difficulty: 'Intermediate',
    tags: ['AP CS A', 'Java', 'Score 5 Prep'],
  },
  {
    id: 'c3',
    title: 'Stanford & Ivy League Supplemental Essay Strategy',
    subject: 'College Admissions Strategy',
    progress: 45,
    lessonsCount: 12,
    duration: '6 hrs total',
    difficulty: 'Advanced',
    tags: ['Common App', 'Supplemental Essays', 'Admissions Hook'],
  },
];

export const SAMPLE_CONVERSATIONS: SampleConversation[] = [
  {
    id: 'sc1',
    title: 'Extracurricular Strategy',
    subtitle: 'Evaluate Aarav’s Tier-1 coding club & robotics impact',
    messages: [
      {
        id: 'm1',
        sender: 'user',
        text: 'How can I elevate my DPS CodeLab leadership from a Tier 2 activity to a standout Tier 1 Extracurricular for Stanford and MIT?',
        timestamp: '10:14 AM',
      },
      {
        id: 'm2',
        sender: 'mentor',
        text: `Aarav, your CodeLab foundation is already strong—shipping 2 Android apps with 1,800+ downloads shows tangible execution. 

To turn this into an unquestionable **Tier 1 Global Activity**:
1. **Open Source Scale**: Open-source the codebase on GitHub with clean documentation. Host an online hackathon for high schoolers across India.
2. **Measurable Social Metric**: Track how many students from your workshops built their own projects or went on to win competitions.
3. **Institutional Partnership**: Partner with a local educational NGO to bring your curriculum to 3+ government schools.

Which of these three angles aligns best with your upcoming Q3 schedule?`,
        timestamp: '10:15 AM',
      },
    ],
  },
  {
    id: 'sc2',
    title: 'Brainstorm Essay Prompt #1',
    subtitle: 'Unpack the 2 AM null-pointer exception hook',
    messages: [
      {
        id: 'm1',
        sender: 'user',
        text: 'I drafted my Common App prompt #1 about the Android app crash during my first workshop. Is this hook strong enough for top US colleges?',
        timestamp: '11:02 AM',
      },
      {
        id: 'm2',
        sender: 'mentor',
        text: `It's a fantastic opening! Admissions officers read thousands of "I learned to code" essays. Starting with a **vulnerable live failure** (the null-pointer exception in front of 40 ninth graders) immediately creates tension and shows humility.

**Next step refinement**: Make sure paragraph 2 doesn't just list technical fixes. Show your cognitive pivot—how you realized that teaching computer science is about human empathy and resilience, not just syntax.

Would you like me to rewrite your opening paragraph to heighten the narrative tension?`,
        timestamp: '11:03 AM',
      },
    ],
  },
  {
    id: 'sc3',
    title: 'Stanford vs Imperial College London',
    subtitle: 'Compare CS curriculum, admissions odds, and job pathways',
    messages: [
      {
        id: 'm1',
        sender: 'user',
        text: 'Can you compare Stanford CS vs Imperial College London MEng Computing for my target profile and budget constraints?',
        timestamp: '1:45 PM',
      },
      {
        id: 'm2',
        sender: 'mentor',
        text: `Here is a side-by-side strategic breakdown for your profile:

• **Stanford (US)**:
  - *Strengths*: Unmatched Silicon Valley startup culture, interdisciplinary CS + Business flexibility, need-aware but generous financial aid.
  - *Fit Score*: 88% (Reach).
  - *Key Focus*: Deep passion project narrative + high SAT (1550+).

• **Imperial College London (UK)**:
  - *Strengths*: Highly rigorous 4-year MEng degree with software engineering specialization. 100% focused on academics and technical mastery.
  - *Fit Score*: 94% (Target/High Fit).
  - *Key Focus*: Outstanding MAT/TMUA exam score + deep technical personal statement.

Given your mid-range budget, Stanford offers full need-based grant potential, while Imperial costs around £38,000/yr (with specific external scholarships like Tata Trusts). 

Should we add the UK TMUA test prep module to your roadmap?`,
        timestamp: '1:46 PM',
      },
    ],
  },
  {
    id: 'sc4',
    title: 'Financial Aid & Scholarship Strategy',
    subtitle: 'Explore merit grants & need-based study abroad options',
    messages: [
      {
        id: 'm1',
        sender: 'user',
        text: 'What financial aid or external scholarships should an Indian student in Grade 11 target for top US/UK universities?',
        timestamp: '3:20 PM',
      },
      {
        id: 'm2',
        sender: 'mentor',
        text: `Here is your targeted financial aid playbook for Grade 11:

1. **US Need-Blind & Need-Aware Aid**:
   - Apply to US institutions with strong international financial aid budgets (Harvard, MIT, Princeton, Amherst, Dartmouth are 100% need-blind for international students).
   - Stanford & Duke offer full-ride merit/need aid (e.g. Knight-Hennessy & Robertson Scholars).

2. **Indian External Grants**:
   - **Tata Endowment**: Up to $35,000 for top-tier undergraduate studies.
   - **Inlaks & KC Mahindra Grants**: Merit awards for high-achieving STEM students.

3. **UK Scholarships**:
   - Imperial & Cambridge offer specific international hardship and merit funds (e.g., Jardine Foundation for Oxbridge).

Would you like to auto-fill these scholarship deadlines directly into your Opportunity Radar?`,
        timestamp: '3:21 PM',
      },
    ],
  },
];
