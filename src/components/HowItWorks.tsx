import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/agencyData';
import { RevealOnScroll } from './RevealOnScroll';

interface HowItWorksProps {
  onStartPreview: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onStartPreview }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = HOW_IT_WORKS_STEPS[activeStepIndex] || HOW_IT_WORKS_STEPS[0];

  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-24 bg-[#F6F9F7] text-[#111A16] border-b border-[#123C2D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="max-w-3xl mb-12 text-left space-y-3" direction="up">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#123C2D]">
            <span className="h-px w-8 bg-[#123C2D]" aria-hidden="true" />
            <span>Zero-Risk 6-Step Process</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111A16] tracking-tight text-balance">
            How It Works
          </h2>

          <p className="text-base sm:text-lg text-[#475750] leading-relaxed font-normal">
            See your restaurant’s website, QR menu, or digital board working on your own phone before spending anything. Select any stage below to inspect the workflow.
          </p>
        </RevealOnScroll>

        {/* Active Stage Spotlight */}
        <RevealOnScroll direction="up" delayMs={60}>
          <div className="mb-8 p-6 sm:p-8 rounded-2xl bg-[#123C2D] text-white border border-[#123C2D] shadow-md text-left">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#DCEAE2]">
                  <span className="tabular-nums">Stage {activeStep.number} of 06</span>
                  <span className="text-white/30">/</span>
                  <span>{activeStep.tag}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {activeStep.title}
                </h3>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  {activeStep.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {HOW_IT_WORKS_STEPS.map((s, idx) => (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    aria-label={`Select step ${s.number}: ${s.title}`}
                    aria-pressed={activeStepIndex === idx}
                    className={`w-11 h-11 rounded-lg font-bold text-xs tabular-nums transition-colors cursor-pointer ${
                      activeStepIndex === idx
                        ? 'bg-white text-[#123C2D] shadow-sm'
                        : 'bg-[#0B261C] text-white/75 hover:text-white border border-white/15'
                    }`}
                  >
                    {s.number}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* 6-Step Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const isSelected = activeStepIndex === idx;
            return (
              <RevealOnScroll key={step.number} direction="up" delayMs={idx * 40}>
                <button
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  aria-pressed={isSelected}
                  className={`w-full h-full text-left rounded-2xl p-6 sm:p-7 border transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#123C2D] shadow-lg ring-1 ring-[#123C2D]/15'
                      : 'bg-white hover:bg-white border-[#123C2D]/12 hover:border-[#123C2D]/35 shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#123C2D]/10 pb-4 mb-5">
                      <span className="text-2xl font-extrabold tracking-tight tabular-nums text-[#123C2D]">
                        {step.number}
                      </span>
                      <span className="text-[11px] font-semibold text-[#475750] uppercase tracking-wider">
                        {step.tag}
                      </span>
                    </div>

                    <div className="space-y-2 mb-6">
                      <h3 className="text-lg font-bold text-[#111A16] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475750] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-2 text-xs font-semibold">
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        isSelected ? 'text-[#123C2D]' : 'text-[#123C2D]/50'
                      }`}
                    />
                    <span className={isSelected ? 'text-[#123C2D]' : 'text-[#475750]'}>
                      {isSelected ? 'Selected Stage' : `Stage ${idx + 1} of 6`}
                    </span>
                  </div>
                </button>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Bottom Standout Preview Callout */}
        <RevealOnScroll direction="up" delayMs={80}>
          <div className="mt-12 p-7 sm:p-9 rounded-2xl bg-[#123C2D] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg text-left">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Ready to see your restaurant or café redesigned?
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Request your custom interactive preview today and test it directly on your smartphone before making any commitment.
              </p>
            </div>

            <button
              type="button"
              onClick={onStartPreview}
              className="px-7 py-4 min-h-[48px] rounded-lg bg-white hover:bg-[#EBF2EE] text-[#123C2D] font-bold text-sm tracking-tight shadow-md transition-colors flex items-center gap-2 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span>Get a Free Preview</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
