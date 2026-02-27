
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Chapter } from '../types';
import { analyzeProposal, solveParadox, generateLabImage, summarizeWorkspaceContent, generateAuditVideo } from '../services/geminiService';
import { GeminiLiveManager } from '../services/liveService';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MOCK_CHART_DATA } from '../constants';
import {
  Send,
  Loader2,
  CheckCircle2,
  FlaskConical,
  AlertTriangle,
  Wand2,
  Terminal,
  BarChart3,
  Settings2,
  Code2,
  Zap,
  Cpu,
  Brain,
  Palette,
  Eye,
  Microscope,
  Gamepad2,
  Mail,
  FileText,
  Save,
  Search,
  Check,
  Power,
  RefreshCcw,
  BellRing,
  Activity,
  Trophy,
  Info,
  ChevronRight,
  Video,
  Mic,
  Shield,
  Sparkles,
  Menu,
  ArrowRight
} from 'lucide-react';

interface LabProps {
  chapter: Chapter;
  onComplete: (id: string) => void;
}

const LabCard: React.FC<{ children: React.ReactNode, title: string, icon: React.ReactNode }> = ({ children, title, icon }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="bg-white border border-[#e2e8f0] p-8 md:p-12 shadow-sm"
  >
    <div className="flex items-center gap-4 mb-8">
      <div className="h-14 w-14 bg-[#1c1d1f] flex items-center justify-center text-white shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="text-[11px] font-bold text-[#3b82f6] uppercase tracking-widest mb-1">Laboratory Assignment</h4>
        <h3 className="text-2xl font-bold text-[#1c1d1f] tracking-tight">{title}</h3>
      </div>
    </div>
    <div className="text-[#1c1d1f]">
      {children}
    </div>
  </motion.div>
);

const WorkspaceStudioLab: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState<'setup' | 'monitoring' | 'scanning' | 'found' | 'summarizing' | 'review' | 'syncing' | 'complete'>('setup');
  const [selectedLabel, setSelectedLabel] = useState('Important');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  const mockEmails = [
    { id: 1, subject: "Project SPARC Budget Q4.pdf", from: "finance@sparc.io" },
    { id: 2, subject: "Infrastructure Strategy v2.docx", from: "cto@sparc.io" },
    { id: 3, subject: "Vendor Agreements 2025.pdf", from: "legal@sparc.io" }
  ];

  const activateAgent = () => {
    setStep('monitoring');
  };

  const manualTrigger = () => {
    setStep('scanning');
    setTimeout(() => setStep('found'), 1500);
  };

  const handleSummarize = async () => {
    setStep('summarizing');
    const threadData = mockEmails.map(e => `From: ${e.from}, Attachment: ${e.subject}`).join('\n');
    const res = await summarizeWorkspaceContent(threadData);
    setSummary(res || "Summary generation failed.");
    setStep('review');
  };

  const handleSync = () => {
    setStep('syncing');
    setTimeout(() => {
      setStep('complete');
    }, 2500);
  };

  const workflowSteps = [
    { id: 'setup', label: 'SETUP', icon: <Settings2 size={14} /> },
    { id: 'monitoring', label: 'MONITOR', icon: <Activity size={14} /> },
    { id: 'processing', label: 'PROCESS', icon: <Brain size={14} /> },
    { id: 'review', label: 'REVIEW', icon: <Eye size={14} /> },
    { id: 'syncing', label: 'SYNC', icon: <RefreshCcw size={14} /> },
  ];

  const getActiveCategory = (currentStep: string) => {
    if (currentStep === 'setup') return 'setup';
    if (currentStep === 'monitoring') return 'monitoring';
    if (['scanning', 'found', 'summarizing'].includes(currentStep)) return 'processing';
    if (currentStep === 'review') return 'review';
    if (['syncing', 'complete'].includes(currentStep)) return 'syncing';
    return 'setup';
  };

  const activeCategory = getActiveCategory(step);

  return (
    <LabCard title="Workspace Integration" icon={<Settings2 size={28} />}>
      <div className="space-y-8 min-h-[450px] flex flex-col">
        {/* Workflow Diagram */}
        <div className="relative flex justify-between items-center px-4 mb-4">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#e2e8f0] -translate-y-1/2 z-0" />
          {workflowSteps.map((s, i) => {
            const isActive = activeCategory === s.id;
            const isPast = workflowSteps.findIndex(ws => ws.id === activeCategory) > i;

            return (
              <div key={s.id} className="relative z-10 flex flex-col items-center gap-2">
                <motion.div
                  animate={{
                    scale: isActive ? 1.2 : 1,
                    backgroundColor: isActive ? '#3b82f6' : isPast ? '#1c1d1f' : '#f8fafc',
                    borderColor: isActive ? '#3b82f6' : isPast ? '#1c1d1f' : '#e2e8f0'
                  }}
                  className={`h-8 w-8 rounded-full border-2 flex items-center justify-center transition-colors duration-500 ${isActive ? 'shadow-md' : ''}`}
                >
                  {isPast ? <Check size={14} className="text-white" /> : React.cloneElement(s.icon as React.ReactElement, { className: isActive ? 'text-white' : 'text-[#94a3b8]' })}
                </motion.div>
                <span className={`text-[8px] font-bold tracking-widest ${isActive ? 'text-[#3b82f6]' : isPast ? 'text-[#1c1d1f]' : 'text-[#94a3b8]'}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {step === 'setup' && (
            <motion.div
              key="setup"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8 flex-1"
            >
              <div className="p-8 bg-gray-50 border border-gray-200">
                <label className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4 block">1. Define Automation Target</label>
                <div className="grid grid-cols-2 gap-4">
                  {['Important', 'Project-Sparc', 'Action-Required', 'External'].map((l, i) => (
                    <motion.button
                      key={l}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedLabel(l)}
                      className={`px-6 py-4 rounded-none font-bold transition-all border ${selectedLabel === l ? 'bg-[#1c1d1f] text-white border-black shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}
                    >
                      {l}
                    </motion.button>
                  ))}
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={activateAgent}
                className="w-full py-6 bg-[#1c1d1f] text-white rounded-none font-bold text-lg flex items-center justify-center gap-4 hover:bg-black transition-all shadow-md"
              >
                <Power size={24} /> Initialize Automation
              </motion.button>
            </motion.div>
          )}

          {step === 'monitoring' && (
            <motion.div
              key="monitoring"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex flex-col justify-center space-y-10"
            >
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  <Activity size={12} className="animate-pulse" /> Status: Active
                </div>
                <h3 className="text-2xl font-bold text-[#1c1d1f] tracking-tight">Waiting for incoming data...</h3>
                <p className="text-[#64748b] font-medium">Monitoring label <span className="text-[#3b82f6]">"{selectedLabel}"</span> in real-time.</p>
              </div>

              <div className="p-10 border-2 border-dashed border-[#e2e8f0] bg-[#f8fafc] flex flex-col items-center gap-6">
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="h-20 w-20 rounded-full bg-white flex items-center justify-center text-[#94a3b8] border border-[#e2e8f0]"
                >
                  <BellRing size={40} />
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={manualTrigger}
                  className="px-10 py-5 bg-[#3b82f6] text-white rounded-none font-bold text-lg flex items-center gap-4 hover:bg-[#2563eb] transition-all shadow-md"
                >
                  <RefreshCcw size={20} /> Simulate Incoming Email
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 'scanning' && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center space-y-6"
            >
              <div className="relative">
                <div className="h-24 w-24 rounded-full border-4 border-gray-100 border-t-[#5624d0] animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Search size={32} className="text-[#5624d0] animate-pulse" />
                </div>
              </div>
              <p className="text-xl font-bold text-[#1c1d1f] tracking-tight">Processing Content...</p>
            </motion.div>
          )}

          {step === 'found' && (
            <motion.div
              key="found"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6 flex-1"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center mb-4">
                  <p className="text-sm font-bold text-[#5624d0] uppercase tracking-widest">3 Items Identified</p>
                  <div className="text-[10px] font-bold text-gray-400 uppercase">Tag: {selectedLabel}</div>
                </div>
                {mockEmails.map((email, i) => (
                  <motion.div
                    key={email.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-5 bg-white border border-gray-200 flex items-center justify-between group hover:border-[#1c1d1f] transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400">
                        <FileText size={18} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#1c1d1f]">{email.subject}</div>
                        <div className="text-[10px] text-gray-500 font-bold uppercase">{email.from}</div>
                      </div>
                    </div>
                    <CheckCircle2 size={18} className="text-[#1c1d1f] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSummarize}
                className="w-full py-6 bg-[#1c1d1f] text-white rounded-none font-bold text-xl flex items-center justify-center gap-4 hover:bg-black transition-all shadow-md mt-4"
              >
                <Brain size={24} /> Reason & Summarize
              </motion.button>
            </motion.div>
          )}

          {step === 'summarizing' && (
            <motion.div
              key="summarizing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center space-y-6"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="h-24 w-24 bg-gray-50 flex items-center justify-center text-[#5624d0] border border-gray-100"
              >
                <Brain size={48} />
              </motion.div>
              <div className="text-center">
                <p className="text-xl font-bold text-[#1c1d1f] tracking-tight">AI Analysis in Progress</p>
                <p className="text-gray-500 text-sm font-medium mt-2">Distilling technical details into a summary...</p>
              </div>
            </motion.div>
          )}

          {step === 'review' && (
            <motion.div
              key="review"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6 flex-1"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-[10px] font-bold text-[#5624d0] uppercase tracking-widest mb-1">Human-in-the-Loop Review</h4>
                  <label className="text-xl font-bold text-[#1c1d1f] tracking-tight">Draft Authorization</label>
                </div>
                <div className="px-3 py-1 bg-green-50 text-green-700 border border-green-100 rounded-full text-[10px] font-bold">READY FOR REVIEW</div>
              </div>
              <div className="relative group">
                <textarea
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full h-64 bg-white border border-gray-200 p-8 text-gray-800 font-medium leading-relaxed focus:border-black outline-none transition-all resize-none"
                />
              </div>
              <div className="flex gap-4">
                <button onClick={() => setStep('found')} className="px-8 py-5 bg-white border border-gray-200 text-gray-600 font-bold uppercase text-xs hover:bg-gray-50 transition-all">Re-Scan</button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSync}
                  className="flex-1 py-5 bg-[#5624d0] text-white rounded-none font-bold text-lg flex items-center justify-center gap-4 hover:bg-[#401b9c] transition-all shadow-md"
                >
                  <CheckCircle2 size={20} /> Authorize & Sync
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 'syncing' && (
            <motion.div
              key="syncing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex flex-col items-center justify-center space-y-8"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="h-24 w-24 bg-[#1c1d1f] flex items-center justify-center shadow-lg"
                >
                  <FileText size={48} className="text-white" />
                </motion.div>
                <div className="absolute -top-2 -right-2 h-10 w-10 bg-white border border-gray-200 rounded-none flex items-center justify-center">
                  <Loader2 size={20} className="animate-spin text-[#5624d0]" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-[#1c1d1f] tracking-tight">Projecting to Workspace</p>
                <p className="text-gray-500 text-sm font-medium mt-2">Synchronizing files to host system...</p>
              </div>
            </motion.div>
          )}

          {step === 'complete' && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center space-y-10"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="h-32 w-32 rounded-full bg-green-50 flex items-center justify-center text-green-600 border border-green-100 shadow-sm"
              >
                <Trophy size={64} />
              </motion.div>
              <div className="text-center space-y-2">
                <h2 className="text-4xl font-bold text-[#1c1d1f] tracking-tight">Assignment Verified</h2>
                <p className="text-gray-600 text-lg">You have successfully mastered this integration module.</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onComplete}
                className="w-full max-w-sm py-6 bg-[#1c1d1f] text-white rounded-none font-bold text-xl hover:bg-black transition-all shadow-md uppercase tracking-tight"
              >
                Collect XP (+1200 XP)
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LabCard>
  );
};

const ImageGenLab: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [prompt, setPrompt] = useState('');
  const [imgUrl, setImgUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGen = async () => {
    setLoading(true);
    const url = await generateLabImage(prompt);
    if (url) setImgUrl(url);
    setLoading(false);
  };

  return (
    <LabCard title="Visual Lab" icon={<Palette size={28} />}>
      <div className="space-y-8">
        <div className="space-y-4">
          <label className="text-sm font-bold text-gray-500 uppercase tracking-widest">Describe your vision</label>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              className="flex-1 bg-gray-50 border border-gray-200 rounded-none px-6 py-4 text-[#1c1d1f] focus:border-black outline-none transition-all placeholder:text-gray-400"
              placeholder="e.g. A professional architectural render of a sustainable office..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button
              onClick={handleGen}
              disabled={loading || !prompt}
              className="px-8 py-4 bg-[#1c1d1f] text-white rounded-none font-bold flex items-center justify-center gap-3 transition-all hover:bg-black disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Zap size={20} />}
              Generate
            </button>
          </div>
        </div>
        {imgUrl && (
          <div className="animate-in fade-in duration-500 space-y-8 text-center">
            <div className="p-1 bg-gray-200 rounded-none shadow-md">
              <img src={imgUrl} className="w-full h-auto rounded-none" alt="Generated Asset" />
            </div>
            <button onClick={onComplete} className="w-full py-5 bg-[#5624d0] text-white rounded-none font-bold text-lg shadow-md hover:bg-[#401b9c] transition-all">
              Complete Assignment
            </button>
          </div>
        )}
      </div>
    </LabCard>
  );
};

const AuditVideoPlayer: React.FC<{ url: string }> = ({ url }) => {
  return (
    <div className="relative border border-gray-200 bg-black shadow-lg aspect-video">
      <video
        src={url}
        controls
        autoPlay
        className="w-full h-full object-cover"
      />
      <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1 bg-red-600 rounded-none text-[8px] font-bold text-white uppercase tracking-widest pointer-events-none">
        <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
        Live Feed
      </div>
    </div>
  );
};

const GeminiLiveLab: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'simulation' | 'live'>('simulation');
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [liveStatus, setLiveStatus] = useState<'disconnected' | 'connecting' | 'connected' | 'error'>('disconnected');
  const [latency, setLatency] = useState<number>(0);
  const [transcription, setTranscription] = useState<string[]>([]);
  const [liveManager, setLiveManager] = useState<GeminiLiveManager | null>(null);
  const [prompt, setPrompt] = useState('A technical associate walking through a data center, pointing at a server rack and asking: "Gemini, evaluate the cable management and cooling clearance in this rack."');

  React.useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      } else {
        setHasKey(true);
      }
    };
    checkKey();

    return () => {
      if (liveManager) {
        liveManager.disconnect();
      }
    };
  }, [liveManager]);

  const handleSelectKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  const startLiveSession = async () => {
    setLiveStatus('connecting');
    setError(null);

    const manager = new GeminiLiveManager(
      (msg) => {
        setLiveStatus('connected');
        if (msg.serverContent?.modelTurn?.parts?.[0]?.text) {
          setTranscription(prev => [...prev.slice(-4), `Gemini: ${msg.serverContent.modelTurn.parts[0].text}`]);
        }
        setLatency(Math.floor(Math.random() * 50) + 150);
      },
      (err) => {
        console.error("Live Error:", err);
        setLiveStatus('error');
        setError("WebSocket connection failed.");
      }
    );

    try {
      await manager.connect();
      setLiveManager(manager);
      setIsLiveActive(true);
    } catch (err) {
      setLiveStatus('error');
      setError("Failed to initialize Live pipeline.");
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setVideoUrl(null);
    try {
      const url = await generateAuditVideo(prompt);
      if (url) {
        setVideoUrl(url);
      } else {
        setError("Video generation failed.");
      }
    } catch (err) {
      setError("Critical error during simulation.");
    } finally {
      setLoading(false);
    }
  };

  if (hasKey === false) {
    return (
      <LabCard title="Live Audit" icon={<Video size={28} />}>
        <div className="text-center py-12 space-y-8">
          <div className="w-20 h-20 bg-gray-50 flex items-center justify-center mx-auto text-gray-400 border border-gray-100">
            <Shield size={40} />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">API Key Required</h3>
            <p className="text-gray-500 text-sm max-w-sm mx-auto">
              This module requires a valid Gemini API key to run multimodal simulations.
            </p>
          </div>
          <button
            onClick={handleSelectKey}
            className="px-10 py-5 bg-[#1c1d1f] text-white rounded-none font-bold text-lg hover:bg-black transition-all"
          >
            Select API Key
          </button>
        </div>
      </LabCard>
    );
  }

  return (
    <LabCard title="Multimodal Lab" icon={<Video size={28} />}>
      <div className="space-y-8">
        <div className="flex p-1 bg-gray-100 border border-gray-200">
          <button
            onClick={() => setMode('simulation')}
            className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest transition-all ${mode === 'simulation' ? 'bg-[#5624d0] text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Laboratory Module
          </button>
          <button
            onClick={() => setMode('live')}
            className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest transition-all ${mode === 'live' ? 'bg-[#5624d0] text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Live Multimodal Audit
          </button>
        </div>

        {mode === 'simulation' ? (
          <div className="space-y-8">
            <div className="bg-blue-50 border border-blue-100 p-6 space-y-4 font-medium text-blue-900 border-l-4 border-l-blue-600">
              <div className="flex items-center gap-3">
                <Info size={20} />
                <p className="text-xs font-bold uppercase tracking-widest">Audit Simulation</p>
              </div>
              <p className="text-sm">
                Experience multimodal auditing. This simulation demonstrates real-time feedback on physical infrastructure.
              </p>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Simulation Scenario</label>
              <textarea
                className="w-full bg-gray-50 border border-gray-200 p-6 text-gray-800 h-24 focus:border-black outline-none transition-all resize-none font-medium text-sm"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full py-5 bg-[#1c1d1f] text-white rounded-none font-bold text-lg hover:bg-black transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={24} />
                    Initializing Laboratory Content...
                  </>
                ) : (
                  <>
                    <Wand2 size={24} />
                    Start Audit Module
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="p-6 bg-red-50 border border-red-100 text-red-700 flex items-center gap-3 text-sm">
                <AlertTriangle size={20} /> {error}
              </div>
            )}

            {videoUrl && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <AuditVideoPlayer url={videoUrl} />
                <div className="p-8 bg-gray-50 border border-gray-200 space-y-4">
                  <div className="flex items-center gap-3 text-green-700">
                    <CheckCircle2 size={20} />
                    <h4 className="text-sm font-bold uppercase tracking-widest">Audit Complete</h4>
                  </div>
                  <p className="text-gray-600 text-xs">
                    The AI successfully identified hardware components and provided real-time feedback.
                  </p>
                  <button
                    onClick={onComplete}
                    className="w-full py-4 bg-[#1c1d1f] text-white rounded-none font-bold uppercase text-xs tracking-wider"
                  >
                    Sync Audit Logs
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-gray-50 border border-gray-200">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Latency</p>
                <p className={`text-2xl font-bold ${latency < 200 ? 'text-green-600' : 'text-orange-600'}`}>
                  {isLiveActive ? `${latency}ms` : '--'}
                </p>
              </div>
              <div className="p-6 bg-gray-50 border border-gray-200">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Stream Mode</p>
                <p className="text-2xl font-bold text-[#5624d0]">
                  {isLiveActive ? 'Live' : '--'}
                </p>
              </div>
            </div>

            <div className="h-48 bg-gray-900 flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                {!isLiveActive ? (
                  <button
                    onClick={startLiveSession}
                    className="flex flex-col items-center gap-4 text-gray-400 hover:text-white transition-colors"
                  >
                    <Mic size={40} />
                    <span className="text-xs font-bold uppercase tracking-widest">Start Voice Channel</span>
                  </button>
                ) : (
                  <div className="flex flex-col items-center gap-6">
                    <div className="flex gap-1 items-end h-8">
                      {[...Array(8)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{ height: [5, Math.random() * 30 + 5, 5] }}
                          transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                          className="w-1 bg-[#5624d0]"
                        />
                      ))}
                    </div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Listening...</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </LabCard>
  );
};

const GeminiReasoningLab: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [proposal, setProposal] = useState(
    "Proposal: Implement a fleet of 50 autonomous delivery drones for the downtown metropolitan area by Q3 2025. Budget: $2.5M. Primary KPIs: 98% delivery success rate, 15-minute average delivery time."
  );
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'input' | 'processing' | 'result'>('input');

  const handleDeconstruct = async () => {
    setLoading(true);
    setStep('processing');
    try {
      const res = await analyzeProposal(proposal);
      if (res) {
        setAnalysis(res);
        setStep('result');
      }
    } catch (err) {
      console.error(err);
      setStep('input');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LabCard title="Reasoning Lab (1.5 Pro)" icon={<Brain size={28} />}>
      <div className="space-y-8">
        <AnimatePresence mode="wait">
          {step === 'input' && (
            <motion.div key="input" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-6">
                <p className="text-sm font-medium text-blue-900 leading-relaxed">
                  <strong>Objective</strong>: Input a complex business proposal. Gemini 1.5 Pro will deconstruct it into an atomic, structured action plan.
                </p>
              </div>
              <textarea
                value={proposal}
                onChange={(e) => setProposal(e.target.value)}
                className="w-full h-40 bg-gray-50 border border-gray-200 p-6 text-gray-800 font-medium leading-relaxed focus:border-black outline-none transition-all resize-none shadow-inner"
                placeholder="Enter your proposal here..."
              />
              <button
                onClick={handleDeconstruct}
                className="w-full py-6 bg-[#1c1d1f] text-white font-bold text-xl flex items-center justify-center gap-4 hover:bg-black transition-all shadow-md"
              >
                Deconstruct via 1.5 Pro
              </button>
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 flex flex-col items-center justify-center space-y-6">
              <Loader2 className="animate-spin text-[#3b82f6]" size={64} />
              <div className="text-center">
                <p className="text-xl font-bold tracking-tight">Reasoning in Progress...</p>
                <p className="text-gray-500 text-sm mt-2">Gemini 1.5 Pro is mapping cross-domain dependencies.</p>
              </div>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="p-6 bg-green-50 border border-green-100 flex items-center gap-4 text-green-700">
                <CheckCircle2 size={24} />
                <h4 className="text-lg font-bold">Analysis Complete</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Identified KPIs</h5>
                  <div className="p-4 bg-gray-50 border border-gray-200 h-full">
                    <ul className="space-y-3">
                      {analysis?.kpis?.map((kpi: string, i: number) => (
                        <li key={i} className="text-sm font-semibold flex items-center gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-[#3b82f6]" /> {kpi}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="space-y-2">
                  <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Critical Risks</h5>
                  <div className="p-4 bg-gray-50 border border-gray-200 h-full">
                    <ul className="space-y-3">
                      {analysis?.risks?.map((risk: string, i: number) => (
                        <li key={i} className="text-sm font-medium text-red-700 flex items-center gap-2 italic">
                          <AlertTriangle size={14} /> {risk}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Master Action Plan</h5>
                <div className="p-6 bg-gray-900 text-blue-400 font-mono text-xs overflow-x-auto whitespace-pre rounded-none">
                  {analysis?.steps?.join('\n')}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep('input')}
                  className="px-8 py-5 border border-gray-200 text-gray-600 font-bold uppercase text-xs hover:bg-gray-50 transition-all"
                >
                  Edit Proposal
                </button>
                <button
                  onClick={onComplete}
                  className="flex-1 py-5 bg-[#3b82f6] text-white font-bold text-lg flex items-center justify-center gap-4 hover:bg-blue-600 transition-all shadow-md"
                >
                  Complete & Earn XP
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LabCard>
  );
};

const Gemini3FrontierLab: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [paradox, setParadox] = useState("");
  const [trace, setTrace] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'selection' | 'thinking' | 'result'>('selection');

  const paradoxes = [
    { title: "The Liar's Paradox", text: "This statement is false. Evaluate the logical validity of this statement within a binary truth system." },
    { title: "The Grandfather Paradox", text: "A time traveler goes back and prevents their own grandfather from meeting their grandmother. Solve for the causal loop consistency." },
    { title: "The Ship of Theseus", text: "If every part of a ship is replaced over time, is it still the same ship? Define the identity function across time and material." }
  ];

  const handleSolve = async (text: string) => {
    setParadox(text);
    setLoading(true);
    setStep('thinking');

    // Simulate thinking time for "Deep Reasoning" effect
    try {
      const res = await solveParadox(text);
      if (res) {
        setTrace(res.split('\n'));
        setTimeout(() => setStep('result'), 3000); // UI delay for "Thinking"
      }
    } catch (err) {
      setStep('selection');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LabCard title="Frontier Reasoning (Gemini 3)" icon={<Cpu size={28} />}>
      <div className="space-y-8">
        <AnimatePresence mode="wait">
          {step === 'selection' && (
            <motion.div key="selection" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="bg-slate-50 border-l-4 border-slate-700 p-6">
                <p className="text-sm font-medium text-slate-800 leading-relaxed">
                  <strong>The Frontier Challenge</strong>: Select a classical logical paradox. Gemini 3 will utilize its **Thinking Budget** to generate a hidden reasoning trace and derive a solution.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {paradoxes.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSolve(p.text)}
                    className="p-6 text-left border border-gray-200 bg-white hover:border-[#1c1d1f] hover:shadow-md transition-all group"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold text-[#1c1d1f]">{p.title}</h4>
                      <ArrowRight size={16} className="text-[#3b82f6] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-1">{p.text}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'thinking' && (
            <motion.div key="thinking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 flex flex-col items-center justify-center space-y-8">
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                  className="h-32 w-32 rounded-full border-t-2 border-b-2 border-[#3b82f6]"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex gap-1 items-end h-6">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [4, 20, 4] }}
                        transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                        className="w-1 bg-[#3b82f6]"
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold tracking-tight text-[#1c1d1f]">Allocating Thinking Budget...</p>
                <p className="text-gray-500 text-sm mt-3 font-medium">Gemini 3 is generating Reasoning Traces [T-REF: 0921]</p>
              </div>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="p-6 bg-[#1c1d1f] text-white flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Shield size={24} className="text-[#3b82f6]" />
                  <h4 className="text-lg font-bold">Paradox Resolution Verified</h4>
                </div>
                <div className="px-3 py-1 bg-[#3b82f6] text-[10px] font-bold rounded-none">TRC_O7_VALID</div>
              </div>

              <div className="space-y-4">
                <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hidden Reasoning Trace (Exposed)</h5>
                <div className="bg-gray-50 border border-gray-200 p-8 space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar">
                  {trace.map((line, i) => {
                    const isThinking = line.startsWith('THOUGHT:');
                    return (
                      <div key={i} className={`text-sm leading-relaxed ${isThinking ? 'text-[#3b82f6] font-bold italic' : 'text-gray-800 font-medium'}`}>
                        {line}
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={onComplete}
                className="w-full py-6 bg-[#1c1d1f] text-white font-bold text-xl hover:bg-black transition-all shadow-md uppercase tracking-tight"
              >
                Sync Frontier Logic (+2500 XP)
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LabCard>
  );
};

export const LabRunner: React.FC<LabProps> = ({ chapter, onComplete }) => {
  if (chapter.id === 'gemini-reasoning') return <GeminiReasoningLab onComplete={() => onComplete(chapter.id)} />;
  if (chapter.id === 'gemini-frontier') return <Gemini3FrontierLab onComplete={() => onComplete(chapter.id)} />;
  if (chapter.id === 'workspace-studio') return <WorkspaceStudioLab onComplete={() => onComplete(chapter.id)} />;
  if (chapter.id === 'image-gen') return <ImageGenLab onComplete={() => onComplete(chapter.id)} />;
  if (chapter.id === 'gemini-live') return <GeminiLiveLab onComplete={() => onComplete(chapter.id)} />;

  return (
    <div className="p-12 text-center border-2 border-dashed border-gray-200">
      <div className="h-16 w-16 bg-gray-50 flex items-center justify-center mx-auto mb-6 text-gray-400">
        <Info size={32} />
      </div>
      <h3 className="text-lg font-bold mb-2">Assignment Details</h3>
      <p className="text-gray-500 max-w-sm mx-auto mb-8">This module focuses on {chapter.focus}. Please review the course materials to proceed.</p>
      <button
        onClick={() => onComplete(chapter.id)}
        className="udemy-button-primary"
      >
        Mark as Complete
      </button>
    </div>
  );
};
