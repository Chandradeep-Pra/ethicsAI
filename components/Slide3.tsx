
import React from 'react';

const Slide3: React.FC = () => {
  return (
    <div className="flex-1 w-full max-w-[1440px] mx-auto p-6 md:p-12 flex flex-col relative overflow-hidden">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 min-h-0">
        <div className="lg:col-span-5 flex flex-col justify-between overflow-y-auto pr-2">
          <div className="flex flex-col gap-6 mb-8">
            {[
              { icon: 'bolt', title: 'Faster Triage', desc: 'Reduce initial review time by 40% through automated classification.' },
              { icon: 'grid_view', title: 'Clear Risk Visibility', desc: 'Instant heatmaps identifying organizational hotspots in real-time.' },
              { icon: 'trending_down', title: 'Reduced Manual Effort', desc: 'Automate repetitive categorization and tagging tasks.' },
              { icon: 'supervisor_account', title: 'Human-in-the-loop', desc: 'AI suggests, experts decide. Maintain full control over sensitive outcomes.' },
            ].map((item, i) => (
              <div key={i} className="group flex gap-4 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-primary/50 transition-colors">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative mt-auto hidden md:flex items-center gap-4 pt-6 border-t border-slate-200 dark:border-slate-700">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-lg flex-shrink-0">
              <img alt="VP Compliance" className="w-full h-full object-cover" src="https://picsum.photos/seed/compliance/100/100" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white italic">"This platform transforms us from data collectors into strategic advisors."</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-bold uppercase tracking-wider">VP of Ethics & Compliance</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-slate-900 dark:text-white font-bold text-lg">Efficiency Gains</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">Case Resolution Time (Hours)</p>
                </div>
                <div className="bg-amber-50 text-success px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_upward</span>
                  40% Faster
                </div>
              </div>
              <div className="flex-1 flex items-end justify-center gap-8 px-4 pb-2 min-h-[150px]">
                <div className="flex flex-col items-center gap-2 w-1/3">
                  <span className="text-xs font-semibold text-slate-400">48 hrs</span>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-t-lg h-32"></div>
                  <span className="text-sm font-medium text-slate-500">Before</span>
                </div>
                <div className="flex flex-col items-center gap-2 w-1/3">
                  <span className="text-xs font-semibold text-primary">28 hrs</span>
                  <div className="w-full bg-primary rounded-t-lg h-20 opacity-90 flex items-end justify-center">
                    <div className="mb-2 w-1 h-8 bg-white/30 rounded-full"></div>
                  </div>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">After AI</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-center shadow-sm">
              <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-6">Impact Metrics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700">
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">False Positives</p>
                  <span className="text-3xl font-black text-slate-900 dark:text-white">-65%</span>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div className="bg-success h-full w-[65%]"></div>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700">
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">Cost Savings</p>
                  <span className="text-3xl font-black text-slate-900 dark:text-white">2.5x</span>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div className="bg-primary h-full w-[80%]"></div>
                  </div>
                </div>
                <div className="col-span-2 p-4 bg-primary/5 rounded-xl border border-primary/10 flex items-center justify-between">
                  <div>
                    <p className="text-primary text-xs font-bold mb-0.5">ROI Projected</p>
                    <p className="text-slate-900 dark:text-white text-lg font-bold">6 Months</p>
                  </div>
                  <span className="material-symbols-outlined text-primary text-3xl">savings</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm min-h-[250px]">
             <div className="flex justify-between items-center mb-4">
               <h3 className="text-slate-900 dark:text-white font-bold text-lg flex items-center gap-2">
                 <span className="material-symbols-outlined text-primary">analytics</span>
                 Live Risk Heatmap
               </h3>
               <div className="flex gap-4 text-xs text-slate-500">
                 <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-slate-100"></div> Low</div>
                 <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-primary/40"></div> Med</div>
                 <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-primary"></div> High</div>
               </div>
             </div>
             <div className="grid grid-cols-5 gap-2 h-32">
                {[...Array(20)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`rounded-sm transition-all duration-500 hover:ring-2 ring-primary/20 ${
                      i % 7 === 0 ? 'bg-primary' : i % 3 === 0 ? 'bg-primary/40' : 'bg-slate-100 dark:bg-slate-700'
                    }`}
                  />
                ))}
             </div>
             <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest px-1">
               <span>APAC</span>
               <span>EMEA</span>
               <span>North America</span>
               <span>LATAM</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slide3;
