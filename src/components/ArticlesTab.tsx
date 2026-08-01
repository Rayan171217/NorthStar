import React, { useState } from 'react';
import {
  Compass,
  Search,
  BookOpen,
  ArrowRight,
  Sparkles,
  Bookmark,
  Award,
  HelpCircle,
  Route,
  Send,
  Bot,
  User,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  bulletPoints?: string[];
}

interface ChatThread {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ElementType;
  messages: ChatMessage[];
  suggestedPrompts: string[];
}

const INITIAL_THREADS: ChatThread[] = [
  {
    id: 'chat-confusion',
    title: '1. Career Confusion & Pathway Switch',
    subtitle: 'Pivoting from Pre-Med / Pure Biology to AI & CS',
    badge: 'Career Switch',
    icon: HelpCircle,
    messages: [
      {
        id: 'c1-m1',
        sender: 'user',
        text: "I'm in Grade 11 and feeling really confused. I spent 2 years building a Pre-Med profile with biology olympiads and hospital volunteering, but recently I discovered a passion for AI and Quantitative CS. Am I too late to switch pathways, and how do I pivot without losing my past progress?",
        timestamp: '10:14 AM',
      },
      {
        id: 'c1-m2',
        sender: 'ai',
        text: "It is absolutely not too late! In fact, top universities like Stanford, Imperial, and MIT value interdisciplinary 'spike' profiles far more than narrow single-subject profiles. Here is how we turn your shift into a powerful admissions hook:",
        timestamp: '10:15 AM',
        bulletPoints: [
          "The Computational Biology Hook: Don't abandon your bio background—combine it! Frame your profile as 'AI for Genomic Sequencing & Healthcare Analytics'. Your biology foundation gives you subject-matter authority that pure CS students lack.",
          "Repositioning Existing Work: Re-frame your hospital volunteering as a field study identifying workflow bottlenecks for medical AI software.",
          "Next 3 Months Action: Build a Machine Learning model analyzing publicly available clinical trial datasets, and submit it to the IRIS Science Fair or ArXiv pre-print repository."
        ]
      },
      {
        id: 'c1-m3',
        sender: 'user',
        text: "That makes so much sense! So I don't have to erase my Pre-Med work, I just re-frame it as computational healthcare?",
        timestamp: '10:16 AM',
      },
      {
        id: 'c1-m4',
        sender: 'ai',
        text: "Exactly. Admissions officers love authentic evolution. You're not starting from scratch—you're ascending to an interdisciplinary frontier. By connecting Bio + AI, you demonstrate genuine intellectual curiosity rather than a artificial checklist.",
        timestamp: '10:16 AM',
      },
    ],
    suggestedPrompts: [
      "How do I explain this pivot in my Common App essay?",
      "What AP courses should I add for Grade 12 to prove my CS readiness?",
      "Which summer research programs accept bio-computational projects?",
    ],
  },
  {
    id: 'chat-domain',
    title: '2. Domain Deep Dive & Field Mastery',
    subtitle: 'Exploring CS + Quantitative Economics at Stanford & Imperial',
    badge: 'Domain Exploration',
    icon: Compass,
    messages: [
      {
        id: 'c2-m1',
        sender: 'user',
        text: "Can you break down what an undergrad in CS + Quantitative Economics at top target schools like Stanford (REA) or Imperial (UCAS) actually entails? What high school projects matter most to admissions committees in this domain?",
        timestamp: '11:02 AM',
      },
      {
        id: 'c2-m2',
        sender: 'ai',
        text: "Great question! The CS + Quantitative Economics intersection is one of the highest-demand pathways globally. Here is what admissions committees look for in this domain:",
        timestamp: '11:03 AM',
        bulletPoints: [
          "Core Mathematical Rigor: Stanford and Imperial demand strong proof-based math skills (AP Calculus BC, Multivariable Calculus, or AMC 12 / TMUA logic tests).",
          "High-Impact Projects That Matter: 1) Algorithmic Trading & Order-Book Simulation in C++, 2) Data Science Research analyzing market sentiment using NLP on news feeds, 3) Reaching USACO Gold or winning fintech hackathons.",
          "Demonstrated Intellectual Curiosity: University-level coursework in Stochastic Calculus, Machine Learning, or Financial Econometrics."
        ]
      },
      {
        id: 'c2-m3',
        sender: 'user',
        text: "How can I stand out against thousands of applicants with 1550+ SAT scores?",
        timestamp: '11:04 AM',
      },
      {
        id: 'c2-m4',
        sender: 'ai',
        text: "Scores are just the baseline ticket. What gets you admitted is a 'Signature Project'—a unique creation with real users, cited research, or deployed software. A published paper on ArXiv or a tool used by 1,000+ traders weighs 10x more than an extra 20 points on the SAT.",
        timestamp: '11:05 AM',
      },
    ],
    suggestedPrompts: [
      "What are top research competitions for Quantitative Finance?",
      "Can you give me 3 specific project ideas in CS + Economics?",
      "How does Imperial UCAS personal statement differ from US Common App?",
    ],
  },
  {
    id: 'chat-pathway',
    title: '3. Pathway Roadmap & Execution',
    subtitle: 'Quarterly Timeline & Milestone Plan for Grade 11 to 12',
    badge: 'Admissions Pathway',
    icon: Route,
    messages: [
      {
        id: 'c3-m1',
        sender: 'user',
        text: "I'm clear on my CS + FinTech goal now! What exact quarter-by-quarter timeline should I follow for my Grade 11–12 milestones, testing, and application deadlines?",
        timestamp: '02:20 PM',
      },
      {
        id: 'c3-m2',
        sender: 'ai',
        text: "Here is your customized 4-Quarter Admissions Execution Roadmap:",
        timestamp: '02:21 PM',
        bulletPoints: [
          "Grade 11 Q3 (Current): Target SAT Diagnostic score 1560+ (Focus on Digital SAT Math modules). Complete initial prototype of your Computational Research Paper.",
          "Grade 11 Q4 (Spring): Register for AP Computer Science A & AP Calculus BC exams. Submit research to IRIS Science Fair & ArXiv pre-print repository.",
          "Grade 12 Q1 (Summer / Early Fall): Draft Common App Personal Statement around your interdisciplinary pivot. Request 2 Recommendation Letters (1 Math/CS teacher + 1 Economics teacher).",
          "Grade 12 Q2 (Fall Deadline): Nov 1 - Submit Stanford REA application. Oct 15 - Submit Imperial College UCAS application."
        ]
      },
      {
        id: 'c3-m3',
        sender: 'user',
        text: "This gives me absolute clarity. How do I track my progress on these milestones week by week?",
        timestamp: '02:22 PM',
      },
      {
        id: 'c3-m4',
        sender: 'ai',
        text: "You can use the Roadmap tab right here in NorthStar! All these milestones are pre-loaded into your interactive tracker with action items, due dates, and status checkboxes.",
        timestamp: '02:23 PM',
      },
    ],
    suggestedPrompts: [
      "Show me how to organize recommendation letter requests.",
      "What should I prioritize this week for SAT Math 800?",
      "How do I prepare for Stanford REA interview questions?",
    ],
  },
];

const ChatSection: React.FC = () => {
  const [activeThreadId, setActiveThreadId] = useState<string>('chat-confusion');
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_THREADS);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const currentThread = threads.find((t) => t.id === activeThreadId) || threads[0];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Update state with user message
    setThreads((prevThreads) =>
      prevThreads.map((t) => {
        if (t.id === activeThreadId) {
          return {
            ...t,
            messages: [...t.messages, userMsg],
          };
        }
        return t;
      })
    );

    if (!textToSend) setInputMessage('');
    setIsTyping(true);

    // Simulated AI response based on thread context
    setTimeout(() => {
      let responseText = "That's a strategic angle! Let's incorporate that into your NorthStar roadmap and profile score calculation.";
      let bullets: string[] | undefined = undefined;

      if (activeThreadId === 'chat-confusion') {
        responseText = "Great question regarding your career shift! I've logged this pivot into your target profile settings. We will prioritize computational biology & AI research for your next quarterly milestone.";
      } else if (activeThreadId === 'chat-domain') {
        responseText = "Inside the CS + Quantitative domain, consistency in algorithmic problem solving and published research is key. Focus on getting your ArXiv pre-print verified by a faculty mentor.";
      } else {
        responseText = "I've added these execution steps to your Roadmap tab! Make sure to keep your SAT practice log updated in the Courses module.";
        bullets = [
          "Check off Q3 SAT Math diagnostic target in the Roadmap tab",
          "Draft initial outline for Stanford REA supplemental essays",
          "Schedule 1-on-1 counselor strategy sync in the Coaching tab"
        ];
      }

      const aiMsg: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        bulletPoints: bullets,
      };

      setThreads((prevThreads) =>
        prevThreads.map((t) => {
          if (t.id === activeThreadId) {
            return {
              ...t,
              messages: [...t.messages, aiMsg],
            };
          }
          return t;
        })
      );
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* 3 Chat Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {threads.map((t) => {
          const Icon = t.icon;
          const isActive = t.id === activeThreadId;
          return (
            <button
              key={t.id}
              onClick={() => setActiveThreadId(t.id)}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-3 ${
                isActive
                  ? 'bg-blue-600/10 border-blue-500/50 shadow-xl shadow-blue-900/20'
                  : 'bg-zinc-900/60 border-white/10 hover:border-white/20 hover:bg-zinc-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  isActive ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30' : 'bg-white/5 text-zinc-400'
                }`}>
                  {t.badge}
                </span>
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-zinc-500'}`} />
              </div>

              <div>
                <h3 className={`font-bold text-sm ${isActive ? 'text-white' : 'text-zinc-200'}`}>
                  {t.title}
                </h3>
                <p className="text-[11px] text-zinc-400 mt-1 line-clamp-1">
                  {t.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-blue-400 pt-2 border-t border-white/5">
                <span>View Dialogue Stream</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Chat Box Panel */}
      <div className="rounded-2xl bg-zinc-950 border border-white/10 p-4 sm:p-6 space-y-4 shadow-2xl">
        {/* Chat Thread Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">{currentThread.title}</h3>
              <p className="text-[11px] text-zinc-400">{currentThread.subtitle}</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold hidden sm:block">
            Verified Advisor
          </span>
        </div>

        {/* Message History List */}
        <div className="space-y-4 max-h-[450px] overflow-y-auto custom-scrollbar pr-2 py-2">
          {currentThread.messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 text-xs ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'ai' && (
                <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-xl p-4 rounded-2xl space-y-2 leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-zinc-900 border border-white/10 text-zinc-200 rounded-tl-none'
                }`}
              >
                <div className="flex items-center justify-between gap-4 text-[10px] opacity-75 font-mono mb-1">
                  <span className="font-bold">{msg.sender === 'user' ? 'Aarav Mehta' : 'NorthStar AI Counselor'}</span>
                  <span>{msg.timestamp}</span>
                </div>

                <p>{msg.text}</p>

                {msg.bulletPoints && (
                  <ul className="space-y-2 pt-2 border-t border-white/10">
                    {msg.bulletPoints.map((bp, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-zinc-800 border border-white/10 flex items-center justify-center text-zinc-300 shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-blue-400 font-semibold p-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>NorthStar AI Counselor is thinking...</span>
            </div>
          )}
        </div>

        {/* Suggested Prompt Chips */}
        <div className="pt-2 border-t border-white/10 space-y-2">
          <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
            Quick Follow-up Questions:
          </div>
          <div className="flex flex-wrap gap-2">
            {currentThread.suggestedPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-[11px] text-zinc-300 hover:text-white transition-all text-left flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-blue-400 shrink-0" />
                <span>{prompt}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Message Input Box */}
        <div className="flex items-center gap-2 pt-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask the counselor a question about your pathway, course choices, or switch strategy..."
            className="flex-1 p-3 bg-zinc-900 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={() => handleSendMessage()}
            className="px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-blue-900/30"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const ArticlesTab: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'chats' | 'articles'>('chats');
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');

  const articles = [
    {
      id: 'a1',
      title: 'How to Frame a Tier-1 Extracurricular Activity for Stanford & MIT',
      category: 'Profile Building',
      readTime: '6 min read',
      summary:
        'Learn how to quantify student club leadership, open-source code contributions, and community app downloads into an unquestionable Tier 1 narrative.',
      tags: ['Extracurriculars', 'Stanford', 'Tier 1'],
    },
    {
      id: 'a2',
      title: 'Complete Guide to US Study-Abroad Scholarships for Indian Students',
      category: 'Financial Aid',
      readTime: '8 min read',
      summary:
        'Step-by-step walkthrough for Tata Endowment, Inlaks Grants, and Need-Blind US university financial aid policies.',
      tags: ['Scholarships', 'Tata Endowment', 'Financial Aid'],
    },
    {
      id: 'a3',
      title: 'Common App Main Essay: Deconstructing the "Vulnerable Failure" Hook',
      category: 'Essays',
      readTime: '5 min read',
      summary:
        'Why starting your essay with a technical crash or classroom mistake beats generic success lists every single time.',
      tags: ['Common App', 'Hook Strategy', 'Writing'],
    },
    {
      id: 'a4',
      title: 'Imperial College London & Cambridge CS: Ace the TMUA Test & Interview',
      category: 'UK Admissions',
      readTime: '7 min read',
      summary:
        'Master mathematical logic problems and technical interview questions for UK top computer science programs.',
      tags: ['Oxbridge', 'Imperial', 'TMUA Prep'],
    },
  ];

  const filtered = articles.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase());
    const matchesTopic = selectedTopic === 'All' || a.category === selectedTopic;
    return matchesSearch && matchesTopic;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>Admissions Playbooks & AI Dialogues</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            NorthStar Knowledge Base & AI Chats
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Interactive AI counselor dialogues on career pivots, domain deep dives, and Ivy League playbooks.
          </p>
        </div>

        {/* View Switcher Toggle */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-zinc-900 border border-white/10 shrink-0">
          <button
            onClick={() => setActiveSubTab('chats')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeSubTab === 'chats'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Career Chats (3)</span>
          </button>
          <button
            onClick={() => setActiveSubTab('articles')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeSubTab === 'articles'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Playbook Guides ({articles.length})</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {activeSubTab === 'chats' ? (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Interactive AI Counselor Dialogues</span>
              </div>
              <h2 className="text-xl font-bold text-white mt-1">
                Real-world Career & Pathway Advisory Chats
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Explore three real student consultation dialogues covering career switches, domain deep-dives, and execution roadmaps.
              </p>
            </div>
            <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-zinc-900 border border-white/10 self-start sm:self-center">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-2"></span>
              <span className="text-[11px] font-bold text-zinc-300 mr-2">Live AI Assistant Active</span>
            </div>
          </div>

          {/* Chat Selector Tabs & Interactive Chat Engine */}
          <ChatSection />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Search & Topic Filters */}
          <div className="p-4 rounded-2xl bg-[#08080a] border border-white/10 shadow-2xl space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Common App hooks, Tata Trusts scholarship, TMUA prep..."
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar text-xs">
              {['All', 'Profile Building', 'Financial Aid', 'Essays', 'UK Admissions'].map(
                (t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTopic(t)}
                    className={`px-3.5 py-1.5 rounded-xl font-semibold transition-all ${
                      selectedTopic === t
                        ? 'bg-white text-black font-bold'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/10'
                    }`}
                  >
                    {t}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((a) => (
              <div
                key={a.id}
                className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold">
                      {a.category}
                    </span>
                    <span className="text-[10px] text-zinc-500">{a.readTime}</span>
                  </div>

                  <h3 className="font-bold text-white text-base">
                    {a.title}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {a.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {a.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 text-[10px] border border-white/5"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="pt-3 border-t border-white/10 text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center justify-between">
                  <span>Read Playbook Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

