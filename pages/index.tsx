import React, { useState } from 'react';
import { Shield, Award, CheckCircle, BarChart, ArrowRight, Activity } from 'lucide-react';

export default function AffinitiiPlatform() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [scoreGenerated, setScoreGenerated] = useState(false);

  const assessmentQuestions = [
    { id: 1, section: "Layer 1: Cognitive Aptitude", text: "Select the logical continuation: 2, 4, 8, 16, ..." },
    { id: 2, section: "Layer 2: Domain Capability", text: "Which protocol layer manages end-to-end communication sessions?" },
    { id: 3, section: "Layer 3: Behavioral Alignment", text: "How do you systematically triage mission-critical database latency spikes?" },
    { id: 4, section: "Layer 4: AI Integrity Audit", text: "Confirm compliance statements regarding verified credentialing workflows." }
  ];

  const handleOptionSelect = (option: string) => {
    setAnswers({ ...answers, [currentStep]: option });
    if (currentStep < assessmentQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setScoreGenerated(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-teal-500 selection:text-slate-950">
      {/* Dynamic Global Top Bar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
          <Shield className="w-6 h-6 text-teal-400" />
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">AFFINITII</span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium text-slate-400">
          <button onClick={() => { setActiveTab('home'); setScoreGenerated(false); setCurrentStep(0); }} className={`hover:text-white transition ${activeTab === 'home' ? 'text-teal-400' : ''}`}>Home View</button>
          <button onClick={() => setActiveTab('assessment')} className={`hover:text-white transition ${activeTab === 'assessment' ? 'text-teal-400' : ''}`}>4-Layer Assessment</button>
          <button onClick={() => setActiveTab('dashboard')} className={`hover:text-white transition ${activeTab === 'dashboard' ? 'text-teal-400' : ''}`}>EWS Dashboard</button>
        </div>
      </nav>

      {/* Main Tab Render Logic */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {activeTab === 'home' && (
          <div className="space-y-16 text-center max-w-3xl mx-auto pt-12">
            <div className="space-y-6">
              <span className="px-3 py-1 text-xs font-semibold text-teal-400 bg-teal-950/50 border border-teal-800/60 rounded-full tracking-wider uppercase">Bias-Free Professional Credentialing</span>
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">Where Professional Ambition Meets Verified Truth.</h1>
              <p className="text-slate-400 text-lg leading-relaxed">Strip away resume noise. Let actual capability speak for itself. The Employee Worthiness Score (EWS) is India's definitive, audited benchmark for merit-first hiring.</p>
            </div>
            <div className="flex justify-center gap-4">
              <button onClick={() => setActiveTab('assessment')} className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold rounded-lg flex items-center gap-2 transition shadow-lg shadow-teal-500/20">Launch Assessment <ArrowRight className="w-4 h-4" /></button>
              <button onClick={() => setActiveTab('dashboard')} className="px-6 py-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-lg transition">View Sample Metrics</button>
            </div>
          </div>
        )}

        {activeTab === 'assessment' && (
          <div className="max-w-2xl mx-auto bg-slate-900/60 border border-slate-800 rounded-2xl p-8 backdrop-blur shadow-xl">
            {!scoreGenerated ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-400">{assessmentQuestions[currentStep].section}</span>
                  <span className="text-xs text-slate-500">Step {currentStep + 1} of {assessmentQuestions.length}</span>
                </div>
                <h2 className="text-xl font-semibold text-slate-100 py-2">{assessmentQuestions[currentStep].text}</h2>
                <div className="grid gap-3 pt-2">
                  {["Option Alpha / Conclusive Proof", "Option Beta / Systematic Process", "Option Gamma / Non-Linear Path"].map((opt, i) => (
                    <button key={i} onClick={() => handleOptionSelect(opt)} className="w-full text-left px-5 py-4 bg-slate-950 hover:bg-slate-800 border border-slate-800/80 rounded-xl transition hover:border-slate-700 text-sm font-medium">{opt}</button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 space-y-6">
                <div className="w-16 h-16 bg-teal-950 border border-teal-500/30 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-teal-500/10">
                  <Award className="w-8 h-8 text-teal-400" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold">Assessment Verification Active</h2>
                  <p className="text-slate-400 text-sm">Your raw metadata layers are undergoing security audit computations.</p>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 max-w-xs mx-auto">
                  <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Estimated EWS</span>
                  <div className="text-4xl font-black text-teal-400 mt-1">785 <span className="text-xs text-slate-400 font-normal">/ 990</span></div>
                </div>
                <button onClick={() => setActiveTab('dashboard')} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition">Enter Personnel Dashboard</button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="border-b border-slate-800 pb-4">
              <h1 className="text-3xl font-extrabold tracking-tight">Employee Worthiness Score (EWS) Dashboard</h1>
              <p className="text-slate-500 text-sm">Real-time analytical audit metrics for linked professional credentials.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex justify-between items-start text-slate-400"><span className="text-sm font-medium">Verified Identity Node</span><CheckCircle className="w-4 h-4 text-emerald-400" /></div>
                <div className="text-2xl font-bold">Validated</div>
              </div>
              <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex justify-between items-start text-slate-400"><span className="text-sm font-medium">Global Ranking Tier</span><BarChart className="w-4 h-4 text-teal-400" /></div>
                <div className="text-2xl font-bold">Tier-1 Elite</div>
              </div>
              <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex justify-between items-start text-slate-400"><span className="text-sm font-medium">Integrity Risk Factor</span><Activity className="w-4 h-4 text-teal-400" /></div>
                <div className="text-2xl font-bold">0.02% Deviation</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
