
import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, User, ArrowLeft, Star, Award, TrendingUp, CheckCircle2 } from 'lucide-react';

interface Pilot {
    rank: number;
    name: string;
    xp: number;
    status: string;
    achievement: string;
}

const SHADOW_PILOTS: Pilot[] = [
    { rank: 1, name: "Alex Johnson", xp: 125400, status: "Advanced", achievement: "Fastest Completion" },
    { rank: 2, name: "Maria Garcia", xp: 98200, status: "Advanced", achievement: "Top Marks" },
    { rank: 3, name: "Sam Chen", xp: 85000, status: "Intermediate", achievement: "Consistent Learner" },
    { rank: 4, name: "Jordan Smith", xp: 72100, status: "Intermediate", achievement: "Module Master" },
    { rank: 5, name: "Elena Rossi", xp: 68400, status: "Intermediate", achievement: "Assignment Pro" },
    { rank: 6, name: "Taylor Beck", xp: 54000, status: "Beginner", achievement: "Early Adopter" },
    { rank: 7, name: "Chris Wu", xp: 42000, status: "Beginner", achievement: "Skill Builder" },
];

const Leaderboard: React.FC<{ onBack: () => void, currentXp: number }> = ({ onBack, currentXp }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-4xl mx-auto py-12 px-6 font-sans text-[#1c1d1f]"
        >
            <header className="mb-12">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-[#3b82f6] font-bold text-sm mb-8 hover:underline"
                >
                    <ArrowLeft size={16} /> Back to Course
                </button>

                <div className="flex items-center gap-6 mb-8">
                    <div className="h-16 w-16 bg-white border border-[#e2e8f0] flex items-center justify-center p-2 shadow-sm">
                        <img src="/assets/sparc_logo.png" alt="Logo" className="w-full h-full object-contain" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-[#1c1d1f]">Student Leaderboard</h1>
                        <p className="text-[#64748b] font-medium">Top performing students in the SPARC Academy.</p>
                    </div>
                </div>

                <div className="bg-white border border-[#e2e8f0] p-6 flex items-center justify-between shadow-sm">
                    <div>
                        <div className="text-[11px] text-[#64748b] font-bold mb-1 uppercase tracking-wider">Your Total XP</div>
                        <div className="text-3xl font-bold flex items-center gap-2 text-[#1c1d1f]">
                            {currentXp.toLocaleString()} <span className="text-[#64748b] text-sm font-medium">XP</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-[#3b82f6] font-bold text-sm">
                        <TrendingUp size={18} /> Top 15% of students
                    </div>
                </div>
            </header>

            <div className="border border-[#e2e8f0] shadow-sm overflow-hidden bg-white">
                <div className="bg-[#f8fafc] border-b border-[#e2e8f0] py-4 px-8 grid grid-cols-12 gap-4 text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                    <div className="col-span-1">Rank</div>
                    <div className="col-span-5">Student</div>
                    <div className="col-span-3">Status</div>
                    <div className="col-span-3 text-right">Points</div>
                </div>

                <div className="divide-y divide-[#e2e8f0]">
                    {SHADOW_PILOTS.map((pilot, i) => (
                        <div
                            key={pilot.name}
                            className="p-6 grid grid-cols-12 gap-4 items-center bg-white hover:bg-[#f8fafc] transition-colors"
                        >
                            <div className={`col-span-1 font-bold text-lg ${i < 3 ? 'text-[#ef4444]' : 'text-[#94a3b8]'}`}>
                                {i + 1}
                            </div>

                            <div className="col-span-5 flex items-center gap-4">
                                <div className="h-10 w-10 bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-center text-[#94a3b8]">
                                    <User size={20} />
                                </div>
                                <div className="min-w-0">
                                    <div className="font-bold truncate text-[#1c1d1f]">{pilot.name}</div>
                                    <div className="text-[11px] text-[#64748b] font-medium truncate flex items-center gap-1">
                                        <Award size={10} className="text-[#3b82f6]" /> {pilot.achievement}
                                    </div>
                                </div>
                            </div>

                            <div className="col-span-3">
                                <span className={`text-xs font-bold px-2.5 py-1 rounded-none border ${pilot.status === 'Advanced' ? 'bg-[#ef4444]/5 text-[#ef4444] border-[#ef4444]/20' :
                                    pilot.status === 'Intermediate' ? 'bg-[#3b82f6]/5 text-[#3b82f6] border-[#3b82f6]/20' :
                                        'bg-[#f1f5f9] text-[#64748b] border-[#e2e8f0]'
                                    }`}>
                                    {pilot.status}
                                </span>
                            </div>

                            <div className="col-span-3 text-right font-bold text-lg text-[#1c1d1f]">
                                {pilot.xp.toLocaleString()}
                            </div>
                        </div>
                    ))}

                    <div className="p-8 bg-[#f8fafc] border-t-2 border-[#3b82f6] grid grid-cols-12 gap-4 items-center">
                        <div className="col-span-1 font-bold text-lg text-[#3b82f6]">
                            --
                        </div>
                        <div className="col-span-5 flex items-center gap-4">
                            <div className="h-12 w-12 bg-[#3b82f6] text-white flex items-center justify-center">
                                <Star size={24} />
                            </div>
                            <div>
                                <div className="font-bold text-lg italic text-[#1c1d1f]">You</div>
                                <div className="text-[11px] text-[#3b82f6] font-bold uppercase tracking-widest">Architect Candidate</div>
                            </div>
                        </div>
                        <div className="col-span-3" />
                        <div className="col-span-3 text-right font-bold text-2xl text-[#3b82f6]">
                            {currentXp.toLocaleString()}
                        </div>
                    </div>
                </div>
            </div>

            <footer className="mt-16 text-center border-t border-[#e2e8f0] pt-8">
                <p className="text-[11px] text-[#64748b] font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                    <CheckCircle2 size={12} className="text-[#3b82f6]" /> Rankings verified on {new Date().toLocaleDateString()}
                </p>
            </footer>
        </motion.div>
    );
};

export default Leaderboard;
