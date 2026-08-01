import React, { useState } from 'react';
import { CourseModule } from '../types';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  BarChart,
  Sparkles,
  ArrowRight,
  Play,
} from 'lucide-react';

interface CoursesTabProps {
  initialCourses: CourseModule[];
}

export const CoursesTab: React.FC<CoursesTabProps> = ({ initialCourses }) => {
  const [courses, setCourses] = useState<CourseModule[]>(initialCourses);
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  const sampleQuestion = {
    title: 'SAT Digital Math Hard Practice Question',
    prompt:
      'If 3x + 7y = 29 and 2x - y = 12, what is the value of x + y?',
    options: ['4', '5', '7', '9'],
    correctIndex: 3,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>SAT, AP & Admissions Prep</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Test Prep & Skill Modules
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Diagnostic modules configured for Aarav Mehta’s 1560+ SAT target & AP CS score 5.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold">
            Target SAT: 1560+
          </span>
        </div>
      </div>

      {/* Course Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold">
                  {course.subject}
                </span>
                <span className="text-[10px] text-zinc-400 font-semibold">
                  {course.difficulty}
                </span>
              </div>

              <h3 className="font-bold text-white text-base">
                {course.title}
              </h3>

              <div className="flex items-center gap-3 text-xs text-zinc-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-zinc-500" />
                  {course.duration}
                </span>
                <span>·</span>
                <span>{course.lessonsCount} Lessons</span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[11px] text-zinc-400 font-semibold">
                  <span>Module Mastery</span>
                  <span className="text-blue-400">{course.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-zinc-900 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveQuiz(course.id)}
              className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-100 font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              <Play className="w-3.5 h-3.5 text-blue-400 fill-blue-400" />
              <span>Resume Practice Module</span>
            </button>
          </div>
        ))}
      </div>

      {/* Interactive SAT Practice Question Component */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Diagnostic Practice</span>
          </div>
          <span className="text-xs text-zinc-500 font-mono">SAT Math Section</span>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-white">
            {sampleQuestion.prompt}
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {sampleQuestion.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => setQuizAnswer(i)}
                className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                  quizAnswer === i
                    ? i === 3
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                    : 'bg-zinc-900 text-zinc-200 border-white/10 hover:border-blue-500/40'
                }`}
              >
                Option {String.fromCharCode(65 + i)}: {opt}
              </button>
            ))}
          </div>

          {quizAnswer !== null && (
            <div className="p-3 rounded-xl bg-zinc-900/80 border border-white/10 text-xs text-zinc-300">
              {quizAnswer === 3 ? (
                <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Correct! Solving 2x - y = 12 gives y = 2x - 12. Substituting into 3x + 7(2x-12) = 29 yields 17x = 119, so x = 7, y = 2, and x + y = 9. Excellent logic!
                </span>
              ) : (
                <span className="text-amber-400 font-semibold">
                  Incorrect. Substitute y = 2x - 12 into the first equation: 3x + 14x - 84 = 29 → 17x = 119 → x = 7, y = 2. Therefore x + y = 9.
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
