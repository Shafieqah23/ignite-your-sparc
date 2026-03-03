
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, HelpCircle, Trophy } from 'lucide-react';
import { QuizQuestion } from '../types';

interface QuizProps {
    questions: QuizQuestion[];
    onComplete: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);

    const currentQuestion = questions[currentStep];

    const handleOptionSelect = (index: number) => {
        if (isAnswered) return;
        setSelectedOption(index);
    };

    const handleSubmit = () => {
        if (selectedOption === null) return;

        const isCorrect = selectedOption === currentQuestion.correctAnswer;
        if (isCorrect) {
            setScore(prev => prev + 1);
        }
        setIsAnswered(true);
    };

    const handleNext = () => {
        if (currentStep < questions.length - 1) {
            setCurrentStep(prev => prev + 1);
            setSelectedOption(null);
            setIsAnswered(false);
        } else {
            setShowResults(true);
        }
    };

    if (showResults) {
        const percentage = (score / questions.length) * 100;
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border-2 border-[#1c1d1f] p-10 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            >
                <Trophy size={64} className="mx-auto text-[#3b82f6] mb-6" />
                <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
                <p className="text-[#64748b] mb-8 text-lg font-medium">You scored {score} out of {questions.length}</p>

                <div className="h-4 w-full bg-[#f1f5f9] mb-10 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        className="h-full bg-[#3b82f6]"
                    />
                </div>

                <button
                    onClick={() => onComplete(score)}
                    className="udemy-button-primary w-full bg-[#1c1d1f] text-white hover:bg-black font-bold py-4 text-lg"
                >
                    Collect XP & Continue <ArrowRight size={20} className="inline ml-2" />
                </button>
            </motion.div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">Question {currentStep + 1} of {questions.length}</span>
                <div className="flex gap-1">
                    {questions.map((_, i) => (
                        <div
                            key={i}
                            className={`h-1.5 w-6 transition-colors ${i < currentStep ? 'bg-[#3b82f6]' : i === currentStep ? 'bg-[#1c1d1f]' : 'bg-[#e2e8f0]'}`}
                        />
                    ))}
                </div>
            </div>

            <h3 className="text-2xl font-bold text-[#1c1d1f] leading-tight mb-8">
                {currentQuestion.question}
            </h3>

            <div className="space-y-4">
                {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedOption === index;
                    const isCorrect = isAnswered && index === currentQuestion.correctAnswer;
                    const isWrong = isAnswered && isSelected && index !== currentQuestion.correctAnswer;

                    return (
                        <button
                            key={index}
                            disabled={isAnswered}
                            onClick={() => handleOptionSelect(index)}
                            className={`w-full text-left p-6 border-2 transition-all flex items-center justify-between group ${isCorrect
                                    ? 'border-[#22c55e] bg-[#f0fdf4] text-[#166534]'
                                    : isWrong
                                        ? 'border-[#ef4444] bg-[#fef2f2] text-[#991b1b]'
                                        : isSelected
                                            ? 'border-[#1c1d1f] bg-[#f8fafc] text-[#1c1d1f]'
                                            : 'border-[#e2e8f0] hover:border-[#1c1d1f] text-[#475569]'
                                }`}
                        >
                            <span className="font-bold text-lg">{option}</span>
                            {isCorrect && <CheckCircle2 className="text-[#22c55e]" />}
                            {isWrong && <XCircle className="text-[#ef4444]" />}
                            {!isAnswered && <div className={`h-5 w-5 rounded-full border-2 transition-all ${isSelected ? 'border-[#1c1d1f] bg-[#1c1d1f]' : 'border-[#cbd5e1] group-hover:border-[#1c1d1f]'}`} />}
                        </button>
                    );
                })}
            </div>

            <AnimatePresence>
                {isAnswered && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-6 border-l-4 ${selectedOption === currentQuestion.correctAnswer ? 'bg-[#f0fdf4] border-[#22c55e]' : 'bg-[#fef2f2] border-[#ef4444]'}`}
                    >
                        <div className="flex items-start gap-4">
                            <HelpCircle className={`shrink-0 mt-0.5 ${selectedOption === currentQuestion.correctAnswer ? 'text-[#22c55e]' : 'text-[#ef4444]'}`} />
                            <div>
                                <h4 className="font-bold mb-1">Explanation</h4>
                                <p className="text-sm leading-relaxed opacity-90">{currentQuestion.explanation}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="pt-6 border-t border-[#e2e8f0]">
                {!isAnswered ? (
                    <button
                        onClick={handleSubmit}
                        disabled={selectedOption === null}
                        className={`w-full py-4 font-bold text-lg transition-all ${selectedOption !== null ? 'bg-[#1c1d1f] text-white hover:bg-black shadow-[4px_4px_0px_0px_rgba(0,0,30,0.2)]' : 'bg-[#e2e8f0] text-[#94a3b8] cursor-not-allowed'}`}
                    >
                        Check Answer
                    </button>
                ) : (
                    <button
                        onClick={handleNext}
                        className="w-full py-4 bg-[#3b82f6] text-white hover:bg-[#2563eb] font-bold text-lg shadow-[4px_4px_0px_0px_rgba(37,99,235,0.2)]"
                    >
                        {currentStep < questions.length - 1 ? 'Next Question' : 'Finish Quiz'} <ArrowRight size={20} className="inline ml-2" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default Quiz;
