import React, { useState } from 'react';
import { Shield, Award, CheckCircle, BarChart, ArrowRight, Activity, Clock, HelpCircle, UserCheck } from 'lucide-react';

export default function AffinitiiPlatform() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { text: string; score: number }>>({});
  const [scoreGenerated, setScoreGenerated] = useState(false);

  const assessmentQuestions = [
    {
      id: 1,
      section: "Layer 1: Cognitive Aptitude & Logical Architecture",
      text: "A distributed system architecture experiences non-linear traffic peaks. Network topology A processes load at O(log n) efficiency, while topology B runs at O(n). If input nodes scale by a factor of 1000, which architectural decision safeguards stability?",
      options: [
        { text: "Deploy Topology A: Logarithmic scaling dampens exponential traffic overhead.", score: 240 },
        { text: "Deploy Topology B: Linear execution ensures deterministic response times.", score: 110 },
        { text: "Implement an asynchronous message broker to flatten spikes entirely regardless of topology.", score: 180 }
      ]
    },
    {
      id: 2,
      section: "Layer 2: Core Domain Capability (Full-Stack Data Engineering)",
      text: "Your production environment is experiencing critical database lock escalation during concurrent write transactions, causing high request latency. What is the most effective architectural intervention?",
      options: [
        { text: "Implement read-replicas and separate write traffic to optimize row concurrency.", score: 250 },
        { text: "Increase server vertical hardware specs (RAM/vCPU) to process the locks faster.", score: 90 },
        { text: "Introduce Optimistic Concurrency Control (OCC) using structural record versioning columns.", score: 230 }
      ]
    },
    {
      id: 3,
      section: "Layer 3: Behavioral Alignment & Incident Command",
      text: "A production deployment introduces an undetected high-severity regression, dropping live transaction success rates by 15%. The leadership team demands immediate explanations while engineers patch the code. How do you manage the incident?",
      options: [
        { text: "Initiate immediate rollback scripts to the last known stable state, prioritizing customer uptime over debugging live.", score: 250 },
        { text: "Keep the current deployment live while writing a hotfix patch to avoid missing database state migrations.", score: 140 },
        { text: "Assign senior staff to handle executive updates, leaving the core engineering pod completely isolated to triage.", score: 210 }
      ]
    },
    {
      id: 4,
      section: "Layer 4: AI Integrity & Algorithmic Fraud Audit",
      text: "An internal compliance sweep identifies minor variations in automated evaluation times, indicating a candidate might be utilizing an external script or generative assistant to pass assessment fields. Choose the corrective action:",
      options: [
        { text: "Flag the account node instantly for manual technical audit review and introduce random-interval layout mutations.", score: 250 },
        { text: "Disqualify the profile node automatically based on systemic deviations from the median completion baseline.", score: 160 },
        { text: "Ignore the telemetry variance if the underlying output payload satisfies accuracy parameters.", score: 70 }
      ]
    }
  ];

  const handleOptionSelect = (optionText: string, optionScore: number) => {
    setAnswers({ ...answers, [currentStep]: { text: optionText, score: optionScore } });
    if (currentStep < assessmentQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setScoreGenerated(true);
    }
  };

  const calculateTotalEWS = () => {
    return Object.values(answers).reduce((acc, curr) => acc + curr.score, 0);
  };

  const finalScore = calculateTotalEWS();
  
  const getScoreTier = (score: number) => {
    if (score >= 850) return { name: "Tier-1 Elite", color: "text-emerald-400", desc: "Top 2% of industry talent network." };
    if (score >= 650) return { name: "Tier-2 Advanced", color: "text-teal-400", desc: "Highly capable engineering standard." };
    return { name: "Tier-3 Professional", color: "text-blue-400", desc: "Verified foundational operational core." };
  };

  const activeTier = getScoreTier(finalScore);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-teal-500 selection:text-slate-950">
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
          <Shield className="w-6 h-6 text-teal-400" />
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">AFFINITII</span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium text-slate-400">
          <button onClick={() => { setActiveTab('home'); setScoreGenerated(false); setCurrentStep(0); setAnswers({}); }} className={`hover:text-white transition ${activeTab === 'home' ? 'text-teal-400 font-semibold' : ''}`}>Home View</button>
          <button onClick={() => setActiveTab('assessment')} className={`hover:text-white transition ${activeTab === 'assessment' ? 'text-teal-400 font-semibold' : ''}`}>4-Layer Assessment</button>
          <button onClick={() => setActiveTab('dashboard')} className={`hover:text-white transition ${activeTab === 'dashboard' ? 'text-teal-400 font-semibold' : ''}`}>EWS Dashboard</button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {activeTab === 'home' && (
          <div className="space-y-16 text-center max-w-3xl mx-auto pt-12">
            <div className="space-y-6">
              <span className="px-4 py-1.5 text-xs font-semibold text-teal-400 bg-teal-950/40 border border-teal-800/60 rounded-full tracking-wider uppercase inline-flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 animate-pulse" /> Bias-Free Professional Credentialing</span>
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">Where Professional Ambition Meets Verified Truth.</h1>
              <p className="text-slate-400 text-lg leading-relaxed">Strip away résumé noise. Let genuine technical capability speak for itself. The Employee Worthiness Score (EWS) provides an objective, AI-audited operational metric for merit-first hiring across India.</p>
            </div>
            <div className="flex justify-center gap-4">
              <button onClick={() => setActiveTab('assessment')} className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-lg flex items-center gap-2 transition shadow-lg shadow-teal-500/20">Launch Interactive Assessment <ArrowRight className="w-4 h-4" /></button>
              <button onClick={() => setActiveTab('dashboard')} className="px-6 py-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-lg font-medium transition">View Platform Dashboard</button>
            </div>
          </div>
        )}

        {activeTab === 'assessment' && (
          <div className="max-w-3xl mx-auto bg-slate-900/60 border border-slate-800 rounded-2xl p-8 backdrop-blur shadow-xl relative overflow-hidden">
            {!scoreGenerated ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2 text-teal-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">{assessmentQuestions[currentStep].section}</span>
                  </div>
                  <span className="text-xs font-mono text-slate-500">Step {currentStep + 1} of {assessmentQuestions.length}</span>
                </div>
                
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-gradient-to-r from-teal-500 to-emerald-400 h-full transition-all duration-300" style={{ width: `${((currentStep + 1) / assessmentQuestions.length) * 100}%` }}></div>
                </div>

                <h2 className="text-xl font-medium text-slate-100 py-2 leading-relaxed">{assessmentQuestions[currentStep].text}</h2>
                
                <div className="grid gap-4 pt-2">
                  {assessmentQuestions[currentStep].options.map((opt, i) => (
                    <button key={i} onClick={() => handleOptionSelect(opt.text, opt.score)} className="w-full text-left px-5 py-4 bg-slate-950 hover:bg-slate-900 border border-slate-800/80 rounded-xl transition hover:border-slate-600 text-sm font-medium flex gap-3 group">
                      <span className="w-5 h-5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xs text-slate-500 font-mono group-hover:border-teal-400 group-hover:text-teal-400 transition-colors">{String.fromCharCode(65 + i)}</span>
                      <span className="text-slate-300 group-hover:text-white transition-colors flex-1">{opt.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 space-y-8 max-w-md mx-auto">
                <div className="w-16 h-16 bg-teal-950/60 border border-teal-500/30 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-teal-500/20">
                  <Award className="w-8 h-8 text-teal-400" />
                </div>
                
