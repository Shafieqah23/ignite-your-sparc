
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HANDBOOK_DATA } from '../constants';
import {
  ChevronDown,
  ChevronUp,
  Search,
  X,
  PlayCircle,
  CheckCircle2,
  FolderOpen
} from 'lucide-react';

interface SidebarProps {
  currentChapterId: string;
  onSelectChapter: (id: string | null) => void;
  completedChapters: string[];
  currentLevel: number;
  totalXp: number;
  xpProgress: number;
}

const Sidebar: React.FC<SidebarProps> = ({ currentChapterId, onSelectChapter, completedChapters, xpProgress }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState<number[]>([0]);

  const toggleSection = (idx: number) => {
    setExpandedSections(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const filteredData = HANDBOOK_DATA.map(part => ({
    ...part,
    chapters: part.chapters.filter(ch =>
      ch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.focus.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(part => part.chapters.length > 0);

  return (
    <div className="w-[350px] h-full border-r border-[#e2e8f0] bg-white flex flex-col z-20 shadow-sm font-sans text-[#1c1d1f]">
      {/* Course Header */}
      <div className="p-5 border-b border-[#e2e8f0]">
        <div
          className="cursor-pointer mb-6"
          onClick={() => onSelectChapter(null)}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="h-6 w-6 bg-white border border-[#e2e8f0] flex items-center justify-center p-1">
              <img src="/assets/sparc_logo.png" alt="Logo" className="w-full h-full object-contain" />
            </div>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#1c1d1f]">SPARC Academy</h1>
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search lectures..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#f8fafc] border border-[#e2e8f0] py-3 pl-10 pr-10 text-sm focus:outline-none focus:border-[#3b82f6] text-[#1c1d1f] transition-all placeholder:text-[#94a3b8]"
          />
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#1c1d1f]"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Progress Section */}
      <div className="px-5 py-2 mb-4">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[13px] font-bold text-[#1c1d1f]">{Math.round(xpProgress)}% complete</span>
        </div>
        <div className="h-1 w-full bg-[#f1f5f9]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${xpProgress}%` }}
            className="h-full bg-[#3b82f6] transition-all duration-1000"
          />
        </div>
      </div>

      {/* Course List (Accordion) */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {filteredData.map((part, pIdx) => {
          const isExpanded = expandedSections.includes(pIdx);
          const completedCount = part.chapters.filter(c => completedChapters.includes(c.id)).length;

          return (
            <div key={pIdx} className="border-b border-[#e2e8f0]">
              <button
                onClick={() => toggleSection(pIdx)}
                className="w-full flex items-center justify-between p-5 bg-[#f8fafc] hover:bg-[#f1f5f9] transition-colors text-left"
              >
                <div className="pr-4">
                  <h3 className="font-bold text-[15px] leading-tight mb-1 text-[#1c1d1f]">
                    Section {pIdx + 1}: {part.title.replace(/PART \d+: /i, '')}
                  </h3>
                  <p className="text-[13px] text-[#64748b] font-normal">
                    {part.chapters.length} lectures • {completedCount} completed
                  </p>
                </div>
                {isExpanded ? <ChevronUp size={20} className="text-[#3b82f6]" /> : <ChevronDown size={20} className="text-[#94a3b8]" />}
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-white"
                  >
                    {part.chapters.map((ch) => {
                      const isActive = currentChapterId === ch.id;
                      const isCompleted = completedChapters.includes(ch.id);

                      return (
                        <button
                          key={ch.id}
                          onClick={() => onSelectChapter(ch.id)}
                          className={`w-full flex items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-[#f8fafc] border-l-4 ${isActive ? 'border-[#3b82f6] bg-[#f1f5f9]' : 'border-transparent'
                            }`}
                        >
                          <div className="mt-1 shrink-0">
                            {isCompleted ? (
                              <CheckCircle2 size={16} className="text-[#3b82f6] fill-[#3b82f6] text-white" />
                            ) : (
                              <div className="h-4 w-4 border-2 border-[#cbd5e1] rounded-none shrink-0" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className={`text-[14px] leading-snug mb-1 ${isActive ? 'font-bold text-[#1c1d1f]' : 'font-normal text-[#475569]'}`}>
                              {ch.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-[#94a3b8]">
                              <PlayCircle size={12} className={isActive ? 'text-[#3b82f6]' : ''} />
                              <span>{ch.estimatedTime || '10min'}</span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
