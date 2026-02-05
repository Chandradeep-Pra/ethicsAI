
import React, { useState } from 'react';
import Slide1 from './components/Slide1';
import Slide2 from './components/Slide2';
import Slide3 from './components/Slide3';
import { SlideId } from './types';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<SlideId>(SlideId.Problem);

  const slideContent = {
    [SlideId.Problem]: {
      label: 'Current State',
      title: 'The Challenge with Incident Reports',
      subtitle: 'Why traditional reporting processes are failing compliance teams.',
      component: <Slide1 />
    },
    [SlideId.Solution]: {
      label: 'Solution Proposal',
      title: 'AI-Powered Incident Intake on Top of EthicsPoint',
      subtitle: 'Enhancing legacy systems with an intelligence layer to reveal hidden risks.',
      component: <Slide2 />
    },
    [SlideId.Value]: {
      label: 'Value',
      title: 'Why This Matters',
      subtitle: 'Transforming compliance from reactive to proactive, delivering measurable value.',
      component: <Slide3 />
    }
  };

  const nextSlide = () => {
    if (currentSlide < 3) setCurrentSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 1) setCurrentSlide(currentSlide - 1);
  };

  const active = slideContent[currentSlide];

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200 overflow-hidden">
      {/* Header */}
      <header className="px-6 md:px-12 lg:px-20 pt-10 pb-6 w-full max-w-[1400px] mx-auto flex-shrink-0">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-900/40 text-primary dark:text-orange-300 text-xs font-bold uppercase tracking-wider">
              {active.label}
            </span>
          </div>
          <h1 className="text-[#1a1a1a] dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
            {active.title}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-normal leading-normal max-w-2xl">
            Slide {currentSlide} of 3: {active.subtitle}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden">
        {active.component}
      </main>

      {/* Footer */}
      <footer className="px-6 md:px-12 lg:px-20 py-8 flex items-center justify-between border-t border-slate-200 dark:border-slate-800 mt-auto bg-white/50 dark:bg-[#18181b]/50 backdrop-blur-sm w-full max-w-[1400px] mx-auto flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Slide</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black text-slate-900 dark:text-white">0{currentSlide}</span>
              <span className="text-sm font-medium text-slate-400">/ 03</span>
            </div>
          </div>
          <div className="h-10 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
          <div className="flex gap-2">
            {[1, 2, 3].map(i => (
              <div 
                key={i} 
                className={`w-3 h-3 rounded-full transition-all ${
                  currentSlide === i ? 'bg-primary ring-4 ring-orange-100 dark:ring-orange-900/30' : 'bg-slate-200 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {currentSlide > 1 && (
            <button 
              onClick={prevSlide}
              className="group text-slate-500 dark:text-slate-400 hover:text-primary transition-colors flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-sm"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              Back
            </button>
          )}
          
          <button 
            onClick={nextSlide}
            disabled={currentSlide === 3}
            className="group bg-primary hover:bg-primary-dark text-white pl-6 pr-4 py-3 rounded-lg text-sm font-bold shadow-lg shadow-orange-500/30 flex items-center gap-3 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {currentSlide === 1 ? 'Next: The Solution' : currentSlide === 2 ? 'Next: The Value' : 'Finish Presentation'}
            <div className="bg-white/20 p-1 rounded group-hover:bg-white/30 transition-colors">
              <span className="material-symbols-outlined text-[18px] block">
                {currentSlide === 3 ? 'check' : 'arrow_forward'}
              </span>
            </div>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
