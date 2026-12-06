import React, { useState } from 'react';
import { ArrowRight, FileWarning, Smartphone, Check, X, Utensils } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';
import { resolveAssetUrl } from '../lib/assets';

interface AboutUsProps {
  onRequestPreview: () => void;
  onExploreServices: () => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onRequestPreview, onExploreServices }) => {
  const [comparisonView, setComparisonView] = useState<'before' | 'after'>('after');
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="py-20 lg:py-24 bg-white text-[#111A16] border-b border-[#123C2D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Agency Narrative (7 cols) */}
          <RevealOnScroll className="lg:col-span-7 space-y-6 text-left" direction="up">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#123C2D]">
              <span className="h-px w-8 bg-[#123C2D]" aria-hidden="true" />
              <span>About Restaurant Rescue</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#111A16] tracking-tight leading-[1.12] text-balance">
              Helping great kitchens leave behind{' '}
              <span className="font-editorial italic font-normal text-[#123C2D]">
                clunky PDFs and dated sites.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#475750] leading-relaxed">
              Many independent restaurants and cafés serve memorable food while their online presence relies on pinch-to-zoom PDF menus or broken links. <strong className="text-[#123C2D] font-semibold">Restaurant Rescue</strong> builds clear, appetizing digital tools designed specifically for hospitality teams.
            </p>

            {/* 3 Core Principles separated by crisp hairlines */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#123C2D]/10">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#123C2D] tabular-nums">01.</span>
                <h3 className="text-sm font-bold text-[#111A16]">Hospitality Focus</h3>
                <p className="text-xs text-[#475750] leading-relaxed">
                  Built exclusively for restaurants, bakeries, and specialty coffee shops.
                </p>
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#123C2D] tabular-nums">02.</span>
                <h3 className="text-sm font-bold text-[#111A16]">Preview First</h3>
                <p className="text-xs text-[#475750] leading-relaxed">
                  Inspect your custom design on your phone before paying a single dinar.
                </p>
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#123C2D] tabular-nums">03.</span>
                <h3 className="text-sm font-bold text-[#111A16]">Fast Updates</h3>
                <p className="text-xs text-[#475750] leading-relaxed">
                  Adjust item prices or sold-out dishes without reprinting paper menus.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestPreview}
                className="px-6 py-3.5 min-h-[44px] rounded-lg bg-[#123C2D] hover:bg-[#0B261C] text-white font-semibold text-sm transition-colors flex items-center gap-2 cursor-pointer group"
              >
                <span>Get a Free Preview</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="px-5 py-3.5 min-h-[44px] rounded-lg bg-[#F6F9F7] hover:bg-[#EBF2EE] text-[#123C2D] border border-[#123C2D]/15 font-semibold text-sm transition-colors cursor-pointer"
              >
                <span>Explore Services</span>
              </button>
            </div>
          </RevealOnScroll>

          {/* Right Column: Before vs. After Comparison + Studio Photo (5 cols) */}
          <RevealOnScroll className="lg:col-span-5 space-y-4" direction="up" delayMs={80}>
            <div className="bg-[#F6F9F7] rounded-2xl p-5 sm:p-6 border border-[#123C2D]/12 space-y-5 text-left">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#123C2D]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#123C2D]">
                  Before &amp; After
                </span>
                <div className="flex items-center bg-white p-1 rounded-lg border border-[#123C2D]/10">
                  <button
                    type="button"
                    onClick={() => setComparisonView('before')}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      comparisonView === 'before'
                        ? 'bg-[#123C2D] text-white'
                        : 'text-[#475750] hover:text-[#123C2D]'
                    }`}
                  >
                    Static PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setComparisonView('after')}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      comparisonView === 'after'
                        ? 'bg-[#123C2D] text-white'
                        : 'text-[#475750] hover:text-[#123C2D]'
                    }`}
                  >
                    Digital Menu
                  </button>
                </div>
              </div>

              {comparisonView === 'before' ? (
                <div className="p-4 rounded-xl bg-white border border-[#123C2D]/10 space-y-3">
                  <div className="flex items-center gap-2 text-[#111A16]">
                    <FileWarning className="w-4 h-4 text-[#475750]" />
                    <span className="text-sm font-bold">Typical 18MB Restaurant PDF</span>
                  </div>
                  <ul className="space-y-2 text-xs text-[#475750]">
                    <li className="flex items-start gap-2">
                      <X className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>Slow mobile downloads and awkward pinch-to-zoom reading</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <X className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>Expensive reprints whenever a dish price or item changes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <X className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>No dietary filtering, search, or instant language switch</span>
                    </li>
                  </ul>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#123C2D] text-white space-y-3">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-[#DCEAE2]" />
                    <span className="text-sm font-bold">Restaurant Rescue Web Menu</span>
                  </div>
                  <ul className="space-y-2 text-xs text-white/90">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DCEAE2] shrink-0 mt-0.5" />
                      <span>Opens in under 1.2s directly from any tabletop QR code</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DCEAE2] shrink-0 mt-0.5" />
                      <span>Crisp food photography, clear KD prices, and dietary tags</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#DCEAE2] shrink-0 mt-0.5" />
                      <span>Instant English &amp; Arabic support with real-time edits</span>
                    </li>
                  </ul>
                </div>
              )}

              {/* Studio Photography */}
              <div className="relative rounded-xl overflow-hidden border border-[#123C2D]/10 aspect-[16/9] bg-[#0B261C]">
                {!imgFailed ? (
                  <img
                    src={resolveAssetUrl('/src/assets/images/agency_boutique_branding_1793177803294.jpg')}
                    alt="Restaurant menu and print hospitality design"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/80">
                    <Utensils className="w-7 h-7" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-xs font-editorial italic text-white/95">
                    “Guests browse on their phones before ordering—first impressions matter.”
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
