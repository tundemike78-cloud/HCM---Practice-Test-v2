import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  GraduationCap, 
  MessageSquare, 
  ClipboardList, 
  Bookmark, 
  BarChart3, 
  ChevronRight, 
  ChevronLeft,
  Search,
  CheckCircle2,
  Trophy,
  Clock,
  ArrowLeft,
  Play,
  Lightbulb,
  AlertCircle,
  HelpCircle,
  Zap,
  Briefcase,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MODULES, ROLES, FLASHCARDS, Module, RolePrep, Flashcard } from './data';
import { Card, ProgressBar, Badge, SectionTitle } from './components/UI';

type View = 'dashboard' | 'modules' | 'module-detail' | 'interview-prep' | 'role-detail' | 'flashcards' | 'quiz' | 'bookmarks' | 'mock-interview' | 'study-cards' | 'notes';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [selectedRole, setSelectedRole] = useState<RolePrep | null>(null);
  const [mockQuestion, setMockQuestion] = useState<{q: string, a: string} | null>(null);
  const [showMockAnswer, setShowMockAnswer] = useState(false);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [activeNote, setActiveNote] = useState<string | null>(null);

  // Flashcard State
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledCards, setShuffledCards] = useState<Flashcard[]>(FLASHCARDS);

  const shuffleCards = () => {
    const shuffled = [...FLASHCARDS].sort(() => Math.random() - 0.5);
    setShuffledCards(shuffled);
    setFlashcardIndex(0);
    setIsFlipped(false);
  };

  const nextCard = () => {
    setFlashcardIndex((prev) => (prev + 1) % shuffledCards.length);
    setIsFlipped(false);
  };

  const prevCard = () => {
    setFlashcardIndex((prev) => (prev - 1 + shuffledCards.length) % shuffledCards.length);
    setIsFlipped(false);
  };

  const flipCard = () => setIsFlipped(!isFlipped);

  const startMockInterview = (role: RolePrep) => {
    const randomQ = role.questions[Math.floor(Math.random() * role.questions.length)];
    setMockQuestion({ q: randomQ.question, a: randomQ.answer });
    setShowMockAnswer(false);
    setCurrentView('mock-interview');
  };

  // Load progress from local storage
  useEffect(() => {
    const savedProgress = localStorage.getItem('workday_coach_progress');
    if (savedProgress) setProgress(JSON.parse(savedProgress));
    
    const savedBookmarks = localStorage.getItem('workday_coach_bookmarks');
    if (savedBookmarks) setBookmarks(JSON.parse(savedBookmarks));

    const savedNotes = localStorage.getItem('workday_coach_notes');
    if (savedNotes) setNotes(JSON.parse(savedNotes));
  }, []);

  const saveNote = (id: string, content: string) => {
    const newNotes = { ...notes, [id]: content };
    setNotes(newNotes);
    localStorage.setItem('workday_coach_notes', JSON.stringify(newNotes));
  };

  const toggleProgress = (id: string) => {
    const newProgress = { ...progress, [id]: !progress[id] };
    setProgress(newProgress);
    localStorage.setItem('workday_coach_progress', JSON.stringify(newProgress));
  };

  const toggleBookmark = (id: string) => {
    const newBookmarks = bookmarks.includes(id) 
      ? bookmarks.filter(b => b !== id) 
      : [...bookmarks, id];
    setBookmarks(newBookmarks);
    localStorage.setItem('workday_coach_bookmarks', JSON.stringify(newBookmarks));
  };

  const completedCount = Object.values(progress).filter(Boolean).length;
  const totalItems = MODULES.length;
  const overallProgress = (completedCount / totalItems) * 100;

  const SidebarItem = ({ icon: Icon, label, view, active }: { icon: any, label: string, view: View, active: boolean }) => (
    <button 
      onClick={() => {
        setCurrentView(view);
        setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        active 
          ? 'bg-emerald-50 text-emerald-700 font-medium' 
          : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'
      }`}
    >
      <Icon size={20} />
      <span className="text-sm">{label}</span>
    </button>
  );

  return (
    <div className="flex min-h-screen bg-zinc-50 text-zinc-900 font-sans relative">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 z-50 h-screen w-64 border-r border-zinc-200 bg-white p-6 flex flex-col gap-8 transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex items-center justify-between lg:justify-start gap-3 px-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="font-bold text-sm leading-tight">Workday HCM</h1>
              <p className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">Coach Pro</p>
            </div>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-zinc-100 rounded-lg text-zinc-500"
          >
            <ArrowLeft size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          <p className="px-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Main Menu</p>
          <SidebarItem icon={LayoutDashboard} label="Dashboard" view="dashboard" active={currentView === 'dashboard'} />
          <SidebarItem icon={BookOpen} label="Modules" view="modules" active={currentView === 'modules' || currentView === 'module-detail'} />
          <SidebarItem icon={Layers} label="Study Cards" view="study-cards" active={currentView === 'study-cards'} />
          <SidebarItem icon={GraduationCap} label="Interview Prep" view="interview-prep" active={currentView === 'interview-prep' || currentView === 'role-detail'} />
          <SidebarItem icon={MessageSquare} label="Mock Interview" view="mock-interview" active={currentView === 'mock-interview'} />
          <SidebarItem icon={Zap} label="Flashcards" view="flashcards" active={currentView === 'flashcards'} />
          <SidebarItem icon={ClipboardList} label="Quiz Mode" view="quiz" active={currentView === 'quiz'} />
          
          <p className="px-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-6 mb-2">Personal</p>
          <SidebarItem icon={Bookmark} label="Bookmarks" view="bookmarks" active={currentView === 'bookmarks'} />
          <SidebarItem icon={ClipboardList} label="My Notes" view="notes" active={currentView === 'notes'} />
        </nav>

        <div className="mt-auto p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold text-zinc-400 uppercase">Overall Progress</span>
            <span className="text-[10px] font-bold text-emerald-600">{Math.round(overallProgress)}%</span>
          </div>
          <ProgressBar progress={overallProgress} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 bg-white border-b border-zinc-200 px-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <GraduationCap size={18} />
            </div>
            <span className="font-bold text-sm">Workday Coach</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-zinc-100 rounded-lg flex flex-col gap-1"
          >
            <div className="w-6 h-0.5 bg-zinc-600 rounded-full" />
            <div className="w-6 h-0.5 bg-zinc-600 rounded-full" />
            <div className="w-6 h-0.5 bg-zinc-600 rounded-full" />
          </button>
        </header>

        <div className="p-4 md:p-10 max-w-6xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {currentView === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 tracking-tight">Welcome back, Coach!</h2>
                  <p className="text-zinc-500 mt-1 text-sm md:text-base">Ready to master Workday HCM today?</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                  <div className="bg-white border border-zinc-200 p-3 rounded-2xl flex items-center gap-3 flex-1 sm:flex-none">
                    <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                      <Trophy size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase">Streak</p>
                      <p className="text-sm font-bold">12 Days</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <Card className="bg-emerald-600 text-white border-none">
                  <div className="flex flex-col h-full justify-between">
                    <div>
                      <h3 className="text-lg font-semibold mb-1">Certification Goal</h3>
                      <p className="text-emerald-100 text-sm">You've completed {completedCount} of {totalItems} modules.</p>
                    </div>
                    <div className="mt-6">
                      <div className="flex justify-between text-xs mb-2">
                        <span>Progress</span>
                        <span>{Math.round(overallProgress)}%</span>
                      </div>
                      <div className="w-full bg-emerald-700/50 rounded-full h-2">
                        <div className="bg-white h-full rounded-full" style={{ width: `${overallProgress}%` }} />
                      </div>
                    </div>
                  </div>
                </Card>

                <Card>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                      <Clock size={20} />
                    </div>
                    <Badge variant="info">Next Up</Badge>
                  </div>
                  <h3 className="font-bold text-zinc-900">Security Groups</h3>
                  <p className="text-xs text-zinc-500 mt-1">Estimated: 15 mins</p>
                  <button 
                    onClick={() => {
                      setSelectedModule(MODULES.find(m => m.id === 'security') || null);
                      setCurrentView('module-detail');
                    }}
                    className="mt-4 w-full py-2 bg-zinc-900 text-white rounded-xl text-sm font-medium hover:bg-zinc-800 transition-colors"
                  >
                    Continue Learning
                  </button>
                </Card>

                <Card>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                      <MessageSquare size={20} />
                    </div>
                    <Badge>Interview Prep</Badge>
                  </div>
                  <h3 className="font-bold text-zinc-900">Functional Consultant</h3>
                  <p className="text-xs text-zinc-500 mt-1">15 Questions • 2 Scenarios</p>
                  <button 
                    onClick={() => {
                      setSelectedRole(ROLES.find(r => r.id === 'functional-consultant') || null);
                      setCurrentView('role-detail');
                    }}
                    className="mt-4 w-full py-2 border border-zinc-200 text-zinc-900 rounded-xl text-sm font-medium hover:bg-zinc-50 transition-colors"
                  >
                    Practice Role
                  </button>
                </Card>
              </div>

              <SectionTitle title="Learning Path" subtitle="Master these 12 modules to ace your certification." />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MODULES.map((module) => (
                  <Card 
                    key={module.id} 
                    onClick={() => {
                      setSelectedModule(module);
                      setCurrentView('module-detail');
                    }}
                    className="group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-zinc-50 text-zinc-600 rounded-2xl flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                        <module.icon size={24} />
                      </div>
                      {progress[module.id] && <CheckCircle2 className="text-emerald-500" size={20} />}
                    </div>
                    <h4 className="font-bold text-zinc-900">{module.title}</h4>
                    <p className="text-xs text-zinc-500 mt-2 line-clamp-2">{module.summary}</p>
                    <div className="mt-4 flex items-center text-xs font-bold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      Start Module <ChevronRight size={14} />
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {currentView === 'modules' && (
            <motion.div 
              key="modules"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <SectionTitle title="Course Modules" subtitle="Structured learning for Workday HCM certification." />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MODULES.map((module) => (
                  <Card 
                    key={module.id} 
                    onClick={() => {
                      setSelectedModule(module);
                      setCurrentView('module-detail');
                    }}
                    className="flex gap-6 items-center"
                  >
                    <div className="w-16 h-16 bg-zinc-50 text-zinc-600 rounded-2xl flex items-center justify-center shrink-0">
                      <module.icon size={32} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-zinc-900">{module.title}</h4>
                        {progress[module.id] && <Badge variant="success">Completed</Badge>}
                      </div>
                      <p className="text-sm text-zinc-500 line-clamp-1">{module.summary}</p>
                    </div>
                    <ChevronRight className="text-zinc-300" size={20} />
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {currentView === 'module-detail' && selectedModule && (
            <motion.div 
              key="module-detail"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <button 
                onClick={() => setCurrentView('modules')}
                className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 mb-6 transition-colors"
              >
                <ArrowLeft size={18} />
                <span className="text-sm font-medium">Back to Modules</span>
              </button>

              <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-8">
                <div className="flex gap-4 items-center">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
                    <selectedModule.icon size={28} />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">{selectedModule.title}</h2>
                    <div className="flex gap-2 mt-1">
                      <Badge variant="info">Module</Badge>
                      <Badge>15-20 mins</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button 
                    onClick={() => toggleBookmark(selectedModule.id)}
                    className={`p-3 rounded-xl border transition-all ${bookmarks.includes(selectedModule.id) ? 'bg-amber-50 border-amber-200 text-amber-600' : 'bg-white border-zinc-200 text-zinc-400 hover:text-zinc-900'}`}
                  >
                    <Bookmark size={20} fill={bookmarks.includes(selectedModule.id) ? "currentColor" : "none"} />
                  </button>
                  <button 
                    onClick={() => toggleProgress(selectedModule.id)}
                    className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${progress[selectedModule.id] ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-zinc-900 text-white hover:bg-zinc-800'}`}
                  >
                    {progress[selectedModule.id] ? <><CheckCircle2 size={18} /> Completed</> : 'Mark as Complete'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <div className="flex gap-4 border-b border-zinc-200 mb-6">
                    <button className="px-4 py-2 text-sm font-bold text-emerald-600 border-b-2 border-emerald-600">Content</button>
                    <button 
                      onClick={() => {
                        setActiveNote(selectedModule.id);
                        setCurrentView('notes');
                      }}
                      className="px-4 py-2 text-sm font-medium text-zinc-500 hover:text-zinc-900"
                    >
                      My Notes
                    </button>
                  </div>

                  <section>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <BookOpen size={20} className="text-emerald-600" />
                      Concept Summary
                    </h3>
                    <Card className="bg-white leading-relaxed text-zinc-700">
                      {selectedModule.summary}
                    </Card>
                  </section>

                  <section>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <Play size={20} className="text-blue-600" />
                      Use Case & Example
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card className="bg-blue-50/50 border-blue-100">
                        <p className="text-[10px] font-bold text-blue-600 uppercase mb-2">Business Use Case</p>
                        <p className="text-sm text-zinc-700">{selectedModule.useCase}</p>
                      </Card>
                      <Card className="bg-zinc-900 text-zinc-100 border-none">
                        <p className="text-[10px] font-bold text-zinc-400 uppercase mb-2">Real-world Example</p>
                        <p className="text-sm">{selectedModule.example}</p>
                      </Card>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <HelpCircle size={20} className="text-purple-600" />
                      Mini Quiz
                    </h3>
                    {selectedModule.quiz.map((q, i) => (
                      <Card key={i} className="space-y-4">
                        <p className="font-medium text-zinc-900">{q.question}</p>
                        <div className="space-y-2">
                          {q.options.map((opt, optIdx) => (
                            <button 
                              key={optIdx}
                              className="w-full text-left p-3 rounded-xl border border-zinc-100 hover:border-emerald-200 hover:bg-emerald-50 transition-all text-sm"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </Card>
                    ))}
                  </section>
                </div>

                <div className="space-y-6">
                  <Card className="bg-amber-50 border-amber-100">
                    <h3 className="text-sm font-bold text-amber-800 mb-4 flex items-center gap-2">
                      <AlertCircle size={16} />
                      Common Mistakes
                    </h3>
                    <ul className="space-y-3">
                      {selectedModule.commonMistakes.map((m, i) => (
                        <li key={i} className="text-xs text-amber-900 flex gap-2">
                          <span className="text-amber-400 font-bold">•</span>
                          {m}
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="bg-emerald-50 border-emerald-100">
                    <h3 className="text-sm font-bold text-emerald-800 mb-4 flex items-center gap-2">
                      <Lightbulb size={16} />
                      Interview Tips
                    </h3>
                    <ul className="space-y-3">
                      {selectedModule.interviewTips.map((t, i) => (
                        <li key={i} className="text-xs text-emerald-900 flex gap-2">
                          <span className="text-emerald-400 font-bold">•</span>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}

          {currentView === 'interview-prep' && (
            <motion.div 
              key="interview-prep"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <SectionTitle title="Interview Prep by Role" subtitle="Targeted questions and answers for specific Workday roles." />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ROLES.map((role) => (
                  <Card 
                    key={role.id} 
                    onClick={() => {
                      setSelectedRole(role);
                      setCurrentView('role-detail');
                    }}
                    className="group flex flex-col h-full"
                  >
                    <div className="w-12 h-12 bg-zinc-50 text-zinc-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                      <Briefcase size={24} />
                    </div>
                    <h4 className="font-bold text-zinc-900 mb-2">{role.role}</h4>
                    <p className="text-xs text-zinc-500 line-clamp-3 mb-6 flex-1">{role.overview}</p>
                    <div className="flex flex-wrap gap-1 mb-6">
                      {role.knowledgeAreas.slice(0, 3).map((area, i) => (
                        <span key={i} className="text-[10px] bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-md">{area}</span>
                      ))}
                    </div>
                    <button className="w-full py-2 bg-zinc-900 text-white rounded-xl text-xs font-bold group-hover:bg-emerald-600 transition-colors">
                      View Prep Material
                    </button>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {currentView === 'role-detail' && selectedRole && (
            <motion.div 
              key="role-detail"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <button 
                onClick={() => setCurrentView('interview-prep')}
                className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 mb-6 transition-colors"
              >
                <ArrowLeft size={18} />
                <span className="text-sm font-medium">Back to Roles</span>
              </button>

              <div className="mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">{selectedRole.role}</h2>
                  <p className="text-zinc-500 mt-2 max-w-3xl text-sm md:text-base">{selectedRole.overview}</p>
                </div>
                <button 
                  onClick={() => startMockInterview(selectedRole)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-xl font-bold hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200"
                >
                  <Play size={18} fill="currentColor" /> Start Mock Simulator
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-1 space-y-6">
                  <Card className="bg-zinc-900 text-white border-none">
                    <h3 className="text-xs font-bold text-zinc-400 uppercase mb-4">Required Knowledge</h3>
                    <ul className="space-y-3">
                      {selectedRole.knowledgeAreas.map((area, i) => (
                        <li key={i} className="text-sm flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-emerald-400" />
                          {area}
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="bg-emerald-50 border-emerald-100">
                    <h3 className="text-xs font-bold text-emerald-800 uppercase mb-4">Consulting Tips</h3>
                    <ul className="space-y-4">
                      {selectedRole.consultingTips.map((tip, i) => (
                        <li key={i} className="text-xs text-emerald-900 leading-relaxed italic">
                          "{tip}"
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>

                <div className="lg:col-span-3 space-y-6">
                  <h3 className="text-xl font-bold text-zinc-900 flex items-center gap-2">
                    <MessageSquare size={24} className="text-emerald-600" />
                    Interview Q&A
                  </h3>
                  
                  {selectedRole.questions.map((q, i) => (
                    <Card key={i} className="overflow-hidden p-0 border-zinc-200">
                      <div className="p-6 bg-zinc-50 border-b border-zinc-200">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Question {i + 1}</span>
                          <Badge variant={q.type === 'scenario' ? 'warning' : 'info'}>
                            {q.type === 'scenario' ? 'Scenario Based' : 'Standard'}
                          </Badge>
                        </div>
                        <p className="font-bold text-zinc-900">{q.question}</p>
                      </div>
                      <div className="p-6 bg-white">
                        <p className="text-[10px] font-bold text-emerald-600 uppercase mb-3">Strong Sample Answer</p>
                        <p className="text-sm text-zinc-700 leading-relaxed">{q.answer}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentView === 'flashcards' && (
            <motion.div 
              key="flashcards"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center min-h-[70vh] max-w-4xl mx-auto px-4"
            >
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-zinc-900">Flashcards</h2>
                <p className="text-zinc-500 mt-2">Quick recall practice for core concepts. {flashcardIndex + 1} of {shuffledCards.length}</p>
              </div>
              
              <div className="w-full max-w-lg perspective-1000">
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                  className="relative w-full aspect-[4/3] cursor-pointer preserve-3d"
                  onClick={flipCard}
                >
                  {/* Front */}
                  <Card className="absolute inset-0 backface-hidden flex flex-col items-center justify-center text-center p-12 border-2 border-zinc-200 shadow-xl bg-white">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-6">Question</span>
                    <h3 className="text-2xl font-bold text-zinc-900 leading-tight">
                      {shuffledCards[flashcardIndex].question}
                    </h3>
                    <div className="mt-12 flex items-center gap-2 text-zinc-400 text-sm font-medium">
                      <Zap size={14} />
                      Click to reveal answer
                    </div>
                  </Card>

                  {/* Back */}
                  <Card 
                    className="absolute inset-0 backface-hidden flex flex-col items-center justify-center text-center p-12 border-2 border-emerald-500 shadow-xl bg-emerald-50 rotate-y-180"
                  >
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-6">Answer</span>
                    <p className="text-xl text-zinc-800 font-medium leading-relaxed">
                      {shuffledCards[flashcardIndex].answer}
                    </p>
                    <div className="mt-12 text-emerald-600 text-sm font-bold">
                      Got it!
                    </div>
                  </Card>
                </motion.div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
                <button 
                  onClick={prevCard}
                  className="px-6 py-3 rounded-xl border border-zinc-200 font-bold hover:bg-white hover:shadow-md transition-all flex items-center gap-2"
                >
                  <ChevronLeft size={20} />
                  Previous
                </button>
                
                <button 
                  onClick={shuffleCards}
                  className="px-6 py-3 rounded-xl border border-zinc-200 font-bold hover:bg-white hover:shadow-md transition-all flex items-center gap-2 text-zinc-600"
                  title="Shuffle Cards"
                >
                  <Zap size={20} />
                  Shuffle
                </button>

                <button 
                  onClick={nextCard}
                  className="px-8 py-3 rounded-xl bg-zinc-900 text-white font-bold hover:bg-zinc-800 hover:shadow-lg transition-all flex items-center gap-2"
                >
                  Next Card
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="mt-12 w-full max-w-md">
                <div className="flex justify-between text-[10px] font-bold text-zinc-400 uppercase mb-2">
                  <span>Progress</span>
                  <span>{Math.round(((flashcardIndex + 1) / shuffledCards.length) * 100)}%</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-emerald-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((flashcardIndex + 1) / shuffledCards.length) * 100}%` }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {currentView === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-2xl mx-auto"
            >
              <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold text-zinc-900">Quiz Mode</h2>
                <p className="text-zinc-500 mt-2">Test your knowledge across all modules.</p>
              </div>

              <Card className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-xs font-bold text-zinc-400">Question 4 of 20</span>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className={`w-8 h-1 rounded-full ${i < 4 ? 'bg-emerald-500' : i === 4 ? 'bg-zinc-300' : 'bg-zinc-100'}`} />
                    ))}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 mb-8">Which organization type is used to define the management hierarchy in Workday?</h3>

                <div className="space-y-3">
                  {['Cost Center', 'Region', 'Supervisory Organization', 'Company'].map((opt, i) => (
                    <button 
                      key={i}
                      className="w-full text-left p-4 rounded-2xl border border-zinc-100 hover:border-emerald-200 hover:bg-emerald-50 transition-all font-medium"
                    >
                      <span className="inline-block w-8 h-8 rounded-lg bg-zinc-50 text-zinc-400 text-center leading-8 mr-4 text-sm font-bold">{String.fromCharCode(65 + i)}</span>
                      {opt}
                    </button>
                  ))}
                </div>

                <div className="mt-10 flex flex-col sm:flex-row justify-between gap-4">
                  <button className="text-zinc-400 font-bold hover:text-zinc-900 transition-colors order-2 sm:order-1">Skip Question</button>
                  <button className="w-full sm:w-auto px-8 py-3 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-100 order-1 sm:order-2">Next Question</button>
                </div>
              </Card>
            </motion.div>
          )}

          {currentView === 'study-cards' && (
            <motion.div 
              key="study-cards"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <SectionTitle title="Study Cards" subtitle="Quick reference cards for every module." />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MODULES.map((module) => (
                  <Card key={module.id} className="flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-zinc-50 text-zinc-600 rounded-xl flex items-center justify-center">
                        <module.icon size={20} />
                      </div>
                      <h4 className="font-bold text-zinc-900">{module.title}</h4>
                    </div>
                    <p className="text-sm text-zinc-600 leading-relaxed mb-4 flex-1">
                      {module.summary}
                    </p>
                    <div className="pt-4 border-t border-zinc-100">
                      <p className="text-[10px] font-bold text-emerald-600 uppercase mb-2">Key Interview Tip</p>
                      <p className="text-xs text-zinc-500 italic">"{module.interviewTips[0]}"</p>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {currentView === 'notes' && (
            <motion.div 
              key="notes"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <SectionTitle title="My Notes" subtitle="Capture your thoughts and key takeaways." />
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-1 space-y-2">
                  {MODULES.map(m => (
                    <button
                      key={m.id}
                      onClick={() => setActiveNote(m.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all ${activeNote === m.id ? 'bg-emerald-600 text-white font-bold' : 'bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50'}`}
                    >
                      {m.title}
                      {notes[m.id] && <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block ml-2" />}
                    </button>
                  ))}
                </div>
                <div className="lg:col-span-3">
                  {activeNote ? (
                    <Card className="h-full min-h-[400px] flex flex-col">
                      <h3 className="text-xl font-bold mb-4">Notes for {MODULES.find(m => m.id === activeNote)?.title}</h3>
                      <textarea
                        value={notes[activeNote] || ''}
                        onChange={(e) => saveNote(activeNote, e.target.value)}
                        placeholder="Start typing your notes here..."
                        className="flex-1 w-full p-4 bg-zinc-50 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none text-zinc-700"
                      />
                    </Card>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center bg-white rounded-2xl border border-dashed border-zinc-300">
                      <ClipboardList size={48} className="text-zinc-200 mb-4" />
                      <h3 className="text-lg font-bold text-zinc-400">Select a module to start taking notes</h3>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {currentView === 'mock-interview' && (
            <motion.div 
              key="mock-interview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              {!mockQuestion ? (
                <div className="text-center py-12">
                  <SectionTitle 
                    title="Mock Interview Simulator" 
                    subtitle="Select a role to start your practice session. We'll simulate real-world interview questions with expert sample answers." 
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                    {ROLES.map((role) => (
                      <Card 
                        key={role.id} 
                        className="p-6 cursor-pointer hover:border-emerald-500 hover:shadow-xl transition-all group"
                        onClick={() => {
                          setSelectedRole(role);
                          startMockInterview(role);
                        }}
                      >
                        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                          <Briefcase size={24} />
                        </div>
                        <h3 className="font-bold text-lg mb-2">{role.role}</h3>
                        <p className="text-sm text-zinc-500 mb-4 line-clamp-2">{role.overview}</p>
                        <div className="flex items-center text-emerald-600 font-bold text-sm">
                          Start Session <ChevronRight size={16} className="ml-1" />
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center min-h-[70vh]">
                  <div className="text-center mb-12">
                    <Badge variant="warning">Mock Interview Simulator</Badge>
                    <h2 className="text-3xl font-bold text-zinc-900 mt-4">Practice your response aloud</h2>
                    <p className="text-zinc-500 mt-2">Simulating: {selectedRole?.role}</p>
                  </div>

                  <Card className="w-full p-10 bg-white shadow-xl border-zinc-100 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
                    <div className="flex justify-between items-center mb-6">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Interviewer asks:</p>
                      <div className="px-3 py-1 bg-zinc-50 rounded-full text-[10px] font-bold text-zinc-400 uppercase">
                        Question Mode
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-zinc-900 leading-tight mb-10">"{mockQuestion.q}"</h3>
                    
                    <AnimatePresence mode="wait">
                      {showMockAnswer ? (
                        <motion.div 
                          key="answer"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pt-8 border-t border-zinc-100"
                        >
                          <p className="text-[10px] font-bold text-emerald-600 uppercase mb-3">Expert Feedback / Sample Answer</p>
                          <p className="text-sm text-zinc-700 leading-relaxed bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
                            {mockQuestion.a}
                          </p>
                        </motion.div>
                      ) : (
                        <motion.div 
                          key="prompt"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex flex-col items-center py-4"
                        >
                          <p className="text-sm text-zinc-400 mb-6 italic">Take a moment to formulate your answer...</p>
                          <button 
                            onClick={() => setShowMockAnswer(true)}
                            className="px-10 py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200"
                          >
                            Reveal Sample Answer
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>

                  <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full max-w-lg">
                    <button 
                      onClick={() => {
                        setMockQuestion(null);
                        setShowMockAnswer(false);
                      }}
                      className="w-full sm:flex-1 px-8 py-3 rounded-xl border border-zinc-200 font-bold hover:bg-zinc-50 transition-colors"
                    >
                      Change Role
                    </button>
                    <button 
                      onClick={() => selectedRole && startMockInterview(selectedRole)}
                      className="w-full sm:flex-1 px-8 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
                    >
                      Next Question <Play size={16} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {currentView === 'bookmarks' && (
            <motion.div 
              key="bookmarks"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <SectionTitle title="Your Bookmarks" subtitle="Quick access to modules you've saved." />
              {bookmarks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {MODULES.filter(m => bookmarks.includes(m.id)).map((module) => (
                    <Card 
                      key={module.id} 
                      onClick={() => {
                        setSelectedModule(module);
                        setCurrentView('module-detail');
                      }}
                      className="flex gap-6 items-center"
                    >
                      <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shrink-0">
                        <module.icon size={32} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-zinc-900">{module.title}</h4>
                        <p className="text-sm text-zinc-500 line-clamp-1">{module.summary}</p>
                      </div>
                      <ChevronRight className="text-zinc-300" size={20} />
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 bg-zinc-100 text-zinc-300 rounded-full flex items-center justify-center mb-6">
                    <Bookmark size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900">No bookmarks yet</h3>
                  <p className="text-zinc-500 mt-2 max-w-xs">Save modules or interview questions to find them easily later.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
