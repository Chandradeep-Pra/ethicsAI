
import React, { useState } from 'react';
import { analyzeIncident } from '../services/geminiService';
import { AnalysisResult } from '../types';

const Slide2: React.FC = () => {
  const [report, setReport] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    console.log('Analyzing report:', report);
    if (!report.trim()) return;
    setLoading(true);
    try {
      const data = await analyzeIncident(report);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-grow px-6 md:px-12 lg:px-40 pb-10 flex flex-col justify-center w-full max-w-[1400px] mx-auto overflow-y-auto">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-6">
          <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight">Process Architecture</h2>
          <div className="relative flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 w-full">
            <div className="flex-1 flex flex-col items-center text-center group">
              <div className="relative flex h-32 w-full max-w-[240px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all">
                <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 mb-3 group-hover:text-primary">
                  <span className="material-symbols-outlined text-3xl">dns</span>
                </div>
                <p className="text-slate-900 dark:text-white font-bold text-sm">System of Record</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">EthicsPoint Intake Data</p>
              </div>
            </div>
            
            <div className="hidden md:flex flex-col items-center justify-center text-primary/50">
              <span className="material-symbols-outlined text-4xl">arrow_right_alt</span>
            </div>

            <div className="flex-1 flex flex-col items-center text-center relative z-10">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-primary/10 to-slate-800/20 blur-2xl rounded-full scale-100 opacity-80 pointer-events-none"></div>
              <div className="relative flex h-40 w-full max-w-[260px] flex-col items-center justify-center rounded-xl border-2 border-primary bg-white shadow-lg dark:bg-slate-900 dark:border-primary/70 scale-105 transition-transform hover:scale-110">
                <div className={`h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3 ${loading ? 'animate-pulse' : ''}`}>
                  <span className="material-symbols-outlined text-4xl filled-icon">psychology</span>
                </div>
                <p className="text-slate-900 dark:text-white font-black text-base">Analysis Layer</p>
                <p className="text-primary font-medium text-xs">AI Engine & Risk Scoring</p>
                <div className="absolute -top-3 right-4 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">New</div>
              </div>
            </div>

            <div className="hidden md:flex flex-col items-center justify-center text-primary/50">
              <span className="material-symbols-outlined text-4xl">arrow_right_alt</span>
            </div>

            <div className="flex-1 flex flex-col items-center text-center group">
              <div className="relative flex h-32 w-full max-w-[240px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all">
                <div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 mb-3 group-hover:text-primary">
                  <span className="material-symbols-outlined text-3xl">dashboard</span>
                </div>
                <p className="text-slate-900 dark:text-white font-bold text-sm">Actionable Intelligence</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">Structured Fact Extraction</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-200 dark:border-slate-800 pt-8">
           <div className="flex flex-col gap-4">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Live AI Demonstration</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Try pasting a messy report below to see how the AI structures it.</p>
              <textarea 
                className="w-full h-32 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="Example: I am really upset. Yesterday morning at the HQ, John Smith took my lunch from the breakroom and then yelled at me. This is the third time..."
                value={report}
                onChange={(e) => setReport(e.target.value)}
              />
              <button 
                onClick={handleAnalyze}
                disabled={loading || !report}
                className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? 'Analyzing with Gemini...' : 'Analyze Report'}
                <span className="material-symbols-outlined text-lg">auto_awesome</span>
              </button>
           </div>

           <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 p-6 min-h-[250px] relative overflow-hidden">
              {!result && !loading && (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                  <span className="material-symbols-outlined text-4xl">inventory_2</span>
                  <p className="text-sm">Structured results will appear here</p>
                </div>
              )}
              {loading && (
                <div className="h-full flex flex-col items-center justify-center gap-4">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-sm text-slate-500 animate-pulse">Running AI Layer Extraction...</p>
                </div>
              )}
              {result && !loading && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-primary tracking-widest">Category</span>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white">{result.category}</h4>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                      result.severity === 'Critical' ? 'bg-red-500 text-white' : 
                      result.severity === 'High' ? 'bg-orange-500 text-white' : 
                      'bg-yellow-500 text-white'
                    }`}>
                      {result.severity} Severity
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">AI Summary</span>
                    <p className="text-sm text-slate-600 dark:text-slate-300 italic">"{result.summary}"</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                      <p className="text-[10px] font-bold text-slate-400 mb-1">Entities (Names)</p>
                      <div className="flex flex-wrap gap-1">
                        {result.entities.names.map((n, i) => <span key={i} className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">{n}</span>)}
                      </div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                      <p className="text-[10px] font-bold text-slate-400 mb-1">Risk Score</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-grow bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                          <div className="bg-primary h-full" style={{ width: `${result.riskScore}%` }}></div>
                        </div>
                        <span className="text-xs font-bold text-primary">{result.riskScore}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Slide2;
