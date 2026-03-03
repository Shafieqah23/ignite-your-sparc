
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import { LabRunner } from './components/Labs';
import Leaderboard from './components/Leaderboard';
import Quiz from './components/Quiz';
import { HANDBOOK_DATA } from './constants';
import { Chapter } from './types';
import {
  BookOpen,
  Zap,
  LayoutDashboard,
  Trophy,
  Play,
  CheckCircle2,
  Clock,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  Star,
  Award,
  ChevronRight,
  Menu,
  Info,
  ExternalLink,
  Presentation,
  FileText
} from 'lucide-react';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [currentChapterId, setCurrentChapterId] = useState<string | null>(null);
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);
  const [totalXp, setTotalXp] = useState(() => {
    const saved = localStorage.getItem('sparc_total_xp');
    return saved ? parseInt(saved) : 0;
  });
  const [viewMode, setViewMode] = useState<'reading' | 'lab' | 'leaderboard' | 'quiz'>('reading');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    localStorage.setItem('sparc_total_xp', totalXp.toString());
  }, [totalXp]);

  useEffect(() => {
    const savedCompleted = localStorage.getItem('sparc_completed_chapters');
    if (savedCompleted) {
      setCompletedChapters(JSON.parse(savedCompleted));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('sparc_completed_chapters', JSON.stringify(completedChapters));
  }, [completedChapters]);

  const flatChapters = HANDBOOK_DATA.flatMap(p => p.chapters);
  const currentChapter = flatChapters.find(c => c.id === currentChapterId);
  const currentIndex = flatChapters.findIndex(c => c.id === currentChapterId);

  const prevChapter = currentIndex > 0 ? flatChapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < flatChapters.length - 1 ? flatChapters[currentIndex + 1] : null;

  const calculateChapterXp = (chapter: Chapter) => {
    const base = 500;
    const difficultyBonus =
      chapter.difficulty === 'Advanced' ? 1000 :
        chapter.difficulty === 'Intermediate' ? 500 : 0;
    const timeInMins = parseInt(chapter.estimatedTime?.split(' ')[0] || '10');
    return base + difficultyBonus + (timeInMins * 20);
  };

  const handleCompleteChapter = (id: string) => {
    if (!completedChapters.includes(id)) {
      const chapter = flatChapters.find(c => c.id === id);
      if (!chapter) return;
      setCompletedChapters([...completedChapters, id]);
      setTotalXp(prev => prev + calculateChapterXp(chapter));
    }
  };

  const navigateToChapter = (id: string | null) => {
    setCurrentChapterId(id);
    setViewMode('reading');
    const mainContent = document.querySelector('main');
    if (mainContent) mainContent.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const xpProgress = (completedChapters.length / flatChapters.length) * 100;
  const currentLevel = Math.floor(totalXp / 3000) + 1;

  if (showSplash) {
    return (
      <div className="h-screen w-screen bg-[#f8fafc] flex items-center justify-center text-[#1c1d1f] overflow-hidden font-sans">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl text-center px-10"
        >
          <div className="mb-10 flex justify-center">
            <div className="h-32 w-32 bg-white border border-[#e2e8f0] flex items-center justify-center p-6 shadow-xl">
              <img src="/assets/sparc_logo.png" alt="SPARC Academy Logo" className="w-full h-full object-contain" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6 tracking-tight text-[#1c1d1f]">The AI Associate Handbook</h1>
          <p className="text-xl text-[#64748b] mb-10 leading-relaxed font-normal">
            Master the Google AI ecosystem through practical, hands-on modules.
            Build production-grade agents and business solutions.
          </p>
          <button
            onClick={() => setShowSplash(false)}
            className="udemy-button-primary text-xl px-12 py-5 bg-[#1c1d1f] text-white hover:bg-black transition-all"
          >
            Start Learning
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex bg-[#f8fafc] text-[#1c1d1f] overflow-hidden font-sans">
      {isSidebarOpen && (
        <Sidebar
          currentChapterId={currentChapterId || ''}
          onSelectChapter={navigateToChapter}
          completedChapters={completedChapters}
          currentLevel={currentLevel}
          totalXp={totalXp}
          xpProgress={xpProgress}
        />
      )}

      <main className="flex-1 overflow-y-auto relative scroll-smooth bg-[#f8fafc] custom-scrollbar flex flex-col">
        {/* Navigation Header */}
        <header className="sticky top-0 z-30 bg-white text-[#1c1d1f] px-6 py-4 flex items-center justify-between border-b border-[#e2e8f0] shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 transition-colors text-[#3b82f6]"
              title={isSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
            >
              <Menu size={20} />
            </button>
            <div className="h-px w-6 bg-[#e2e8f0]" />
            <h2 className="text-sm font-bold truncate max-w-[200px] md:max-w-md text-[#1c1d1f]">
              {currentChapter ? currentChapter.title : 'Course Overview'}
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-[#64748b]">
              <Star size={16} className="text-[#3b82f6] fill-[#3b82f6]" />
              <span className="text-xs font-bold">SPARC Certified</span>
            </div>
            <div className="h-px w-6 bg-[#e2e8f0] hidden md:block" />
            <div className="flex items-center gap-2">
              <Trophy size={18} className="text-[#3b82f6]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#1c1d1f]">{totalXp.toLocaleString()} XP</span>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {!currentChapterId ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-5xl mx-auto w-full px-8 py-12 md:py-16"
            >
              <div className="mb-12">
                <h1 className="text-3xl font-bold mb-4 text-[#1c1d1f]">Course Progress</h1>
                <div className="flex items-center gap-4 text-[#64748b] mb-6">
                  <div className="flex items-center gap-1.5 font-bold"><Award size={18} className="text-[#3b82f6]" /> {completedChapters.length} of {flatChapters.length} complete</div>
                  <div className="h-1 w-1 rounded-full bg-[#cbd5e1]" />
                  <div className="font-medium text-sm">Target: Professional Architect Certification</div>
                </div>
                <div className="h-2 w-full bg-[#e2e8f0] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${xpProgress}%` }}
                    className="h-full bg-[#3b82f6]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                {HANDBOOK_DATA.map((part, i) => (
                  <button
                    key={i}
                    onClick={() => navigateToChapter(part.chapters[0].id)}
                    className="flex text-left border border-[#e2e8f0] hover:border-[#3b82f6] bg-white p-6 transition-all group hover:shadow-md"
                  >
                    <div className="mr-6">
                      <div className="h-12 w-12 bg-[#f8fafc] flex items-center justify-center group-hover:bg-[#1c1d1f] group-hover:text-white transition-colors capitalize text-xs font-bold text-[#1c1d1f]">
                        {i + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-2 text-[#1c1d1f]">{part.title.replace(/PART \d+: /i, '')}</h3>
                      <p className="text-sm text-[#64748b] mb-4 line-clamp-2">{part.description}</p>
                      <div className="flex items-center gap-1.5 text-[#3b82f6] font-bold text-sm">
                        Start Section <ChevronRight size={16} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={currentChapterId}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col"
            >
              {/* Controls Header */}
              <div className="bg-white border-b border-[#e2e8f0] px-8 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {currentChapter.id !== 'intro' && (
                    <button
                      onClick={() => setViewMode('reading')}
                      className={`px-4 py-2 text-sm font-bold border-b-2 transition-all ${viewMode === 'reading' ? 'border-[#1c1d1f] text-[#1c1d1f]' : 'border-transparent text-[#64748b] hover:text-[#1c1d1f]'}`}
                    >
                      Lecture
                    </button>
                  )}
                  {currentChapter.id !== 'intro' && (
                    <button
                      onClick={() => setViewMode('lab')}
                      className={`px-4 py-2 text-sm font-bold border-b-2 transition-all ${viewMode === 'lab' ? 'border-[#1c1d1f] text-[#1c1d1f]' : 'border-transparent text-[#64748b] hover:text-[#1c1d1f]'}`}
                    >
                      Assignment
                    </button>
                  )}
                  {currentChapter.quizzes && currentChapter.quizzes.length > 0 && currentChapter.id !== 'intro' && (
                    <button
                      onClick={() => setViewMode('quiz')}
                      className={`px-4 py-2 text-sm font-bold border-b-2 transition-all ${viewMode === 'quiz' ? 'border-[#1c1d1f] text-[#1c1d1f]' : 'border-transparent text-[#64748b] hover:text-[#1c1d1f]'}`}
                    >
                      Knowledge Quiz
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-xs font-bold text-[#64748b] flex items-center gap-1.5 bg-[#f8fafc] px-3 py-1.5 border border-[#e2e8f0]">
                    <Clock size={14} className="text-[#3b82f6]" /> {currentChapter.estimatedTime || '10m'}
                  </div>
                </div>
              </div>

              <div className="flex-1 max-w-4xl mx-auto w-full p-8 md:p-12 pb-32">
                {viewMode === 'reading' ? (
                  <div className="space-y-10">
                    <section>
                      <h1 className="text-3xl font-bold mb-6 tracking-tight text-[#1c1d1f]">{currentChapter.title}</h1>
                      <div className="bg-[#f8fafc] p-6 border-l-4 border-[#3b82f6] mb-10 italic text-[#475569] leading-relaxed font-medium">
                        "{currentChapter.lore}"
                      </div>

                      <div className="prose prose-slate prose-lg max-w-none">
                        {/* Video Overview Section */}
                        {currentChapter.videoUrl && (() => {
                          const urls = Array.isArray(currentChapter.videoUrl)
                            ? currentChapter.videoUrl
                            : [currentChapter.videoUrl];
                          return (
                            <div className="mb-12 space-y-6">
                              <h4 className="text-[11px] font-bold text-[#3b82f6] uppercase tracking-widest mb-4">Module Overview</h4>
                              {urls.map((url, idx) => (
                                <div key={idx} className="aspect-video w-full bg-[#1c1d1f] rounded-none overflow-hidden shadow-lg border border-gray-200 group relative">
                                  {url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com') ? (
                                    <iframe
                                      width="100%"
                                      height="100%"
                                      src={url}
                                      title={`Module Overview Video ${idx + 1}`}
                                      frameBorder="0"
                                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                      allowFullScreen
                                      className="opacity-90 hover:opacity-100 transition-opacity duration-500"
                                    />
                                  ) : (
                                    <video
                                      controls
                                      className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                                      src={url}
                                    >
                                      Your browser does not support the video tag.
                                    </video>
                                  )}
                                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-[#ef4444] rounded-none text-[8px] font-bold text-white uppercase tracking-widest pointer-events-none z-10">
                                    <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                                    {urls.length > 1 ? `Briefing ${idx + 1} of ${urls.length}` : 'Interactive Briefing'}
                                  </div>
                                </div>
                              ))}
                              <hr className="mt-6 border-[#e2e8f0]" />
                            </div>
                          );
                        })()}

                        {currentChapter.readingContent.split('\n').map((line, i) => {
                          if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold mt-12 mb-6 text-[#1c1d1f]">{line.replace('## ', '')}</h2>;
                          if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold mt-8 mb-4 text-[#1c1d1f]">{line.replace('### ', '')}</h3>;
                          if (line.startsWith('![') && line.includes('](')) {
                            const altMatch = line.match(/!\[(.*?)\]/);
                            const pathMatch = line.match(/\((.*?)\)/);
                            const alt = altMatch ? altMatch[1] : '';
                            const path = pathMatch ? pathMatch[1] : '';
                            return (
                              <div key={i} className="my-10">
                                <img src={path.replace('file://', '')} alt={alt} className="w-full border border-[#e2e8f0] shadow-sm" />
                                {alt && <p className="text-center text-xs text-[#64748b] mt-3 italic">{alt}</p>}
                              </div>
                            );
                          }
                          if (line.startsWith('- ')) return (
                            <div key={i} className="flex items-start gap-3 mb-4 text-[#334155] font-normal">
                              <div className="h-1.5 w-1.5 rounded-full bg-[#3b82f6] mt-2.5 shrink-0" />
                              <span>{line.replace('- ', '')}</span>
                            </div>
                          );
                          if (line.startsWith('*')) return <div key={i} className="my-8 p-6 bg-[#3b82f6]/5 border border-[#3b82f6]/10 text-[#1e40af] border-l-4 border-l-[#3b82f6] font-medium"><strong>Instructor Note:</strong> {line.replace(/\*/g, '')}</div>;
                          if (line.trim() === '---') return <hr key={i} className="my-10 border-[#e2e8f0]" />;
                          if (line.trim() === '') return <div key={i} className="h-2" />;

                          // Handle bold text and links in paragraphs
                          return (
                            <p key={i} className="text-[17px] text-[#334155] leading-[1.7] mb-6 font-normal">
                              {line.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g).map((part, pi) => {
                                if (part.startsWith('**') && part.endsWith('**')) {
                                  return <strong key={pi} className="text-[#1c1d1f]">{part.replace(/\*\*/g, '')}</strong>;
                                }
                                if (part.startsWith('[') && part.includes('](')) {
                                  const text = part.match(/\[(.*?)\]/)?.[1];
                                  const url = part.match(/\((.*?)\)/)?.[1];
                                  return (
                                    <a
                                      key={pi}
                                      href={url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[#3b82f6] hover:text-[#2563eb] font-bold border-b-2 border-transparent hover:border-[#3b82f6] transition-all inline-flex items-center gap-1"
                                    >
                                      {text}
                                    </a>
                                  );
                                }
                                return part;
                              })}
                            </p>
                          );
                        })}
                      </div>
                    </section>

                    {currentChapter.id !== 'intro' && (
                      <div className="pt-12 border-t border-[#e2e8f0] flex flex-col md:flex-row items-center justify-center gap-6">
                        <button
                          onClick={() => setViewMode('lab')}
                          className="udemy-button-primary flex items-center gap-3 bg-[#1c1d1f] text-white hover:bg-black w-full md:w-auto justify-center"
                        >
                          Continue to Assignment <ArrowRight size={20} />
                        </button>
                        {currentChapter.quizzes && currentChapter.quizzes.length > 0 && (
                          <button
                            onClick={() => setViewMode('quiz')}
                            className="flex items-center gap-3 px-8 py-4 border-2 border-[#1c1d1f] font-bold text-[#1c1d1f] hover:bg-[#1c1d1f] hover:text-white transition-all w-full md:w-auto justify-center"
                          >
                            Knowledge Check <Zap size={20} />
                          </button>
                        )}
                      </div>
                    )}

                    {/* Resources Section */}
                    {currentChapter.resources && currentChapter.resources.length > 0 && (
                      <div className="mt-16 pt-12 border-t border-[#e2e8f0]">
                        <h4 className="text-sm font-bold text-[#1c1d1f] uppercase tracking-widest mb-8 flex items-center gap-2">
                          <BookOpen size={18} className="text-[#3b82f6]" /> Curated Learning Resources
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {currentChapter.resources.map((resource, idx) => (
                            <a
                              key={idx}
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group block p-5 border border-[#e2e8f0] bg-white hover:border-[#3b82f6] transition-all hover:shadow-md"
                            >
                              <div className="flex items-start gap-4">
                                <div className="h-10 w-10 bg-[#f8fafc] flex items-center justify-center border border-[#e2e8f0] group-hover:bg-[#3b82f6] group-hover:text-white transition-colors">
                                  {resource.type === 'paper' && <FileText size={20} />}
                                  {resource.type === 'slide' && <Presentation size={20} />}
                                  {resource.type === 'video' && <Play size={20} />}
                                  {resource.type === 'doc' && <ExternalLink size={20} />}
                                </div>
                                <div className="flex-1">
                                  <h5 className="font-bold text-sm text-[#1c1d1f] group-hover:text-[#3b82f6] transition-colors mb-1 line-clamp-1">{resource.title}</h5>
                                  <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-widest">{resource.type}</span>
                                </div>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : viewMode === 'quiz' ? (
                  <div className="max-w-2xl mx-auto py-10">
                    <Quiz
                      questions={currentChapter.quizzes || []}
                      onComplete={(score) => {
                        const baseXP = score * 200;
                        setTotalXp(prev => prev + baseXP);
                        setViewMode('reading');
                        // Proactively scroll to top
                        const mainContent = document.querySelector('main');
                        if (mainContent) mainContent.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  </div>
                ) : (
                  <div className="space-y-12">
                    <header className="mb-10">
                      <div className="flex items-center gap-3 text-[#3b82f6] font-bold text-xs uppercase tracking-widest mb-4">
                        <Zap size={16} /> Practical Assignment
                      </div>
                      <h1 className="text-3xl font-bold mb-6 tracking-tight text-[#1c1d1f]">Objective: {currentChapter.title}</h1>
                      <div className="p-8 bg-white border border-[#e2e8f0] text-[#1c1d1f] shadow-sm">
                        <p className="text-xl leading-relaxed font-medium italic">
                          "{currentChapter.objective}"
                        </p>
                      </div>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                      {currentChapter.deliverables.map((d, i) => (
                        <div key={i} className="border border-[#e2e8f0] bg-white p-6 flex items-start gap-4 hover:border-[#3b82f6] transition-all hover:shadow-sm">
                          <div className="h-10 w-10 bg-[#f8fafc] flex items-center justify-center shrink-0 border border-[#e2e8f0]">
                            <BookOpen size={20} className="text-[#3b82f6]" />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm mb-1 text-[#1c1d1f]">{d.title}</h4>
                            <p className="text-xs text-[#64748b] leading-relaxed font-medium">{d.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border border-[#e2e8f0] bg-[#f8fafc] card-shadow">
                      <div className="p-4 bg-white border-b border-[#e2e8f0] flex items-center gap-2 text-xs font-bold text-[#64748b]">
                        <Menu size={14} className="text-[#3b82f6]" /> CLOUD_LAB_ENVIRONMENT_01
                      </div>
                      <div className="p-2">
                        <LabRunner chapter={currentChapter} onComplete={handleCompleteChapter} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Navigation */}
              <div className="sticky bottom-0 w-full bg-white border-t border-[#e2e8f0] px-8 py-5 flex items-center justify-between shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
                <div className="flex-1">
                  {prevChapter && (
                    <button
                      onClick={() => navigateToChapter(prevChapter.id)}
                      className="flex items-center gap-3 group text-left"
                    >
                      <div className="h-10 w-10 border border-[#e2e8f0] flex items-center justify-center group-hover:bg-[#f8fafc] transition-all">
                        <ArrowLeft size={20} className="text-[#3b82f6]" />
                      </div>
                      <div className="hidden sm:block">
                        <div className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-widest">Previous Lecture</div>
                        <div className="text-sm font-bold max-w-[150px] truncate text-[#1c1d1f]">{prevChapter.title}</div>
                      </div>
                    </button>
                  )}
                </div>
                <div className="flex-1 text-right flex justify-end">
                  {nextChapter ? (
                    <button
                      onClick={() => navigateToChapter(nextChapter.id)}
                      className="udemy-button-primary flex items-center gap-3 bg-[#1c1d1f] text-white hover:bg-black transition-all"
                    >
                      {currentChapter.id === 'intro' ? 'Ignite your Sparc' : 'Next Lecture'} <ArrowRight size={20} />
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 text-[#94a3b8] font-bold italic text-sm">
                      Course End <CheckCircle2 size={18} className="text-[#3b82f6]" />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;

export const SparcLogo: React.FC<{ size?: number, cinematic?: boolean }> = ({ size = 24 }) => (
  <div
    className="flex items-center justify-center pointer-events-none"
    style={{ width: `${size}px`, height: `${size}px` }}
  >
    <img
      src="/assets/sparc_logo.png"
      alt="SPARC Logo"
      className="w-full h-full object-contain"
    />
  </div>
);
