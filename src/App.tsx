import React, { useState } from 'react';
import { Tab, StudentProfile } from './types';
import {
  INITIAL_STUDENT_PROFILE,
  MOCK_OPPORTUNITIES,
  MOCK_ROADMAP,
  MOCK_ESSAYS,
  MOCK_COURSES,
} from './mockData';

import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { PublicLanding } from './components/PublicLanding';
import { LoginModal } from './components/LoginModal';
import { ConversationalOnboarding } from './components/ConversationalOnboarding';

import { HomeDashboard } from './components/HomeDashboard';
import { ProfileTab } from './components/ProfileTab';
import { RoadmapTab } from './components/RoadmapTab';
import { OpportunitiesTab } from './components/OpportunitiesTab';
import { EssayCoachTab } from './components/EssayCoachTab';
import { ResumeTab } from './components/ResumeTab';
import { CoursesTab } from './components/CoursesTab';
import { CoachingTab } from './components/CoachingTab';
import { ArticlesTab } from './components/ArticlesTab';
import { SettingsTab } from './components/SettingsTab';
import { CareerDiscoveryQuiz } from './components/CareerDiscoveryQuiz';
import { PricingSection } from './components/PricingSection';

import { FloatingMentorChat } from './components/FloatingMentorChat';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [isOnboarding, setIsOnboarding] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isMentorChatOpen, setIsMentorChatOpen] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [student, setStudent] = useState<StudentProfile>(INITIAL_STUDENT_PROFILE);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setIsLoginModalOpen(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleCompleteOnboarding = (updatedProfile: StudentProfile) => {
    setStudent(updatedProfile);
    setIsOnboarding(false);
    setIsAuthenticated(true);
    setActiveTab('home');
  };

  if (isOnboarding) {
    return (
      <ConversationalOnboarding
        initialStudent={student}
        onComplete={handleCompleteOnboarding}
      />
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <PublicLanding
          onOpenLogin={() => setIsLoginModalOpen(true)}
          onStartOnboarding={() => setIsOnboarding(true)}
        />
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-900/15 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-50px] right-[-50px] w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[160px] pointer-events-none z-0"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar
          student={student}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isAuthenticated={isAuthenticated}
          onOpenLogin={() => setIsLoginModalOpen(true)}
          onLogout={handleLogout}
          onOpenOnboarding={() => setIsOnboarding(true)}
          isSidebarOpen={isMobileSidebarOpen}
          onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        />

        <div className="flex-1 flex max-w-7xl w-full mx-auto">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            isOpen={isMobileSidebarOpen}
            onClose={() => setIsMobileSidebarOpen(false)}
          />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
            {activeTab === 'home' && (
              <HomeDashboard
                student={student}
                setActiveTab={setActiveTab}
                onOpenMentor={() => setIsMentorChatOpen(true)}
              />
            )}

            {activeTab === 'profile' && <ProfileTab student={student} />}

            {activeTab === 'quiz' && (
              <CareerDiscoveryQuiz
                onSelectCareerRoadmap={() => setActiveTab('quiz')}
              />
            )}

            {activeTab === 'roadmap' && (
              <RoadmapTab initialRoadmap={MOCK_ROADMAP} />
            )}

            {activeTab === 'opportunities' && (
              <OpportunitiesTab initialOpportunities={MOCK_OPPORTUNITIES} />
            )}

            {activeTab === 'essay' && (
              <EssayCoachTab initialEssays={MOCK_ESSAYS} />
            )}

            {activeTab === 'resume' && <ResumeTab student={student} />}

            {activeTab === 'courses' && (
              <CoursesTab initialCourses={MOCK_COURSES} />
            )}

            {activeTab === 'coaching' && <CoachingTab />}

            {activeTab === 'articles' && <ArticlesTab />}

            {activeTab === 'pricing' && <PricingSection />}

            {activeTab === 'settings' && (
              <SettingsTab
                student={student}
                onUpdateStudent={(updated) => setStudent(updated)}
              />
            )}
          </main>
        </div>

        <FloatingMentorChat
          isOpen={isMentorChatOpen}
          onToggle={() => setIsMentorChatOpen(!isMentorChatOpen)}
        />

        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      </div>
    </div>
  );
}
