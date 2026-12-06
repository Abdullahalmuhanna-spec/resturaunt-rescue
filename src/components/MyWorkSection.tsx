import React, { useState } from 'react';
import { ArrowRight, Check, Utensils } from 'lucide-react';
import { PortfolioProject } from '../types';
import { PORTFOLIO_PROJECTS } from '../data/agencyData';
import { RevealOnScroll } from './RevealOnScroll';
import { resolveAssetUrl } from '../lib/assets';

interface MyWorkSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
  onOpenZeroCarb?: () => void;
}

export const MyWorkSection: React.FC<MyWorkSectionProps> = ({
  onSelectProject,
  onOpenZeroCarb,
}) => {
  const zeroCarb = PORTFOLIO_PROJECTS.find((p) => p.id === 'zerocarb') || PORTFOLIO_PROJECTS[0];
  const secondaryProjects = PORTFOLIO_PROJECTS.filter((p) => p.id !== 'zerocarb');

  const gallerySlides = [
    {
      src: zeroCarb.coverImage,
      label: 'Beef Guacamole Bowl · 42g Protein',
    },
    {
      src: zeroCarb.secondaryImages[0] || zeroCarb.coverImage,
      label: 'Keto Energy Pizza · Chicken Crust',
    },
    {
      src: zeroCarb.secondaryImages[1] || zeroCarb.coverImage,
      label: 'Mushroom Steak Bowl · 37g Protein',
    },
    {
      src: zeroCarb.secondaryImages[2] || zeroCarb.coverImage,
      label: 'Dynamite Shrimp · Oven Baked',
    },
  ];

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const currentSlide = gallerySlides[activeSlideIndex] || gallerySlides[0];

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="work"
      className="py-20 lg:py-24 bg-[#F6F9F7] text-[#111A16] border-b border-[#123C2D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="max-w-3xl mb-12 text-left space-y-3" direction="up">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#123C2D]">
            <span className="h-px w-8 bg-[#123C2D]" aria-hidden="true" />
            <span>Restaurant Rescue Portfolio</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111A16] tracking-tight text-balance">
            Our Work
          </h2>

          <p className="text-base sm:text-lg text-[#475750] leading-relaxed font-normal">
            Explore interactive restaurant concepts crafted by our studio—featuring our live Zero Carb Kuwait digital menu showcase alongside specialty café and dining case studies.
          </p>
        </RevealOnScroll>

        {/* Featured Project: Zero Carb Kuwait Interactive Menu Showcase */}
        <RevealOnScroll direction="up" delayMs={60}>
          <div className="bg-white rounded-2xl border border-[#123C2D]/15 shadow-sm overflow-hidden mb-10 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-10">
              {/* Visual Interactive Gallery Column (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <div
                  onClick={onOpenZeroCarb ? onOpenZeroCarb : () => onSelectProject(zeroCarb)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (onOpenZeroCarb) onOpenZeroCarb();
                      else onSelectProject(zeroCarb);
                    }
                  }}
                  className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0B261C] shadow-sm group cursor-pointer border border-[#123C2D]/15"
                >
                  {failedImages[`hero-${activeSlideIndex}`] ? (
                    <div className="w-full h-full flex items-center justify-center text-white/40">
                      <Utensils className="w-10 h-10" />
                    </div>
                  ) : (
                    <img
                      src={resolveAssetUrl(currentSlide.src)}
                      alt={currentSlide.label}
                      onError={() => markFailed(`hero-${activeSlideIndex}`)}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B261C]/90 via-[#0B261C]/20 to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2.5">
                    <img
                      src={resolveAssetUrl('/src/assets/images/zerocarb_official_logo.jpg')}
                      alt="Zero Carb Kuwait logo"
                      className="w-9 h-9 rounded-lg object-cover border border-white/25 bg-black shadow-sm"
                    />
                    <span className="bg-[#0B261C]/90 text-white text-[11px] font-semibold px-3 py-1 rounded border border-white/20 uppercase tracking-wider">
                      Featured Kuwait Case Study
                    </span>
                  </div>

                  <div className="absolute bottom-4 inset-x-4 text-white flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#DCEAE2] block">
                        {currentSlide.label}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                        Zero Carb Kuwait — Interactive Digital Menu
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#123C2D] font-bold text-xs shadow-sm group-hover:bg-[#EBF2EE] transition-colors shrink-0">
                      <span>Open Full Menu</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Interactive Gallery Switcher Thumbnails (Uniform 1:1 Square) */}
                <div className="grid grid-cols-4 gap-3">
                  {gallerySlides.map((slide, i) => {
                    const isActive = activeSlideIndex === i;
                    return (
                      <button
                        key={slide.label}
                        type="button"
                        onClick={() => setActiveSlideIndex(i)}
                        className={`relative aspect-square rounded-lg overflow-hidden bg-[#0B261C] border-2 transition-all cursor-pointer group/thumb ${
                          isActive
                            ? 'border-[#123C2D] shadow-sm'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                        aria-label={`Preview ${slide.label}`}
                        aria-pressed={isActive}
                      >
                        {failedImages[`thumb-${i}`] ? (
                          <div className="w-full h-full flex items-center justify-center text-white/40">
                            <Utensils className="w-4 h-4" />
                          </div>
                        ) : (
                          <img
                            src={resolveAssetUrl(slide.src)}
                            alt={slide.label}
                            onError={() => markFailed(`thumb-${i}`)}
                            className="w-full h-full object-cover object-center"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project Details & Launch Controls Column (5 cols) */}
              <div className="lg:col-span-5 space-y-5 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#123C2D] uppercase tracking-[0.14em]">
                    <span className="h-px w-6 bg-[#123C2D]" aria-hidden="true" />
                    <span>{zeroCarb.category}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={resolveAssetUrl('/src/assets/images/zerocarb_official_logo.jpg')}
                      alt="Zero Carb Kuwait logo"
                      className="w-12 h-12 rounded-xl object-cover border border-[#123C2D]/15 bg-black shrink-0"
                    />
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111A16] tracking-tight">
                      Zero Carb Kuwait
                    </h3>
                  </div>

                  <p className="text-xs font-semibold text-[#475750] uppercase tracking-wide">
                    {zeroCarb.tagline}
                  </p>

                  <p className="text-sm text-[#475750] leading-relaxed font-normal">
                    {zeroCarb.description}
                  </p>

                  {/* Architecture Highlights */}
                  <div className="p-4 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/12 space-y-2.5">
                    <h4 className="text-xs font-bold text-[#123C2D] uppercase tracking-wider">
                      Menu Engineering Highlights
                    </h4>
                    <ul className="space-y-2 text-xs text-[#111A16]/85">
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#123C2D] mt-0.5 shrink-0" />
                        <span>Verified macros (Calories, Protein, Carbs, Fat) across categories</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#123C2D] mt-0.5 shrink-0" />
                        <span>Dedicated chicken-crust keto pizza showcase (2–4g net carbs)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#123C2D] mt-0.5 shrink-0" />
                        <span>Bilingual EN / AR support &amp; interactive Kuwait KNET demo tray</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenZeroCarb ? onOpenZeroCarb : () => onSelectProject(zeroCarb)}
                    className="flex-1 py-3.5 px-6 rounded-lg bg-[#123C2D] hover:bg-[#0B261C] text-white font-bold text-xs sm:text-sm tracking-tight shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Explore Live Menu</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProject(zeroCarb)}
                    className="py-3.5 px-5 rounded-lg bg-[#F6F9F7] hover:bg-[#EBF2EE] border border-[#123C2D]/20 text-[#123C2D] font-semibold text-xs transition-colors flex items-center justify-center cursor-pointer"
                  >
                    Case Brief
                  </button>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Secondary Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {secondaryProjects.map((proj, idx) => (
            <RevealOnScroll key={proj.id} direction="up" delayMs={idx * 80}>
              <div
                onClick={() => onSelectProject(proj)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(proj);
                  }
                }}
                className="bg-white rounded-2xl border border-[#123C2D]/12 overflow-hidden shadow-xs hover:shadow-md hover:border-[#123C2D]/35 transition-all flex flex-col justify-between cursor-pointer group h-full"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0B261C]">
                    {failedImages[proj.id] ? (
                      <div className="w-full h-full flex items-center justify-center text-white/40">
                        <Utensils className="w-8 h-8" />
                      </div>
                    ) : (
                      <img
                        src={resolveAssetUrl(proj.coverImage)}
                        alt={proj.name}
                        onError={() => markFailed(proj.id)}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B261C]/85 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#0B261C]/90 text-white text-[10px] font-semibold px-3 py-1 rounded border border-white/20 uppercase tracking-wider">
                        {proj.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-xl font-extrabold text-white">{proj.name}</h3>
                      <p className="text-xs text-[#DCEAE2] mt-0.5">{proj.tagline}</p>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-xs sm:text-sm text-[#475750] leading-relaxed font-normal">
                      {proj.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[#123C2D]/10">
                      {proj.designFeatures.slice(0, 3).map((f) => (
                        <span
                          key={f.title}
                          className="text-[11px] font-semibold text-[#123C2D] flex items-center gap-1.5"
                        >
                          <span className="w-1 h-1 rounded-full bg-[#123C2D] shrink-0" />
                          <span className="truncate">{f.title}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-4 flex items-center justify-between text-xs text-[#123C2D] font-bold border-t border-[#123C2D]/10">
                  <span>Inspect Full Case Study</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
