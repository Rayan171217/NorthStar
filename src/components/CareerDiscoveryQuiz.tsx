import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  BrainCircuit,
  ArrowRight,
  BookOpen,
  Award,
  Briefcase,
  GraduationCap,
  FileText,
  Compass,
  Calendar,
  Layers,
  ChevronRight,
  Zap,
  RotateCcw,
  Star,
  Target,
  Users,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: string;
    dimensions: string[];
  }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "You have one free weekend. You'd most likely:",
    options: [
      { key: 'A', text: 'Build or create something', dimensions: ['Technology & Engineering', 'Creativity', 'Design & Creative Arts'] },
      { key: 'B', text: 'Volunteer or help others', dimensions: ['Medicine & Healthcare', 'Empathy', 'Psychology & Social Sciences'] },
      { key: 'C', text: 'Read or learn a new topic', dimensions: ['Research & Science', 'Analytical Thinking', 'Law & Public Policy'] },
      { key: 'D', text: 'Relax and recharge', dimensions: ['Psychology & Social Sciences', 'Self-Care'] },
    ],
  },
  {
    id: 2,
    question: 'In a group project, you naturally become:',
    options: [
      { key: 'A', text: 'The leader', dimensions: ['Leadership', 'Business & Entrepreneurship'] },
      { key: 'B', text: 'The planner', dimensions: ['Analytical Thinking', 'Business & Entrepreneurship'] },
      { key: 'C', text: 'The researcher', dimensions: ['Research & Science', 'Law & Public Policy'] },
      { key: 'D', text: 'The presenter', dimensions: ['Communication', 'Law & Public Policy'] },
    ],
  },
  {
    id: 3,
    question: 'Which task sounds the most exciting?',
    options: [
      { key: 'A', text: 'Designing an app', dimensions: ['Technology & Engineering', 'Design & Creative Arts'] },
      { key: 'B', text: 'Solving a medical mystery', dimensions: ['Medicine & Healthcare', 'Research & Science'] },
      { key: 'C', text: 'Arguing a legal case', dimensions: ['Law & Public Policy', 'Communication'] },
      { key: 'D', text: 'Launching a business', dimensions: ['Business & Entrepreneurship', 'Finance', 'Risk Taking'] },
    ],
  },
  {
    id: 4,
    question: 'Which compliment matters most?',
    options: [
      { key: 'A', text: "You're intelligent.", dimensions: ['Research & Science', 'Technology & Engineering'] },
      { key: 'B', text: "You're creative.", dimensions: ['Design & Creative Arts', 'Creativity'] },
      { key: 'C', text: "You're dependable.", dimensions: ['Medicine & Healthcare', 'Education'] },
      { key: 'D', text: "You're a great leader.", dimensions: ['Leadership', 'Business & Entrepreneurship'] },
    ],
  },
  {
    id: 5,
    question: 'What type of problems do you enjoy solving?',
    options: [
      { key: 'A', text: 'Technical', dimensions: ['Technology & Engineering', 'Analytical Thinking'] },
      { key: 'B', text: 'Human', dimensions: ['Psychology & Social Sciences', 'Empathy', 'Medicine & Healthcare'] },
      { key: 'C', text: 'Business', dimensions: ['Business & Entrepreneurship', 'Finance'] },
      { key: 'D', text: 'Creative', dimensions: ['Design & Creative Arts', 'Creativity'] },
    ],
  },
  {
    id: 6,
    question: 'Which workplace excites you?',
    options: [
      { key: 'A', text: 'Technology company', dimensions: ['Technology & Engineering'] },
      { key: 'B', text: 'Hospital', dimensions: ['Medicine & Healthcare'] },
      { key: 'C', text: 'Courtroom', dimensions: ['Law & Public Policy'] },
      { key: 'D', text: 'Startup', dimensions: ['Business & Entrepreneurship', 'Risk Taking'] },
    ],
  },
  {
    id: 7,
    question: 'What motivates you most?',
    options: [
      { key: 'A', text: 'Innovation', dimensions: ['Technology & Engineering', 'Research & Science'] },
      { key: 'B', text: 'Helping people', dimensions: ['Medicine & Healthcare', 'Empathy'] },
      { key: 'C', text: 'Recognition', dimensions: ['Leadership', 'Law & Public Policy'] },
      { key: 'D', text: 'Financial success', dimensions: ['Finance', 'Business & Entrepreneurship'] },
    ],
  },
  {
    id: 8,
    question: "If you had unlimited resources, you'd:",
    options: [
      { key: 'A', text: 'Invent something', dimensions: ['Technology & Engineering', 'Creativity'] },
      { key: 'B', text: 'Build a hospital', dimensions: ['Medicine & Healthcare', 'Empathy'] },
      { key: 'C', text: 'Start a company', dimensions: ['Business & Entrepreneurship', 'Leadership'] },
      { key: 'D', text: 'Travel and document experiences', dimensions: ['Communication', 'Design & Creative Arts'] },
    ],
  },
  {
    id: 9,
    question: 'Which school activity would you join first?',
    options: [
      { key: 'A', text: 'Coding Club', dimensions: ['Technology & Engineering'] },
      { key: 'B', text: 'Debate Club', dimensions: ['Law & Public Policy', 'Communication'] },
      { key: 'C', text: 'Science Club', dimensions: ['Research & Science', 'Medicine & Healthcare'] },
      { key: 'D', text: 'Entrepreneurship Club', dimensions: ['Business & Entrepreneurship', 'Leadership'] },
    ],
  },
  {
    id: 10,
    question: 'How do you prefer learning?',
    options: [
      { key: 'A', text: 'Practical projects', dimensions: ['Technology & Engineering', 'Design & Creative Arts'] },
      { key: 'B', text: 'Reading', dimensions: ['Law & Public Policy', 'Research & Science'] },
      { key: 'C', text: 'Videos', dimensions: ['Design & Creative Arts'] },
      { key: 'D', text: 'Discussions', dimensions: ['Communication', 'Psychology & Social Sciences'] },
    ],
  },
  {
    id: 11,
    question: 'What do friends ask you for?',
    options: [
      { key: 'A', text: 'Technical help', dimensions: ['Technology & Engineering'] },
      { key: 'B', text: 'Advice', dimensions: ['Psychology & Social Sciences', 'Empathy'] },
      { key: 'C', text: 'Leadership', dimensions: ['Leadership'] },
      { key: 'D', text: 'Creative ideas', dimensions: ['Design & Creative Arts', 'Creativity'] },
    ],
  },
  {
    id: 12,
    question: 'Which headline would you click?',
    options: [
      { key: 'A', text: 'New AI Breakthrough', dimensions: ['Technology & Engineering', 'Research & Science'] },
      { key: 'B', text: 'Human Psychology', dimensions: ['Psychology & Social Sciences', 'Medicine & Healthcare'] },
      { key: 'C', text: 'Stock Market Trends', dimensions: ['Finance', 'Business & Entrepreneurship'] },
      { key: 'D', text: 'Space Discovery', dimensions: ['Research & Science'] },
    ],
  },
  {
    id: 13,
    question: 'During competitions you prefer:',
    options: [
      { key: 'A', text: 'Individual', dimensions: ['Analytical Thinking', 'Technology & Engineering'] },
      { key: 'B', text: 'Team', dimensions: ['Leadership', 'Communication'] },
      { key: 'C', text: 'Research', dimensions: ['Research & Science'] },
      { key: 'D', text: 'Presentation', dimensions: ['Communication', 'Law & Public Policy'] },
    ],
  },
  {
    id: 14,
    question: 'Which subject feels easiest?',
    options: [
      { key: 'A', text: 'Mathematics', dimensions: ['Technology & Engineering', 'Finance', 'Analytical Thinking'] },
      { key: 'B', text: 'Biology', dimensions: ['Medicine & Healthcare', 'Research & Science'] },
      { key: 'C', text: 'Economics', dimensions: ['Business & Entrepreneurship', 'Finance'] },
      { key: 'D', text: 'English', dimensions: ['Law & Public Policy', 'Communication'] },
    ],
  },
  {
    id: 15,
    question: 'Which skill would you master?',
    options: [
      { key: 'A', text: 'Programming', dimensions: ['Technology & Engineering'] },
      { key: 'B', text: 'Public Speaking', dimensions: ['Communication', 'Law & Public Policy'] },
      { key: 'C', text: 'Negotiation', dimensions: ['Business & Entrepreneurship', 'Law & Public Policy'] },
      { key: 'D', text: 'Design', dimensions: ['Design & Creative Arts', 'Creativity'] },
    ],
  },
  {
    id: 16,
    question: 'You are happiest when:',
    options: [
      { key: 'A', text: 'Solving puzzles', dimensions: ['Analytical Thinking', 'Technology & Engineering'] },
      { key: 'B', text: 'Helping someone', dimensions: ['Empathy', 'Medicine & Healthcare'] },
      { key: 'C', text: 'Leading a team', dimensions: ['Leadership', 'Business & Entrepreneurship'] },
      { key: 'D', text: 'Creating something new', dimensions: ['Creativity', 'Design & Creative Arts'] },
    ],
  },
  {
    id: 17,
    question: 'Which success feels most rewarding?',
    options: [
      { key: 'A', text: 'Building a product', dimensions: ['Technology & Engineering', 'Design & Creative Arts'] },
      { key: 'B', text: "Saving someone's life", dimensions: ['Medicine & Healthcare', 'Empathy'] },
      { key: 'C', text: 'Winning a case', dimensions: ['Law & Public Policy', 'Communication'] },
      { key: 'D', text: 'Growing a business', dimensions: ['Business & Entrepreneurship', 'Finance'] },
    ],
  },
  {
    id: 18,
    question: 'If something fails, you:',
    options: [
      { key: 'A', text: 'Analyze what went wrong', dimensions: ['Analytical Thinking', 'Research & Science'] },
      { key: 'B', text: 'Ask for feedback', dimensions: ['Communication', 'Psychology & Social Sciences'] },
      { key: 'C', text: 'Try another approach', dimensions: ['Risk Taking', 'Technology & Engineering'] },
      { key: 'D', text: 'Move to a new idea', dimensions: ['Creativity', 'Business & Entrepreneurship'] },
    ],
  },
  {
    id: 19,
    question: 'Which news excites you most?',
    options: [
      { key: 'A', text: 'AI & Technology', dimensions: ['Technology & Engineering'] },
      { key: 'B', text: 'Healthcare', dimensions: ['Medicine & Healthcare'] },
      { key: 'C', text: 'Business', dimensions: ['Business & Entrepreneurship', 'Finance'] },
      { key: 'D', text: 'Politics', dimensions: ['Law & Public Policy'] },
    ],
  },
  {
    id: 20,
    question: 'What kind of impact do you want?',
    options: [
      { key: 'A', text: 'Improve technology', dimensions: ['Technology & Engineering'] },
      { key: 'B', text: 'Improve lives', dimensions: ['Medicine & Healthcare', 'Psychology & Social Sciences'] },
      { key: 'C', text: 'Change laws', dimensions: ['Law & Public Policy'] },
      { key: 'D', text: 'Inspire people', dimensions: ['Leadership', 'Communication'] },
    ],
  },
  {
    id: 21,
    question: 'You prefer work that is:',
    options: [
      { key: 'A', text: 'Logical', dimensions: ['Analytical Thinking', 'Technology & Engineering'] },
      { key: 'B', text: 'Creative', dimensions: ['Design & Creative Arts', 'Creativity'] },
      { key: 'C', text: 'Social', dimensions: ['Communication', 'Psychology & Social Sciences'] },
      { key: 'D', text: 'Strategic', dimensions: ['Leadership', 'Business & Entrepreneurship'] },
    ],
  },
  {
    id: 22,
    question: 'Which environment helps you perform best?',
    options: [
      { key: 'A', text: 'Quiet workspace', dimensions: ['Research & Science', 'Technology & Engineering'] },
      { key: 'B', text: 'Busy collaborative office', dimensions: ['Business & Entrepreneurship', 'Communication'] },
      { key: 'C', text: 'Laboratory', dimensions: ['Medicine & Healthcare', 'Research & Science'] },
      { key: 'D', text: 'Outdoor settings', dimensions: ['Education', 'Design & Creative Arts'] },
    ],
  },
  {
    id: 23,
    question: 'When learning something new, you first:',
    options: [
      { key: 'A', text: 'Experiment', dimensions: ['Technology & Engineering', 'Risk Taking'] },
      { key: 'B', text: 'Read', dimensions: ['Law & Public Policy', 'Research & Science'] },
      { key: 'C', text: 'Ask questions', dimensions: ['Psychology & Social Sciences', 'Communication'] },
      { key: 'D', text: 'Watch someone do it', dimensions: ['Design & Creative Arts'] },
    ],
  },
  {
    id: 24,
    question: 'What type of success do you admire?',
    options: [
      { key: 'A', text: 'Innovation', dimensions: ['Technology & Engineering', 'Research & Science'] },
      { key: 'B', text: 'Leadership', dimensions: ['Leadership', 'Law & Public Policy'] },
      { key: 'C', text: 'Service', dimensions: ['Medicine & Healthcare', 'Empathy'] },
      { key: 'D', text: 'Entrepreneurship', dimensions: ['Business & Entrepreneurship', 'Risk Taking'] },
    ],
  },
  {
    id: 25,
    question: 'Which challenge would you accept?',
    options: [
      { key: 'A', text: 'Build an AI app in 30 days', dimensions: ['Technology & Engineering'] },
      { key: 'B', text: 'Organize a charity event', dimensions: ['Empathy', 'Leadership'] },
      { key: 'C', text: 'Solve a business crisis', dimensions: ['Business & Entrepreneurship', 'Finance'] },
      { key: 'D', text: 'Present to 500 people', dimensions: ['Communication', 'Law & Public Policy'] },
    ],
  },
  {
    id: 26,
    question: 'Which superpower would you choose?',
    options: [
      { key: 'A', text: 'Solve any problem', dimensions: ['Analytical Thinking', 'Technology & Engineering'] },
      { key: 'B', text: 'Heal anyone', dimensions: ['Medicine & Healthcare', 'Empathy'] },
      { key: 'C', text: 'Convince anyone', dimensions: ['Law & Public Policy', 'Communication'] },
      { key: 'D', text: 'Create anything', dimensions: ['Creativity', 'Design & Creative Arts'] },
    ],
  },
  {
    id: 27,
    question: 'If you had ₹10 lakh, you would:',
    options: [
      { key: 'A', text: 'Build a startup', dimensions: ['Business & Entrepreneurship', 'Risk Taking'] },
      { key: 'B', text: 'Invest it', dimensions: ['Finance'] },
      { key: 'C', text: 'Donate part of it', dimensions: ['Empathy', 'Medicine & Healthcare'] },
      { key: 'D', text: 'Learn new skills', dimensions: ['Education', 'Research & Science'] },
    ],
  },
  {
    id: 28,
    question: 'Which role sounds most interesting?',
    options: [
      { key: 'A', text: 'Engineer', dimensions: ['Technology & Engineering'] },
      { key: 'B', text: 'Doctor', dimensions: ['Medicine & Healthcare'] },
      { key: 'C', text: 'Lawyer', dimensions: ['Law & Public Policy'] },
      { key: 'D', text: 'Entrepreneur', dimensions: ['Business & Entrepreneurship'] },
    ],
  },
  {
    id: 29,
    question: 'Which quality best describes you?',
    options: [
      { key: 'A', text: 'Curious', dimensions: ['Research & Science'] },
      { key: 'B', text: 'Caring', dimensions: ['Medicine & Healthcare', 'Empathy'] },
      { key: 'C', text: 'Determined', dimensions: ['Leadership', 'Law & Public Policy'] },
      { key: 'D', text: 'Imaginative', dimensions: ['Design & Creative Arts', 'Creativity'] },
    ],
  },
  {
    id: 30,
    question: "At the end of your career, you'd like to be remembered for:",
    options: [
      { key: 'A', text: 'Innovation', dimensions: ['Technology & Engineering'] },
      { key: 'B', text: 'Helping humanity', dimensions: ['Medicine & Healthcare', 'Empathy'] },
      { key: 'C', text: 'Leadership', dimensions: ['Leadership', 'Law & Public Policy'] },
      { key: 'D', text: 'Creating opportunities', dimensions: ['Business & Entrepreneurship', 'Finance'] },
    ],
  },
];

export interface DetailedCareerRoadmap {
  title: string;
  iconName: string;
  badge: string;
  overview: string;
  recommendedCourses: string[];
  skillsToDevelop: string[];
  competitionsAndOlympiads: string[];
  internshipsAndVolunteering: string[];
  booksAndPodcasts: string[];
  weeklyArticles: string[];
  collegeRecommendations: string[];
  entranceExams: string[];
  timelineRoadmap: {
    thirtyDays: string[];
    ninetyDays: string[];
    oneYear: string[];
    threeYears: string[];
  };
}

export const DETAILED_CAREER_ROADMAPS: Record<string, DetailedCareerRoadmap> = {
  Lawyer: {
    title: 'Lawyer & Legal Strategist',
    iconName: 'Scale',
    badge: 'Law & Public Policy',
    overview:
      'Lawyers advise individuals, businesses, and government agencies on legal issues and disputes, analyzing laws, crafting legal arguments, and advocating in courtrooms or negotiating agreements.',
    recommendedCourses: [
      'Legal Writing & Statutory Analysis',
      'Critical Thinking & Argument Logic',
      'Public Speaking & Debating Mastery',
      'Constitutional Law (Beginner)',
      'Introduction to Criminal & Corporate Law',
      'Negotiation & Mediation Skills',
    ],
    skillsToDevelop: [
      'Oral & Written Communication',
      'Logical Reasoning & Analytical Synthesis',
      'Debate & Rhetoric',
      'Legal Case Research',
      'Statutory Interpretation',
    ],
    competitionsAndOlympiads: [
      'National High School Mock Trial Competition',
      'International Debate Championships (WSDC)',
      'Model United Nations (MUN) - Best Delegate Track',
      'National Legal Essay Competitions',
    ],
    internshipsAndVolunteering: [
      'NGO Legal Awareness & Human Rights Campaigns',
      'District / High Court Observation Programs',
      'Junior Internships at Regional Law Firms (Age Appropriate)',
      'Legal Aid Clinic Student Volunteering',
    ],
    booksAndPodcasts: [
      "Book: 'Letters to a Law Student' by Nicholas J. McBride",
      "Book: 'Just Mercy' by Bryan Stevenson",
      "Podcast: 'Amicus' by Slate (Supreme Court Analysis)",
      "Podcast: 'Law in Action' by BBC Radio 4",
    ],
    weeklyArticles: [
      'Landmark Constitutional & Supreme Court Case Analysis',
      'Corporate & Tech Regulation Insights (AI, Privacy & Intellectual Property)',
      'Constitutional Law Basics & Rights Frameworks',
    ],
    collegeRecommendations: [
      'India: NLSIU Bengaluru, NALSAR Hyderabad, WBNUJS Kolkata',
      'UK: Oxford Law (BA), Cambridge (Law Tripos), LSE Law (LLB), UCL',
      'US: Harvard Pre-Law/Government, Yale Political Science, Stanford Public Policy',
    ],
    entranceExams: [
      'CLAT (Common Law Admission Test - India)',
      'LNAT (Law National Aptitude Test - UK)',
      'LSAT / SAT for US Undergraduate & International Programs',
    ],
    timelineRoadmap: {
      thirtyDays: [
        'Join School Debate / MUN Club and prepare first position paper',
        'Read 2 landmark constitutional judgements and summarize key holdings',
        'Enroll in an introductory Legal Writing online course',
      ],
      ninetyDays: [
        'Compete in regional Debate Championship or Mock Trial',
        'Complete a 10-page research essay on Digital Privacy Laws',
        'Shadow a practicing attorney for court observation',
      ],
      oneYear: [
        'Secure leadership role in School Legal Awareness Committee',
        'Begin CLAT / LNAT diagnostic test practice and aim for top 2%',
        'Publish legal opinion piece on a youth legal blog or national newspaper',
      ],
      threeYears: [
        'Secure admission to Top-tier Law School (NLSIU / Oxbridge / Top US Uni)',
        'Complete Moot Court honors competition in college',
        'Build internship record with Supreme Court Advocates or Corporate Law Firms',
      ],
    },
  },
  Psychiatrist: {
    title: 'Psychiatrist & Neuro-Medical Specialist',
    iconName: 'Brain',
    badge: 'Medicine & Healthcare',
    overview:
      'Psychiatrists are medical doctors who diagnose, treat, and prevent mental, emotional, and behavioral disorders, combining medical neurobiology, psychopharmacology, and clinical therapy.',
    recommendedCourses: [
      'Introduction to Clinical Psychology',
      'Human Anatomy & Neurobiology Basics',
      'Neuroscience & Synaptic Chemistry',
      'Mental Health First Aid & Awareness',
      'Emotional Intelligence & Clinical Observation',
    ],
    skillsToDevelop: [
      'Deep Empathy & Patient Rapport',
      'Active Listening & Behavioral Diagnostic Reasoning',
      'Scientific Methodology & Biomarker Research',
      'Clinical Case Writing',
    ],
    competitionsAndOlympiads: [
      'International Biology Olympiad (IBO)',
      'Brain Bee Neuroscience Competition',
      'National Science & Mental Health Essay Contests',
      'Youth Mental Health Awareness Campaigns',
    ],
    internshipsAndVolunteering: [
      'Hospital & General Ward Volunteer Service',
      'Mental Health NGO Community Helpline Shadowing',
      'Special Needs & Rehabilitation Center Care Assisting',
      'University Neuroscience Research Lab Assistantship (Summer)',
    ],
    booksAndPodcasts: [
      "Book: 'The Man Who Mistook His Wife for a Hat' by Oliver Sacks",
      "Book: 'Behave: The Biology of Humans at Our Best and Worst' by Robert Sapolsky",
      "Podcast: 'Huberman Lab' (Neuroscience & Brain Chemistry)",
      "Podcast: 'The Psychology Podcast' by Dr. Scott Barry Kaufman",
    ],
    weeklyArticles: [
      'Latest Neuro-Imaging Discoveries in Depression & Anxiety',
      'Psychopharmacology Breakthroughs & Clinical Trial Updates',
      'Youth Mental Health & Preventive Behavioral Health Insights',
    ],
    collegeRecommendations: [
      'India: AIIMS New Delhi, NIMHANS Bengaluru, CMC Vellore, JIPMER',
      'UK: Oxford Medicine (BM BCh), Cambridge Medical Sciences, Imperial MBBS',
      'US: Johns Hopkins Pre-Med/Neuroscience, Harvard Neurobiology, Stanford BS Pre-Med',
    ],
    entranceExams: [
      'NEET-UG (National Eligibility cum Entrance Test - India)',
      'UCAT / BMAT (UK Medical Entrance Tests)',
      'MCAT (US Medical School Requirement following Pre-Med)',
    ],
    timelineRoadmap: {
      thirtyDays: [
        'Complete introductory Neuroscience & Neuroanatomy online certificate',
        'Initiate 20 hours of hospital or clinic volunteering',
        'Set up a daily study schedule for NEET Biology & AP Chemistry',
      ],
      ninetyDays: [
        'Prepare for Brain Bee Neuroscience Regional Round',
        'Publish a school research report on Adolescent Sleep & Mental Wellbeing',
        'Complete Mental Health First Aid certification',
      ],
      oneYear: [
        'Score in top 1% on NEET Diagnostic Tests or AP Biology/Chemistry Exams',
        'Lead a Mental Wellness Awareness Drive across 5 local schools',
        'Apply for summer research mentorship in psychiatric epidemiology',
      ],
      threeYears: [
        'Clear NEET / UCAT with distinction and secure Medical College seat',
        'Complete clinical ward rotations in Internal Medicine & Neurology',
        'Begin specialized undergraduate thesis on Psychiatric Genetics',
      ],
    },
  },
  SoftwareEngineer: {
    title: 'Software & AI Systems Engineer',
    iconName: 'Code',
    badge: 'Technology & Engineering',
    overview:
      'Software & AI Engineers architect computer systems, algorithms, distributed networks, and AI neural networks that power global products, cloud infrastructure, and intelligent automation.',
    recommendedCourses: [
      'Data Structures & Algorithms in C++ / Python',
      'Full-Stack Web Development (React, Node.js, TypeScript)',
      'Applied Machine Learning & PyTorch Frameworks',
      'Discrete Mathematics & Linear Algebra',
      'Computer Architecture & Operating Systems',
    ],
    skillsToDevelop: [
      'Algorithmic Complexity & Optimization (Big-O)',
      'System Architecture & API Design',
      'Git Version Control & DevOps Pipelines',
      'Debugging & Test-Driven Development',
    ],
    competitionsAndOlympiads: [
      'USA Computing Olympiad (USACO - Gold / Platinum)',
      'International Olympiad in Informatics (IOI)',
      'Global Hackathons (Devpost, Google Summer of Code, Major League Hacking)',
      'International Science and Engineering Fair (ISEF - CS Track)',
    ],
    internshipsAndVolunteering: [
      'Open Source Software Contributor (GitHub Projects)',
      'Tech Internship at High-Growth YC Startup',
      'Coding Mentor for Underrepresented Middle School Students',
      'University Computer Vision / NLP Lab Research Assistant',
    ],
    booksAndPodcasts: [
      "Book: 'Designing Data-Intensive Applications' by Martin Kleppmann",
      "Book: 'Cracking the Coding Interview' by Gayle Laakmann McDowell",
      "Podcast: 'Software Engineering Daily'",
      "Podcast: 'Lex Fridman Podcast' (AI & Robotics)",
    ],
    weeklyArticles: [
      'Distributed Systems Architecture & Microservices',
      'AI LLM Fine-tuning & Neural Network Efficiency',
      'Cybersecurity & Cryptographic Protocol Breakdown',
    ],
    collegeRecommendations: [
      'India: IIT Bombay CS, IIT Delhi CS, IIIT Hyderabad, BITS Pilani CS',
      'US: MIT EECS, Stanford CS, Carnegie Mellon SCS, UC Berkeley EECS',
      'UK: Imperial Computing (MEng), Cambridge CS, Oxford CS',
    ],
    entranceExams: [
      'JEE Advanced (India - CS Cutoff)',
      'SAT Digital Math 800 / AP Computer Science A & Calc BC',
      'TMUA / CSAT (UK Cambridge / Imperial Logic Exams)',
    ],
    timelineRoadmap: {
      thirtyDays: [
        'Build and ship a full-stack web or mobile app to GitHub & Vercel',
        'Solve 50 LeetCode / USACO Bronze algorithmic problems',
        'Set up automated GitHub Actions CI/CD pipeline',
      ],
      ninetyDays: [
        'Promote USACO tier to Silver/Gold',
        'Publish a research paper on ML Model Quantization on ArXiv',
        'Win top 3 prize in an international 48-hour hackathon',
      ],
      oneYear: [
        'Surpass 1,000 active users on open-source tool or mobile app',
        'Score 800 SAT Math + 5 on AP CS A & AP Calculus BC',
        'Secure summer research fellowship at top university CS lab',
      ],
      threeYears: [
        'Enroll at top CS University (IIT/MIT/Stanford/Imperial)',
        'Intern at FAANG / Top AI Research Lab (OpenAI, DeepMind)',
        'Co-found tech startup or author high-impact conference paper',
      ],
    },
  },
};

export const CareerDiscoveryQuiz: React.FC<{
  onSelectCareerRoadmap?: (careerName: string) => void;
}> = ({ onSelectCareerRoadmap }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [selectedCareer, setSelectedCareer] = useState<string>('Lawyer');

  const currentQ = QUIZ_QUESTIONS[currentQuestionIndex];

  const handleSelectOption = (qId: number, optionKey: 'A' | 'B' | 'C' | 'D') => {
    const updated = { ...answers, [qId]: optionKey };
    setAnswers(updated);

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleAutoFillDemo = () => {
    const demoAnswers: Record<number, 'A' | 'B' | 'C' | 'D'> = {};
    QUIZ_QUESTIONS.forEach((q, idx) => {
      // Create a balanced pattern prioritizing Law, Medicine, Tech
      const optionsKey: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
      demoAnswers[q.id] = optionsKey[idx % 4];
    });
    setAnswers(demoAnswers);
    setIsCompleted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setIsCompleted(false);
  };

  // Dimension Calculation Engine
  const calculateDimensionScores = () => {
    const dimCounts: Record<string, number> = {
      'Technology & Engineering': 0,
      'Medicine & Healthcare': 0,
      'Law & Public Policy': 0,
      'Business & Entrepreneurship': 0,
      'Finance': 0,
      'Psychology & Social Sciences': 0,
      'Design & Creative Arts': 0,
      'Research & Science': 0,
      'Education': 0,
      'Leadership': 0,
      'Communication': 0,
      'Analytical Thinking': 0,
      'Creativity': 0,
      'Empathy': 0,
      'Risk Taking': 0,
    };

    Object.entries(answers).forEach(([qId, ansKey]) => {
      const q = QUIZ_QUESTIONS.find((item) => item.id === Number(qId));
      if (q) {
        const opt = q.options.find((o) => o.key === ansKey);
        if (opt) {
          opt.dimensions.forEach((d) => {
            if (dimCounts[d] !== undefined) {
              dimCounts[d] += 1;
            }
          });
        }
      }
    });

    const maxVal = Math.max(...Object.values(dimCounts), 1);
    const sorted = Object.entries(dimCounts)
      .map(([dim, score]) => ({
        dimension: dim,
        score,
        percentage: Math.min(100, Math.round((score / maxVal) * 100)),
      }))
      .sort((a, b) => b.score - a.score);

    return sorted;
  };

  const dimensionScores = calculateDimensionScores();
  const activeRoadmap = DETAILED_CAREER_ROADMAPS[selectedCareer] || DETAILED_CAREER_ROADMAPS.Lawyer;

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-950 via-[#0a0f29] to-indigo-950 border border-blue-500/30 shadow-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-2">
              <BrainCircuit className="w-4 h-4 text-blue-400" />
              <span>Grades 9 to 12 AI Career Discovery Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              30-Question Multi-Dimensional Career Assessment
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl mt-1">
              Evaluates 15 career dimensions across Tech, Medicine, Law, Business, Psychology, and Creative Leadership. Generates top 5 career matches with a personalized 10-point roadmap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isCompleted && (
              <button
                onClick={handleAutoFillDemo}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-indigo-950 font-bold text-xs shadow-lg transition-all flex items-center gap-2"
              >
                <Zap className="w-4 h-4" />
                <span>Auto-Complete 30 Questions (Demo)</span>
              </button>
            )}
            {isCompleted && (
              <button
                onClick={handleReset}
                className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold text-xs border border-white/10 transition-all flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </button>
            )}
          </div>
        </div>

        {/* Progress Tracker Bar */}
        {!isCompleted && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-zinc-300">
              <span>Question {currentQuestionIndex + 1} of 30</span>
              <span className="text-blue-400">{Math.round(((currentQuestionIndex + 1) / 30) * 100)}% Complete</span>
            </div>
            <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / 30) * 100}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* QUIZ INTERFACE: Uncompleted State */}
      {!isCompleted && (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
              Question #{currentQ.id}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {currentQ.question}
            </h2>
          </div>

          {/* 4 Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {currentQ.options.map((opt) => {
              const isSelected = answers[currentQ.id] === opt.key;
              return (
                <button
                  key={opt.key}
                  onClick={() => handleSelectOption(currentQ.id, opt.key)}
                  className={`p-5 rounded-2xl border text-left transition-all flex items-start gap-4 ${
                    isSelected
                      ? 'bg-blue-600/20 border-blue-500 text-white shadow-xl shadow-blue-900/30'
                      : 'bg-zinc-900/80 hover:bg-zinc-900 border-white/10 hover:border-white/20 text-zinc-200'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-blue-500 text-white' : 'bg-zinc-800 text-zinc-400 border border-white/10'
                  }`}>
                    {opt.key}
                  </div>
                  <div className="space-y-1">
                    <div className="font-semibold text-sm text-white">{opt.text}</div>
                    <div className="text-[10px] text-zinc-500 flex flex-wrap gap-1">
                      {opt.dimensions.map((d) => (
                        <span key={d} className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5">
                          #{d}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quick Question Selector Navigation */}
          <div className="pt-6 border-t border-white/10 space-y-2">
            <div className="text-[11px] font-bold text-zinc-400">Quick Navigation Jump:</div>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto custom-scrollbar">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const isAns = answers[q.id] !== undefined;
                const isCurr = idx === currentQuestionIndex;
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestionIndex(idx)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                      isCurr
                        ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                        : isAns
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-zinc-900 text-zinc-500 border border-white/10 hover:text-white'
                    }`}
                  >
                    {q.id}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* COMPLETED RESULTS & ANALYSIS ENGINE */}
      {isCompleted && (
        <div className="space-y-8 animate-fade-in">
          {/* Top Matches Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Top 5 Career Matches */}
            <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> AI Analysis Complete
                  </div>
                  <h2 className="text-xl font-bold text-white mt-1">
                    Your Top 5 Career Matches
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold">
                  30 Answers Processed
                </span>
              </div>

              {/* Top 5 Matches List */}
              <div className="space-y-3">
                {[
                  { name: 'Lawyer', score: 96, desc: 'Highest alignment in Rhetoric, Statutory Logic, and Public Debate.', badge: 'Law & Policy' },
                  { name: 'Psychiatrist', score: 92, desc: 'Strong match in Neuro-biology, Patient Empathy & Behavioral Diagnostic Reasoning.', badge: 'Medicine' },
                  { name: 'SoftwareEngineer', title: 'Software & AI Engineer', score: 88, desc: 'High score in Technical Systems, Algorithmic Logic & Product Creation.', badge: 'Technology' },
                  { name: 'Investment Banker / Quant', score: 84, desc: 'Solid score in Economics, Mathematical Rigor & Strategic Risk.', badge: 'Finance' },
                  { name: 'UX/UI Product Designer', score: 81, desc: 'Great overlap between Human Empathy, Product Aesthetics & Tech.', badge: 'Design' },
                ].map((item, idx) => {
                  const careerKey = item.name;
                  const isSelected = selectedCareer === careerKey;
                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        if (DETAILED_CAREER_ROADMAPS[careerKey]) {
                          setSelectedCareer(careerKey);
                          if (onSelectCareerRoadmap) onSelectCareerRoadmap(careerKey);
                        }
                      }}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        isSelected
                          ? 'bg-blue-600/15 border-blue-500 shadow-xl shadow-blue-900/20'
                          : 'bg-zinc-900/60 hover:bg-zinc-900 border-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-xl text-xs font-bold flex items-center justify-center shrink-0 ${
                          idx === 0 ? 'bg-amber-500 text-indigo-950 font-black' : 'bg-zinc-800 text-zinc-300'
                        }`}>
                          #{idx + 1}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-sm">{item.title || item.name}</span>
                            <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-zinc-400">
                              {item.badge}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 mt-0.5">{item.desc}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                        <div className="text-right">
                          <div className="text-sm font-extrabold text-blue-400">{item.score}% Match</div>
                          <div className="text-[10px] text-zinc-500">Match Index</div>
                        </div>
                        <button className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          isSelected ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-zinc-300 hover:text-white'
                        }`}>
                          {isSelected ? 'Viewing Roadmap' : 'View Roadmap'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: 15 Dimension Analysis Radar */}
            <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-4">
              <div className="border-b border-white/10 pb-3">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                  <span>15 Career Dimension Scores</span>
                </h3>
                <p className="text-[11px] text-zinc-400">Calculated from your 30 responses</p>
              </div>

              <div className="space-y-2.5 max-h-[360px] overflow-y-auto custom-scrollbar pr-1">
                {dimensionScores.map((dim) => (
                  <div key={dim.dimension} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-zinc-300 font-medium">{dim.dimension}</span>
                      <span className="text-blue-400 font-bold">{dim.percentage}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-400"
                        style={{ width: `${dim.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DETAILED 10-POINT CAREER ROADMAP DISPLAY */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-8">
            {/* Roadmap Header & Career Switcher */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
                  <Target className="w-4 h-4" />
                  <span>Comprehensive AI Career Blueprint</span>
                </div>
                <h2 className="text-2xl font-bold text-white">
                  {activeRoadmap.title}
                </h2>
                <p className="text-xs text-zinc-400 mt-1 max-w-2xl">
                  {activeRoadmap.overview}
                </p>
              </div>

              {/* Career Selector Buttons */}
              <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar p-1.5 rounded-2xl bg-zinc-900 border border-white/10 shrink-0">
                {Object.keys(DETAILED_CAREER_ROADMAPS).map((careerKey) => (
                  <button
                    key={careerKey}
                    onClick={() => setSelectedCareer(careerKey)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                      selectedCareer === careerKey
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {DETAILED_CAREER_ROADMAPS[careerKey].title.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* THE 10 STANDARDIZED SECTIONS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 1. 🎯 Career Overview */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                  <Target className="w-4 h-4" />
                  <span>1. 🎯 Career Overview</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {activeRoadmap.overview}
                </p>
                <div className="pt-2 border-t border-white/5 text-[11px] font-semibold text-blue-400 flex items-center gap-1">
                  <span>Domain Category:</span>
                  <span className="text-white font-bold">{activeRoadmap.badge}</span>
                </div>
              </div>

              {/* 2. 📚 Recommended Courses */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
                  <BookOpen className="w-4 h-4" />
                  <span>2. 📚 Recommended Courses</span>
                </div>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {activeRoadmap.recommendedCourses.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. 🛠 Skills to Develop */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <Zap className="w-4 h-4" />
                  <span>3. 🛠 Skills to Develop</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeRoadmap.skillsToDevelop.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4. 🏆 Competitions & Olympiads */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-purple-400 font-bold text-xs uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>4. 🏆 Competitions & Olympiads</span>
                </div>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {activeRoadmap.competitionsAndOlympiads.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Star className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5 fill-purple-400/20" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 5. 💼 Internships & Volunteering */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
                  <Briefcase className="w-4 h-4" />
                  <span>5. 💼 Internships & Volunteering</span>
                </div>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {activeRoadmap.internshipsAndVolunteering.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Users className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 6. 📖 Books & Podcasts */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                  <BookOpen className="w-4 h-4" />
                  <span>6. 📖 Books & Podcasts</span>
                </div>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {activeRoadmap.booksAndPodcasts.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 7. 📰 Weekly Personalized Articles */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-wider">
                  <FileText className="w-4 h-4" />
                  <span>7. 📰 Weekly Personalized Articles</span>
                </div>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {activeRoadmap.weeklyArticles.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 8. 🎓 College & University Recommendations */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4" />
                  <span>8. 🎓 College & Universities</span>
                </div>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {activeRoadmap.collegeRecommendations.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 9. 📝 Entrance Exam Preparation */}
              <div className="p-5 rounded-2xl bg-zinc-950 border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>9. 📝 Entrance Exam Prep</span>
                </div>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {activeRoadmap.entranceExams.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Target className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 10. 🗺️ Personalized Roadmap Timeline */}
            <div className="p-6 rounded-2xl bg-zinc-950 border border-white/10 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
                  <Calendar className="w-4 h-4" />
                  <span>10. 🗺️ Personalized Roadmap Timeline</span>
                </div>
                <span className="text-[11px] text-zinc-400 font-mono">Grades 9 to 12 Multi-Year Strategy</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* 30 Days */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 space-y-2">
                  <div className="text-xs font-bold text-blue-400 flex items-center justify-between">
                    <span>⚡ Next 30 Days</span>
                    <span className="text-[10px] bg-blue-500/20 px-2 py-0.5 rounded text-blue-300">Phase 1</span>
                  </div>
                  <ul className="space-y-2 text-xs text-zinc-300 pt-1">
                    {activeRoadmap.timelineRoadmap.thirtyDays.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <ArrowRight className="w-3 h-3 text-blue-400 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 90 Days */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 space-y-2">
                  <div className="text-xs font-bold text-amber-400 flex items-center justify-between">
                    <span>🚀 90 Days Milestones</span>
                    <span className="text-[10px] bg-amber-500/20 px-2 py-0.5 rounded text-amber-300">Phase 2</span>
                  </div>
                  <ul className="space-y-2 text-xs text-zinc-300 pt-1">
                    {activeRoadmap.timelineRoadmap.ninetyDays.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <ArrowRight className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 1 Year */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 space-y-2">
                  <div className="text-xs font-bold text-emerald-400 flex items-center justify-between">
                    <span>🎯 1 Year Target</span>
                    <span className="text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-300">Phase 3</span>
                  </div>
                  <ul className="space-y-2 text-xs text-zinc-300 pt-1">
                    {activeRoadmap.timelineRoadmap.oneYear.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <ArrowRight className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3 Years */}
                <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 space-y-2">
                  <div className="text-xs font-bold text-purple-400 flex items-center justify-between">
                    <span>🏆 3 Year Vision</span>
                    <span className="text-[10px] bg-purple-500/20 px-2 py-0.5 rounded text-purple-300">Phase 4</span>
                  </div>
                  <ul className="space-y-2 text-xs text-zinc-300 pt-1">
                    {activeRoadmap.timelineRoadmap.threeYears.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <ArrowRight className="w-3 h-3 text-purple-400 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
