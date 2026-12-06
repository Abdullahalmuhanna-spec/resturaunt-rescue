import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Filter, Search, Award, ImageOff, AlertTriangle } from 'lucide-react';
import { ZERO_CARB_AUDIT_REGISTRY, AUDIT_SUMMARY, ZeroCarbAuditRecord } from '../../data/zeroCarbAuditRegistry';
import { ZeroCarbVerificationStatus } from '../../data/zeroCarbMenuData';

interface ZeroCarbAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ZeroCarbAuditModal: React.FC<ZeroCarbAuditModalProps> = ({ isOpen, onClose }) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | ZeroCarbVerificationStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const categories = ['all', ...Array.from(new Set(ZERO_CARB_AUDIT_REGISTRY.map((r) => r.category)))];

  const filtered = ZERO_CARB_AUDIT_REGISTRY.filter((rec) => {
    if (filterCategory !== 'all' && rec.category !== filterCategory) return false;
    if (filterStatus !== 'all' && rec.status !== filterStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = rec.name.toLowerCase().includes(q);
      const matchAr = rec.nameArabic.includes(q);
      const matchCat = rec.category.toLowerCase().includes(q);
      const matchNotes = rec.auditNotes.toLowerCase().includes(q);
      if (!matchName && !matchAr && !matchCat && !matchNotes) return false;
    }
    return true;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#1A1D20]/15 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl text-left overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#18181B] text-white px-6 py-5 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EA580C]/20 border border-[#EA580C]/40 flex items-center justify-center text-[#EA580C]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base sm:text-lg font-black tracking-tight">
                  Zero Carb Kuwait — Photo &amp; Menu Verification Registry
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  {AUDIT_SUMMARY.verifiedCount} Verified · {AUDIT_SUMMARY.missingCount} Missing
                </span>
              </div>
              <p className="text-xs text-white/70">
                1:1 Dish Photo Verification · Zero Reused Photos · Official Talabat Kuwait Storefront (#604114)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label="Close audit modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Audit Metrics Banner */}
        <div className="bg-[#FAF9F5] border-b border-[#1A1D20]/10 px-6 py-3.5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-[#71717A] block text-[10px] uppercase font-bold">Total Real Items</span>
            <span className="text-base font-black text-[#18181B]">{AUDIT_SUMMARY.totalAudited} Dishes</span>
          </div>
          <div>
            <span className="text-[#71717A] block text-[10px] uppercase font-bold">Unique Verified Photos</span>
            <span className="text-base font-black text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 inline" />
              {AUDIT_SUMMARY.verifiedCount} Verified
            </span>
          </div>
          <div>
            <span className="text-[#71717A] block text-[10px] uppercase font-bold">Duplicate-Byte Unmapped</span>
            <span className="text-base font-black text-red-600 flex items-center gap-1">
              <ImageOff className="w-4 h-4 inline" />
              {AUDIT_SUMMARY.missingCount} Missing
            </span>
          </div>
          <div>
            <span className="text-[#71717A] block text-[10px] uppercase font-bold">Needs Review</span>
            <span className="text-base font-black text-[#18181B]">
              {AUDIT_SUMMARY.needsReviewCount} Items
            </span>
          </div>
        </div>

        {/* Search, Status & Category Filter Controls */}
        <div className="p-4 sm:p-5 border-b border-[#1A1D20]/10 bg-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, Arabic names, categories, or verification notes..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#FAF9F5] border border-[#1A1D20]/15 text-xs text-[#18181B] focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            <Filter className="w-3.5 h-3.5 text-[#71717A] shrink-0" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'all' | ZeroCarbVerificationStatus)}
              aria-label="Filter by verification status"
              className="px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#1A1D20]/15 text-xs font-semibold text-[#18181B] focus:outline-none focus:border-[#EA580C] cursor-pointer"
            >
              <option value="all">All Statuses ({AUDIT_SUMMARY.totalAudited})</option>
              <option value="verified">Verified ({AUDIT_SUMMARY.verifiedCount})</option>
              <option value="needs_review">Needs Review ({AUDIT_SUMMARY.needsReviewCount})</option>
              <option value="missing">Missing Photo ({AUDIT_SUMMARY.missingCount})</option>
            </select>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              aria-label="Filter by category"
              className="px-3 py-2 rounded-xl bg-[#FAF9F5] border border-[#1A1D20]/15 text-xs font-semibold text-[#18181B] focus:outline-none focus:border-[#EA580C] cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === 'all' ? 'All Categories' : c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Audit List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 divide-y divide-[#1A1D20]/10 space-y-4">
          {filtered.map((item: ZeroCarbAuditRecord) => (
            <div key={item.productId} className="pt-4 first:pt-0 flex flex-col sm:flex-row items-start gap-4">
              {/* Uniform 1:1 Aspect Square Photo Thumbnail */}
              <div className="w-20 h-20 aspect-square rounded-xl overflow-hidden shrink-0 border border-[#1A1D20]/15 bg-[#F4F4F0] relative flex items-center justify-center">
                {item.imageReference ? (
                  <img
                    src={item.imageReference}
                    alt={item.name}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#71717A] p-1 text-center">
                    <ImageOff className="w-4 h-4 mb-0.5" />
                    <span className="text-[9px] font-bold uppercase leading-tight">Missing</span>
                  </div>
                )}
              </div>

              {/* Dish Metadata */}
              <div className="flex-1 space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FAF9F5] border border-[#1A1D20]/10 text-[#71717A]">
                    {item.category}
                  </span>
                  {item.status === 'verified' && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700">
                      VERIFIED
                    </span>
                  )}
                  {item.status === 'needs_review' && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700 inline-flex items-center gap-1">
                      <AlertTriangle className="w-2.5 h-2.5" />
                      NEEDS REVIEW
                    </span>
                  )}
                  {item.status === 'missing' && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-50 border border-red-200 text-red-700">
                      MISSING
                    </span>
                  )}
                  <h4 className="text-sm font-bold text-[#18181B]">{item.name}</h4>
                  <span className="text-xs text-[#71717A]" dir="rtl">{item.nameArabic}</span>
                </div>

                <p className="text-xs text-[#52525B] leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 text-[11px] pt-1">
                  <span className="font-bold text-[#EA580C] bg-[#EA580C]/10 px-2 py-0.5 rounded">
                    Price: {item.formattedPriceKD}
                  </span>
                  {item.nutrition ? (
                    <span className="text-[#71717A]">
                      {item.nutrition.calories} kcal · <strong className="text-[#18181B]">{item.nutrition.proteinG}g P</strong> · {item.nutrition.carbsG}g C · {item.nutrition.fatG}g F
                    </span>
                  ) : (
                    <span className="text-[#71717A]">Macros not listed on source</span>
                  )}
                  <span className="text-[10px] text-[#71717A] italic">
                    {item.imageSource}
                  </span>
                </div>

                <div
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-md border mt-1 ${
                    item.status === 'verified'
                      ? 'text-emerald-800 bg-emerald-50 border-emerald-200'
                      : 'text-red-800 bg-red-50 border-red-200'
                  }`}
                >
                  {item.status === 'verified' ? '✓' : '✕'} {item.auditNotes}
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="py-12 text-center text-[#71717A] text-xs">
              No audit records matched your search.
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-[#FAF9F5] border-t border-[#1A1D20]/10 px-6 py-3.5 flex items-center justify-between text-xs text-[#71717A]">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#EA580C]" />
            <span>Showing {filtered.length} of {AUDIT_SUMMARY.totalAudited} audited records</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#18181B] hover:bg-[#EA580C] text-white font-bold text-xs transition-colors cursor-pointer"
          >
            Done Reviewing
          </button>
        </div>
      </div>
    </div>
  );
};
