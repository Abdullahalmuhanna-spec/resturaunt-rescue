import React, { useState } from 'react';
import { ArrowRight, Globe, QrCode, Monitor, ChevronRight, Sun, Moon, Utensils } from 'lucide-react';
import { resolveAssetUrl } from '../lib/assets';

interface HeroProps {
  onExploreWork: () => void;
  onGetPreview: () => void;
}

type DeliverableMode = 'website' | 'qr_menu' | 'menu_board';

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onGetPreview }) => {
  const [activeMode, setActiveMode] = useState<DeliverableMode>('website');
  const [boardDaypart, setBoardDaypart] = useState<'morning' | 'evening'>('evening');
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const showcaseConfig = {
    website: {
      eyebrow: '01. Custom Restaurant Websites',
      title: 'Websites Built for Table Bookings & Guests',
      subtitle: 'Fast mobile-first websites with bilingual English & Arabic support and clear location details.',
      image: '/src/assets/images/restaurant_rescue_editorial_1794564309462.jpg',
      alt: 'Custom restaurant website and tabletop menu design showcase',
      specLeft: { label: 'Bilingual EN & AR', detail: 'Native RTL typography' },
      specRight: { label: 'Mobile-First Speed', detail: 'Built for social traffic' },
    },
    qr_menu: {
      eyebrow: '02. Interactive QR Menus',
      title: 'Zero Carb Kuwait — Menu Concept',
      subtitle: 'App-free smartphone menus with instant category filtering, macro counts, and clear KD pricing.',
      image: '/src/assets/images/zero_carb_keto_pizza_1793177804222.jpg',
      alt: 'Interactive digital QR menu showcasing Zero Carb keto chicken-crust pizza',
      specLeft: { label: 'Instant QR Load', detail: 'Opens in mobile browser' },
      specRight: { label: 'Easy Updates', detail: 'Edit prices without reprinting' },
    },
    menu_board: {
      eyebrow: '03. Digital Menu Boards',
      title: boardDaypart === 'morning' ? 'Morning Coffee & Bakery Board' : 'Evening Grill & Combo Board',
      subtitle:
        boardDaypart === 'morning'
          ? 'High-contrast 16:9 morning display calibrated for quick counter queue readability.'
          : '4K widescreen counter board spotlighting signature mains and high-margin items.',
      image: '/src/assets/images/hero_culinary_studio_1793177803164.jpg',
      alt: 'High-resolution 4K digital menu board layout for restaurant counters',
      specLeft: { label: '4K 16:9 Widescreen', detail: 'Smart TV & signage ready' },
      specRight: { label: 'Daypart Layouts', detail: 'Morning & evening menus' },
    },
  };

  const current = showcaseConfig[activeMode];

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#123C2D] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Agency Value Proposition & Standout CTA (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left animate-fade-in-up">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D7E6DD]">
              <span className="h-px w-8 bg-white/60" aria-hidden="true" />
              <span>Restaurant Rescue Studio</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-white text-balance">
              Websites, Digital Menus &amp; Menu Boards for{' '}
              <span className="font-editorial italic font-normal text-[#DCEAE2]">
                Restaurants &amp; Cafés.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/85 max-w-xl leading-relaxed font-normal">
              Restaurant Rescue helps food businesses replace slow PDFs and outdated websites with crisp, mobile-ready digital experiences. Request a working preview tailored to your venue before committing to anything.
            </p>

            {/* Primary CTA & Secondary Navigation Action */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onGetPreview}
                className="px-7 py-4 min-h-[48px] rounded-lg bg-white hover:bg-[#EBF2EE] text-[#123C2D] font-bold text-sm tracking-tight shadow-md transition-colors flex items-center gap-2.5 cursor-pointer group"
              >
                <span>Get a Free Preview</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="px-6 py-4 min-h-[48px] rounded-lg bg-transparent hover:bg-white/10 text-white font-semibold text-sm transition-colors border border-white/25 flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Our Work</span>
                <ChevronRight className="w-4 h-4 text-white/80" />
              </button>
            </div>
          </div>

          {/* Right Column: Clean Interactive Deliverable Switcher (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="bg-white text-[#111A16] rounded-2xl p-5 border border-white/15 shadow-xl space-y-4 text-left">
              {/* Deliverable Switcher Tabs */}
              <div className="grid grid-cols-3 gap-1 bg-[#F6F9F7] p-1 rounded-lg border border-[#123C2D]/10">
                <button
                  type="button"
                  onClick={() => setActiveMode('website')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeMode === 'website'
                      ? 'bg-[#123C2D] text-white'
                      : 'text-[#475750] hover:text-[#123C2D]'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span>Website</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMode('qr_menu')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeMode === 'qr_menu'
                      ? 'bg-[#123C2D] text-white'
                      : 'text-[#475750] hover:text-[#123C2D]'
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5 shrink-0" />
                  <span>QR Menu</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMode('menu_board')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeMode === 'menu_board'
                      ? 'bg-[#123C2D] text-white'
                      : 'text-[#475750] hover:text-[#123C2D]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5 shrink-0" />
                  <span>Menu Board</span>
                </button>
              </div>

              {/* Deliverable Photo Frame with Fallback */}
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0B261C] border border-[#123C2D]/10 group">
                {!imgFailed[activeMode] ? (
                  <img
                    src={resolveAssetUrl(current.image)}
                    alt={current.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed((prev) => ({ ...prev, [activeMode]: true }))}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/80 p-4 text-center">
                    <Utensils className="w-8 h-8 mb-2" />
                    <span className="text-xs font-semibold">{current.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                {/* Morning / Evening Toggle when Menu Board is active */}
                {activeMode === 'menu_board' && (
                  <div className="absolute top-3 right-3 flex items-center bg-[#0B261C]/90 p-1 rounded-lg border border-white/20">
                    <button
                      type="button"
                      onClick={() => setBoardDaypart('morning')}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                        boardDaypart === 'morning'
                          ? 'bg-white text-[#123C2D]'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      <Sun className="w-3 h-3" />
                      <span>AM</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBoardDaypart('evening')}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                        boardDaypart === 'evening'
                          ? 'bg-white text-[#123C2D]'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      <Moon className="w-3 h-3" />
                      <span>PM</span>
                    </button>
                  </div>
                )}

                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <span className="text-[11px] font-semibold text-[#DCEAE2] block">
                    {current.eyebrow}
                  </span>
                  <h2 className="text-base font-bold text-white mt-0.5 leading-snug">
                    {current.title}
                  </h2>
                  <p className="text-xs text-white/85 mt-0.5 line-clamp-2 leading-relaxed">
                    {current.subtitle}
                  </p>
                </div>
              </div>

              {/* Clean 2-Cell Deliverable Specs */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#F6F9F7] border border-[#123C2D]/10">
                  <span className="text-[#123C2D] font-bold block">{current.specLeft.label}</span>
                  <span className="text-[11px] text-[#475750] block mt-0.5">{current.specLeft.detail}</span>
                </div>
                <div className="p-3 rounded-lg bg-[#F6F9F7] border border-[#123C2D]/10">
                  <span className="text-[#123C2D] font-bold block">{current.specRight.label}</span>
                  <span className="text-[11px] text-[#475750] block mt-0.5">{current.specRight.detail}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Commitments Strip */}
        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div>
            <p className="text-xl sm:text-2xl font-extrabold text-white tracking-tight tabular-nums">
              &lt; 1.2s Load
            </p>
            <p className="text-xs text-white/75 mt-1">
              QR menus open directly in the phone browser with zero app download.
            </p>
          </div>
          <div className="sm:border-l sm:border-white/15 sm:pl-6">
            <p className="text-xl sm:text-2xl font-extrabold text-white tracking-tight tabular-nums">
              0 KD Upfront
            </p>
            <p className="text-xs text-white/75 mt-1">
              Test a custom interactive preview on your phone before paying anything.
            </p>
          </div>
          <div className="sm:border-l sm:border-white/15 sm:pl-6">
            <p className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              English &amp; Arabic
            </p>
            <p className="text-xs text-white/75 mt-1">
              Native bilingual hospitality layouts built for restaurants and cafés.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
