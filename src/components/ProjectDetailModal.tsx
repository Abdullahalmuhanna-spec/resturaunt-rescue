import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, ExternalLink, Utensils } from 'lucide-react';
import { PortfolioProject } from '../types';
import { resolveAssetUrl } from '../lib/assets';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onLaunchDemo?: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onLaunchDemo,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'menu' | 'mobile'>('overview');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveTab('overview');
    setFailedImages({});
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0B261C]/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#123C2D]/20 text-[#111A16] flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#123C2D] text-white flex items-center justify-between shrink-0 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-[#0B261C] px-2.5 py-0.5 rounded border border-white/15">
                {project.category}
              </span>
              {project.isConcept && (
                <span className="text-[11px] font-medium text-[#DCEAE2]">
                  Interactive Case Concept
                </span>
              )}
            </div>
            <h2 id="project-modal-title" className="text-xl sm:text-2xl font-extrabold text-white">
              {project.name} Case Study
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Strip */}
        <div className="bg-[#F6F9F7] px-6 py-2.5 border-b border-[#123C2D]/12 flex items-center gap-2 overflow-x-auto shrink-0">
          {(
            [
              { id: 'overview', label: 'Project Overview' },
              { id: 'features', label: 'Design & Innovations' },
              { id: 'menu', label: 'Menu Architecture' },
              { id: 'mobile', label: 'Mobile Experience' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-4 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#123C2D] text-white shadow-xs'
                  : 'text-[#475750] hover:text-[#123C2D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0B261C]">
              {failedImages['cover'] ? (
                <div className="w-full h-full flex items-center justify-center text-white/40">
                  <Utensils className="w-8 h-8" />
                </div>
              ) : (
                <img
                  src={resolveAssetUrl(project.coverImage)}
                  alt={project.name}
                  onError={() => setFailedImages((prev) => ({ ...prev, cover: true }))}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
              {project.secondaryImages.slice(0, 2).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-[16/10] md:aspect-auto md:h-full rounded-xl overflow-hidden bg-[#0B261C]"
                >
                  {failedImages[`sec-${i}`] ? (
                    <div className="w-full h-full flex items-center justify-center text-white/40">
                      <Utensils className="w-6 h-6" />
                    </div>
                  ) : (
                    <img
                      src={resolveAssetUrl(img)}
                      alt={`${project.name} view ${i + 1}`}
                      onError={() => setFailedImages((prev) => ({ ...prev, [`sec-${i}`]: true }))}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#123C2D]">{project.tagline}</h3>
                <p className="mt-2 text-sm text-[#475750] leading-relaxed font-normal">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#123C2D]/12">
                <div className="p-3.5 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/12">
                  <span className="text-[10px] font-bold text-[#123C2D] uppercase block">
                    Client Type
                  </span>
                  <span className="text-xs font-bold text-[#111A16]">{project.category}</span>
                </div>
                <div className="p-3.5 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/12">
                  <span className="text-[10px] font-bold text-[#123C2D] uppercase block">
                    Platform
                  </span>
                  <span className="text-xs font-bold text-[#111A16]">QR Digital Web App</span>
                </div>
                <div className="p-3.5 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/12">
                  <span className="text-[10px] font-bold text-[#123C2D] uppercase block">
                    Studio Output
                  </span>
                  <span className="text-xs font-bold text-[#111A16]">Bespoke Architecture</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-4">
              <h3 className="text-lg font-extrabold text-[#123C2D]">
                Design &amp; Technical Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.designFeatures.map((feat, i) => (
                  <div
                    key={i}
                    className="p-4 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/12 space-y-1.5"
                  >
                    <h4 className="text-sm font-bold text-[#111A16] flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#123C2D] shrink-0" />
                      <span>{feat.title}</span>
                    </h4>
                    <p className="text-xs text-[#475750] leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'menu' && (
            <div className="space-y-4">
              <h3 className="text-lg font-extrabold text-[#123C2D]">
                Menu Layout &amp; Signature Highlights
              </h3>
              <p className="text-xs text-[#475750]">
                Engineered for quick visual browsing, fast smartphone loading, and high-margin item clarity:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.menuDesignHighlights.map((dish, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/12 text-xs font-semibold text-[#111A16] flex items-center gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#123C2D] shrink-0" />
                    <span>{dish}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'mobile' && (
            <div className="space-y-4">
              <h3 className="text-lg font-extrabold text-[#123C2D]">
                Mobile Ordering &amp; QR Experience
              </h3>
              <p className="text-xs sm:text-sm text-[#475750] leading-relaxed font-normal">
                {project.mobileExperienceNotes}
              </p>
              <div className="grid grid-cols-3 gap-3 text-center text-xs">
                <div className="p-3.5 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/12">
                  <span className="font-bold text-[#123C2D] block">Instant QR Open</span>
                  <span className="text-[11px] text-[#475750]">Mobile-optimized UI</span>
                </div>
                <div className="p-3.5 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/12">
                  <span className="font-bold text-[#123C2D] block">Touch Friendly</span>
                  <span className="text-[11px] text-[#475750]">Clear tap targets</span>
                </div>
                <div className="p-3.5 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/12">
                  <span className="font-bold text-[#123C2D] block">Zero Install</span>
                  <span className="text-[11px] text-[#475750]">Native browser</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-5 bg-[#F6F9F7] border-t border-[#123C2D]/12 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-[#475750] text-left">
            Want a similar digital experience designed for your restaurant?
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
            {project.id === 'zerocarb' && onLaunchDemo && (
              <button
                type="button"
                onClick={onLaunchDemo}
                className="py-2.5 px-4 rounded-lg bg-white border border-[#123C2D]/25 text-[#123C2D] text-xs font-bold hover:bg-[#EBF2EE] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Open Interactive Menu</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                document.getElementById('preview-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-2.5 px-5 rounded-lg bg-[#123C2D] text-white text-xs font-bold hover:bg-[#0B261C] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Get a Free Preview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
