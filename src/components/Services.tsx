import React, { useState } from 'react';
import { Globe, QrCode, Tv, Palette, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { ServiceType } from '../types';
import { AGENCY_SERVICES } from '../data/agencyData';
import { RevealOnScroll } from './RevealOnScroll';

interface ServicesProps {
  onSelectService: (service: ServiceType) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceType>('restaurant_websites');
  const [detailTab, setDetailTab] = useState<'features' | 'deliverables'>('features');

  const activeService =
    AGENCY_SERVICES.find((s) => s.id === selectedServiceId) || AGENCY_SERVICES[0];

  const getServiceIcon = (id: ServiceType, isActive: boolean) => {
    const colorClass = isActive ? 'text-[#123C2D]' : 'text-white';
    switch (id) {
      case 'restaurant_websites':
        return <Globe className={`w-5 h-5 ${colorClass}`} />;
      case 'digital_menu':
        return <QrCode className={`w-5 h-5 ${colorClass}`} />;
      case 'menu_board':
        return <Tv className={`w-5 h-5 ${colorClass}`} />;
      case 'branding':
        return <Palette className={`w-5 h-5 ${colorClass}`} />;
      default:
        return <Sparkles className={`w-5 h-5 ${colorClass}`} />;
    }
  };

  const detailItems =
    detailTab === 'features' ? activeService.features || [] : activeService.deliverables;

  return (
    <section
      id="services"
      className="py-20 lg:py-24 bg-[#123C2D] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="max-w-3xl mb-12 text-left space-y-3" direction="up">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#DCEAE2]">
            <span className="h-px w-8 bg-white/60" aria-hidden="true" />
            <span>Our Services</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance">
            Built for Every Digital Touchpoint in Your Venue
          </h2>

          <p className="text-base sm:text-lg text-white/80 leading-relaxed">
            Select a service below to explore included capabilities and deliverables. Click Get a Free Preview to pre-fill your request for that service.
          </p>
        </RevealOnScroll>

        {/* Master-Detail Service Explorer */}
        <RevealOnScroll direction="up" delayMs={60}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-left">
            {/* Left Rail: 4 Service Selectors (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              {AGENCY_SERVICES.map((svc, idx) => {
                const isActive = svc.id === activeService.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setSelectedServiceId(svc.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-200 flex items-start gap-4 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#111A16] border-white shadow-lg'
                        : 'bg-[#0B261C]/65 hover:bg-[#0B261C] text-white border-white/15'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isActive ? 'bg-[#EBF2EE]' : 'bg-white/10'
                      }`}
                    >
                      {getServiceIcon(svc.id, isActive)}
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <span
                        className={`text-xs font-semibold block ${
                          isActive ? 'text-[#123C2D]' : 'text-[#DCEAE2]/80'
                        }`}
                      >
                        0{idx + 1}. {svc.badge || 'Service'}
                      </span>
                      <h3
                        className={`text-base font-bold leading-snug ${
                          isActive ? 'text-[#111A16]' : 'text-white'
                        }`}
                      >
                        {svc.title}
                      </h3>
                      <p
                        className={`text-xs line-clamp-2 leading-relaxed ${
                          isActive ? 'text-[#475750]' : 'text-white/75'
                        }`}
                      >
                        {svc.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Panel: Crisp White Inspector (7 cols) */}
            <div className="lg:col-span-7 bg-white text-[#111A16] rounded-2xl p-6 sm:p-9 border border-white/20 shadow-xl flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-start gap-4 pb-4 border-b border-[#123C2D]/10">
                  <div className="w-11 h-11 rounded-xl bg-[#123C2D] text-white flex items-center justify-center shrink-0">
                    {getServiceIcon(activeService.id, false)}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#123C2D] block">
                      {activeService.badge || 'Agency Service'}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111A16] tracking-tight">
                      {activeService.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#475750] leading-relaxed">
                  {activeService.description}
                </p>

                {/* Tab Switcher */}
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1 bg-[#F6F9F7] p-1 rounded-lg border border-[#123C2D]/10">
                    <button
                      type="button"
                      onClick={() => setDetailTab('features')}
                      className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        detailTab === 'features'
                          ? 'bg-[#123C2D] text-white'
                          : 'text-[#475750] hover:text-[#123C2D]'
                      }`}
                    >
                      Capabilities
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailTab('deliverables')}
                      className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        detailTab === 'deliverables'
                          ? 'bg-[#123C2D] text-white'
                          : 'text-[#475750] hover:text-[#123C2D]'
                      }`}
                    >
                      What You Receive
                    </button>
                  </div>

                  <ul className="divide-y divide-[#123C2D]/10 border-t border-b border-[#123C2D]/10">
                    {detailItems.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 py-3">
                        <CheckCircle2 className="w-4 h-4 text-[#123C2D] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-medium text-[#111A16] leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-[#475750]">
                  <strong className="text-[#123C2D] block font-semibold">
                    Zero upfront payment
                  </strong>
                  See a working preview of this service before making any decision.
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService(activeService.id)}
                  className="py-3.5 px-6 min-h-[44px] rounded-lg bg-[#123C2D] hover:bg-[#0B261C] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0 whitespace-nowrap group"
                >
                  <span>Get a Free Preview</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
