
import React from 'react';

const Slide1: React.FC = () => {
  return (
    <div className="flex-grow px-6 md:px-12 lg:px-20 pb-10 flex flex-col justify-center w-full max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-12 h-full">
        <div className="xl:col-span-7 bg-white dark:bg-[#202024] rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 md:p-12 relative overflow-hidden flex items-center justify-center min-h-[400px] xl:min-h-[500px]">
          <div className="absolute inset-0 opacity-40 bg-grid-pattern"></div>
          
          <div className="relative z-10 w-full flex items-center justify-between gap-4">
            <div className="flex flex-col items-center gap-4 shrink-0 group">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center border-4 border-orange-100 dark:border-orange-900/50 shadow-lg group-hover:scale-105 transition-transform duration-300">
                <span className="material-symbols-outlined text-primary text-4xl md:text-5xl">person</span>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">The Reporter</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Source of truth</p>
              </div>
            </div>

            <div className="flex-grow relative h-48 mx-6 flex items-center justify-center">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-600 -z-10"></div>
              
              <div className="absolute top-4 left-[10%] bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-300 px-3 py-1.5 rounded-lg rounded-bl-none text-xs font-bold border border-red-100 dark:border-red-900/50 shadow-sm transform -rotate-6">
                <span className="material-symbols-outlined text-sm align-middle mr-1">priority_high</span>"Unfair!!"
              </div>
              
              <div className="absolute bottom-6 left-[20%] bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 px-3 py-1.5 rounded-lg rounded-tl-none text-xs font-bold border border-orange-100 dark:border-orange-900/50 shadow-sm transform rotate-3">
                 I suspect fraud...
              </div>

              <div className="absolute top-[30%] left-[45%] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-4 py-2 rounded-lg text-xs border border-slate-200 dark:border-slate-600 shadow-md italic transform -translate-y-2 z-10">
                <span className="opacity-50">...fragmented details...</span>
              </div>

              <div className="absolute top-8 right-[15%] bg-yellow-50 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 w-8 h-8 rounded-full border border-yellow-100 dark:border-yellow-900/50 shadow-sm flex items-center justify-center transform rotate-12">
                <span className="material-symbols-outlined text-sm">sentiment_dissatisfied</span>
              </div>

              <div className="absolute bottom-10 right-[20%] bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-lg rounded-tr-none text-xs border border-gray-200 dark:border-gray-700 shadow-sm transform rotate-6">
                 ?? Missing Dates
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 shrink-0 relative group">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-slate-800 dark:bg-slate-700 flex items-center justify-center border-4 border-slate-200 dark:border-slate-600 shadow-xl relative z-10 group-hover:scale-105 transition-transform duration-300">
                <span className="material-symbols-outlined text-white dark:text-slate-200 text-4xl md:text-5xl">manage_accounts</span>
                <div className="absolute -top-1 -right-1 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold border-2 border-white dark:border-slate-800 shadow-sm animate-bounce">!</div>
              </div>
              <div className="text-center relative z-10">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Compliance Team</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Overwhelmed</p>
              </div>
            </div>
          </div>
        </div>

        <div className="xl:col-span-5 flex flex-col justify-center gap-5">
          {[
            { 
              icon: 'receipt_long', 
              title: 'Unstructured & Incomplete', 
              desc: 'Reports arrive fragmented, emotional, and lacking key evidence. This forces teams to chase details before investigation can even begin.',
              active: true 
            },
            { 
              icon: 'schedule', 
              title: 'Manual Interpretation Time', 
              desc: 'Compliance officers spend valuable hours manually reading and tagging reports to decipher the core issue from the noise.',
              active: false
            },
            { 
              icon: 'privacy_tip', 
              title: 'Delayed Risk Clarity', 
              desc: 'Critical high-risk incidents are often obscured by clutter, leading to slower remediation and increased liability exposure.',
              active: false
            }
          ].map((item, idx) => (
            <div key={idx} className={`group bg-white dark:bg-[#202024] p-6 rounded-xl border-l-[6px] ${item.active ? 'border-primary' : 'border-slate-300 dark:border-slate-600'} shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-x-1`}>
              <div className="flex items-start gap-5">
                <div className={`${item.active ? 'bg-orange-50 dark:bg-orange-900/20 text-primary' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'} p-3 rounded-lg shrink-0 group-hover:bg-primary group-hover:text-white transition-colors`}>
                  <span className="material-symbols-outlined filled-icon text-[28px]">{item.icon}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slide1;
