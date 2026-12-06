import React, { useState, useEffect } from 'react';
import { Plus, Info, ImageOff, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';
import { ZeroCarbMenuItem } from '../../data/zeroCarbMenuData';

interface ZeroCarbCardProps {
  item: ZeroCarbMenuItem;
  onOpenDetails: (item: ZeroCarbMenuItem) => void;
  onQuickAdd: (item: ZeroCarbMenuItem) => void;
}

export const ZeroCarbCard: React.FC<ZeroCarbCardProps> = ({
  item,
  onOpenDetails,
  onQuickAdd,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [item.image]);

  const hasValidImage = Boolean(item.image) && !imgError;

  return (
    <article className="group bg-[#FFFFFF] rounded-2xl border border-[#1A1D20]/10 overflow-hidden hover:border-[#EA580C]/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full">
      <div className="flex flex-col flex-1">
        {/* Strict 1:1 Square Food Photography Container */}
        <div
          onClick={() => onOpenDetails(item)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenDetails(item);
            }
          }}
          className="relative aspect-square w-full overflow-hidden bg-[#F4F4F0] cursor-pointer"
        >
          {hasValidImage && item.image ? (
            <img
              src={item.image}
              alt={item.nameEn}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#FAF9F5] border-b border-[#1A1D20]/8 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#18181B]/5 border border-[#1A1D20]/10 flex items-center justify-center mb-2.5 text-[#71717A]">
                <ImageOff className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-[#18181B] uppercase tracking-wider">
                Photo unavailable
              </span>
              <span className="text-[11px] text-[#71717A] mt-1 max-w-[200px] line-clamp-2">
                {item.nameEn}
              </span>
            </div>
          )}

          {/* Bottom readability scrim when image exists */}
          {hasValidImage && (
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none" />
          )}

          {/* Top Left Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
            {item.verificationStatus === 'verified' && (
              <span className="px-2 py-0.5 rounded-md bg-emerald-700/90 backdrop-blur-xs text-white text-[10px] font-semibold tracking-wide shadow-xs inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>Verified Photo</span>
              </span>
            )}
            {item.verificationStatus === 'needs_review' && (
              <span className="px-2 py-0.5 rounded-md bg-amber-600/90 text-white text-[10px] font-bold uppercase tracking-wider shadow-xs inline-flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                <span>Needs Review</span>
              </span>
            )}
            {item.verificationStatus === 'missing' && (
              <span className="px-2 py-0.5 rounded-md bg-red-700/90 text-white text-[10px] font-bold uppercase tracking-wider shadow-xs inline-flex items-center gap-1">
                <ImageOff className="w-3 h-3" />
                <span>Missing Photo</span>
              </span>
            )}

            {item.isSignature && (
              <span className="px-2.5 py-0.5 rounded-md bg-[#18181B] text-[#FAF9F5] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                Signature Crust
              </span>
            )}
            {!item.isSignature && item.isNewFeatured && (
              <span className="px-2.5 py-0.5 rounded-md bg-[#EA580C] text-white text-[10px] font-bold uppercase tracking-wider shadow-xs inline-flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                <span>New</span>
              </span>
            )}
            {!item.isSignature && !item.isNewFeatured && item.isPopular && (
              <span className="px-2.5 py-0.5 rounded-md bg-[#18181B]/85 backdrop-blur-xs text-white text-[10px] font-semibold tracking-wider">
                Popular
              </span>
            )}
          </div>

          {/* Category Pill */}
          <div className="absolute bottom-3 left-3">
            <span className="px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-xs text-[11px] font-medium text-white">
              {item.categoryLabel}
            </span>
          </div>

          {/* Price Tag in Kuwaiti Dinars */}
          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-[#FFFFFF]/95 backdrop-blur-xs border border-[#1A1D20]/10 text-right shadow-xs">
            {item.priceKD !== null ? (
              <>
                <span className="text-sm font-extrabold text-[#18181B] tabular-nums">
                  {item.priceKD.toFixed(3)}
                </span>
                <span className="text-[10px] font-bold text-[#EA580C] ml-1">KD</span>
              </>
            ) : (
              <span className="text-[11px] font-bold text-[#18181B]">Price by size</span>
            )}
          </div>
        </div>

        {/* Content Details */}
        <div className="p-5 space-y-3 text-left flex-1 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[#18181B] group-hover:text-[#EA580C] transition-colors leading-snug line-clamp-2">
                  {item.nameEn}
                </h3>
                <span className="text-xs text-[#71717A] font-medium block pt-0.5 truncate" dir="rtl">
                  {item.nameAr}
                </span>
              </div>
              <span className="shrink-0 text-xs font-extrabold text-[#18181B] tabular-nums pt-0.5">
                {item.priceKD !== null ? `${item.priceKD.toFixed(3)} KD` : 'On selection'}
              </span>
            </div>

            <p className="text-xs text-[#52525B] leading-relaxed line-clamp-2">
              {item.description}
            </p>
          </div>

          {/* Macro Breakdown Strip (Shown strictly when published in official source) */}
          <div className="pt-2.5 border-t border-[#1A1D20]/8">
            {item.macros ? (
              <div className="grid grid-cols-4 gap-1.5 text-center">
                <div className="bg-[#FAF9F5] p-1.5 rounded-lg border border-[#1A1D20]/6">
                  <span className="text-[9px] text-[#71717A] block font-semibold uppercase">Calories</span>
                  <span className="text-xs font-bold text-[#18181B] tabular-nums">{item.macros.calories}</span>
                </div>
                <div className="bg-[#FAF9F5] p-1.5 rounded-lg border border-[#EA580C]/25">
                  <span className="text-[9px] text-[#EA580C] block font-bold uppercase">Protein</span>
                  <span className="text-xs font-black text-[#EA580C] tabular-nums">{item.macros.protein}g</span>
                </div>
                <div className="bg-[#FAF9F5] p-1.5 rounded-lg border border-[#1A1D20]/6">
                  <span className="text-[9px] text-[#71717A] block font-semibold uppercase">Carbs</span>
                  <span className="text-xs font-bold text-[#18181B] tabular-nums">{item.macros.carbs}g</span>
                </div>
                <div className="bg-[#FAF9F5] p-1.5 rounded-lg border border-[#1A1D20]/6">
                  <span className="text-[9px] text-[#71717A] block font-semibold uppercase">Fat</span>
                  <span className="text-xs font-bold text-[#18181B] tabular-nums">{item.macros.fat}g</span>
                </div>
              </div>
            ) : (
              <div className="bg-[#FAF9F5] px-3 py-2 rounded-lg border border-[#1A1D20]/6 text-[11px] text-[#71717A] flex items-center justify-between">
                <span>Official Talabat listing</span>
                <span className="font-semibold text-[#52525B]">
                  {item.isPriceOnSelection ? 'Select size / options' : 'Macros not listed'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-5 pt-0 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenDetails(item)}
          className="flex-1 py-2.5 px-3 rounded-xl bg-[#FAF9F5] hover:bg-[#F0EEE9] text-[#18181B] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 border border-[#1A1D20]/10 cursor-pointer"
        >
          <Info className="w-3.5 h-3.5 text-[#71717A]" />
          <span>View Details</span>
        </button>

        <button
          type="button"
          onClick={() => onQuickAdd(item)}
          className="py-2.5 px-4 rounded-xl bg-[#18181B] hover:bg-[#EA580C] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1 shadow-xs cursor-pointer group/btn"
          title="Add to tray"
        >
          <Plus className="w-4 h-4 text-[#EA580C] group-hover/btn:text-white transition-colors" />
          <span>Add</span>
        </button>
      </div>
    </article>
  );
};
