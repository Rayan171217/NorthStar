export type Tab =
  | 'home'
  | 'profile'
  | 'quiz'
  | 'roadmap'
  | 'opportunities'
  | 'essay'
  | 'resume'
  | 'courses'
  | 'coaching'
  | 'articles'
  | 'pricing'
  | 'settings';

export interface UniversityTarget {
  id: string;
  name: string;
  country: string;
  program: string;
  fitScore: number;
  tier: 'Reach' | 'Target' | 'Safety';
  deadline: string;
  acceptanceRate: string;
  location: string;
}

export interface ExtracurricularItem {
  id: string;
  title: string;
  role: string;
  organization: string;
  hoursPerWeek: number;
  weeksPerYear: number;
  impact: string;
  tier: 'Tier 1 (National/Global)' | 'Tier 2 (State/Regional)' | 'Tier 3 (School/Local)';
  category: 'Leadership & STEM' | 'Community' | 'Competition' | 'Arts';
}

export interface HonorItem {
  id: string;
  title: string;
  level: 'International' | 'National' | 'State' | 'School';
  year: string;
}

export interface StudentProfile {
  name: string;
  gradeAge: string;
  school: string;
  targetPathways: string;
  profileScore: number;
  previousScore: number;
  streakDays: number;
  careerDirections: string[];
  recommendedSubjects: string[];
  signatureAchievement: string;
  budgetConstraint: string;
  gpa: string;
  satScore: string;
  satTarget: string;
  apCourses: string[];
  targetUniversities: UniversityTarget[];
  extracurriculars: ExtracurricularItem[];
  honors: HonorItem[];
}

export interface Opportunity {
  id: string;
  title: string;
  organizer: string;
  category: 'Competition' | 'Hackathon' | 'Research' | 'Scholarship' | 'Summer Program';
  region: 'US' | 'UK' | 'India' | 'Global' | 'Remote';
  deadline: string;
  prizeOrPerk: string;
  eligibility: string;
  tags: string[];
  bookmarked: boolean;
  applied: boolean;
}

export interface RoadmapMilestone {
  id: string;
  grade: 'Grade 9' | 'Grade 10' | 'Grade 11' | 'Grade 12';
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  title: string;
  category: 'Academics' | 'Leadership' | 'Testing' | 'Applications';
  status: 'Completed' | 'In Progress' | 'Upcoming';
  dueDate: string;
  description: string;
  actionItem?: string;
}

export interface EssayDraft {
  id: string;
  promptTitle: string;
  category: 'Common App Main' | 'UC PIQ #1' | 'Stanford Supplemental' | 'Imperial Motivation Statement';
  maxWords: number;
  content: string;
  lastUpdated: string;
  feedback?: {
    hookScore: number;
    voiceScore: number;
    impactScore: number;
    overallScore: number;
    strengths: string[];
    improvements: string[];
    revisedSnippet: string;
  };
}

export interface CourseModule {
  id: string;
  title: string;
  subject: 'SAT Math' | 'SAT Digital Reading' | 'AP CS A' | 'College Admissions Strategy';
  progress: number;
  lessonsCount: number;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'mentor';
  text: string;
  timestamp: string;
  topic?: string;
}

export interface SampleConversation {
  id: string;
  title: string;
  subtitle: string;
  messages: ChatMessage[];
}
