import React, { useState, useEffect } from 'react';
import { X, Dumbbell, ShoppingBag, Plus, Minus, ImageOff, CheckCircle2, AlertTriangle } from 'lucide-react';
import { ZeroCarbMenuItem } from '../../data/zeroCarbMenuData';

interface ZeroCarbModalProps {
  item: ZeroCarbMenuItem;
  onClose: () => void;
  onAddToCart: (item: ZeroCarbMenuItem, quantity: number, options?: { [key: string]: string }) => void;
}

export const ZeroCarbModal: React.FC<ZeroCarbModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [customizations, setCustomizations] = useState<{ [key: string]: string }>({});
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    const initial: { [key: string]: string } = {};
    if (item.customizations) {
      item.customizations.forEach((c) => {
        if (c.options.length > 0) {
          initial[c.id] = c.options[0].label;
        }
      });
    }
    setCustomizations(initial);
  }, [item]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const macros = item.macros;
  const totalMacroGrams = macros ? macros.protein + macros.carbs + macros.fat || 1 : 1;
  const proteinPercent = macros ? Math.round((macros.protein / totalMacroGrams) * 100) : 0;
  const carbsPercent = macros ? Math.round((macros.carbs / totalMacroGrams) * 100) : 0;
  const fatPercent = macros ? Math.round((macros.fat / totalMacroGrams) * 100) : 0;

  let extraCost = 0;
  if (item.customizations) {
    item.customizations.forEach((c) => {
      const chosen = customizations[c.id];
      const match = c.options.find((opt) => opt.label === chosen);
      if (match?.extraPriceKD) {
        extraCost += match.extraPriceKD;
      }
    });
  }

  const unitPriceKD = item.priceKD !== null ? item.priceKD + extraCost : null;
  const totalPriceKD = unitPriceKD !== null ? unitPriceKD * quantity : null;
  const displayImage = item.highResImage || item.image;
  const hasValidImage = Boolean(displayImage) && !imgError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-[#FFFFFF] border border-[#1A1D20]/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Section: 1:1 Square Photo + Core Item Summary */}
        <div className="relative bg-[#FAF9F5] border-b border-[#1A1D20]/10 p-5 sm:p-6">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white hover:bg-[#F0EEE9] text-[#18181B] border border-[#1A1D20]/10 shadow-xs transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            {/* Uniform 1:1 Aspect Square Image */}
            <div className="sm:col-span-5">
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#F4F4F0] border border-[#1A1D20]/10 shadow-xs">
                {hasValidImage && displayImage ? (
                  <img
                    src={displayImage}
                    alt={item.nameEn}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-white">
                    <div className="w-12 h-12 rounded-xl bg-[#18181B]/5 flex items-center justify-center mb-2 text-[#71717A]">
                      <ImageOff className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#18181B]">
                      Photo unavailable
                    </span>
                    <span className="text-[11px] text-[#71717A] mt-0.5">
                      No duplicate photo assigned
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Dish Header Info */}
            <div className="sm:col-span-7 space-y-2.5 pr-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-white bg-[#EA580C] px-2.5 py-0.5 rounded-md">
                  {item.categoryLabel}
                </span>
                {item.verificationStatus === 'verified' ? (
                  <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Verified Photo</span>
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Photo Missing</span>
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#18181B] leading-tight">
                  {item.nameEn}
                </h2>
                <span className="text-sm text-[#71717A] block font-medium mt-0.5" dir="rtl">
                  {item.nameAr}
                </span>
              </div>

              <div className="inline-flex items-baseline gap-1.5 px-3 py-1.5 rounded-xl bg-[#18181B] text-white">
                {unitPriceKD !== null ? (
                  <>
                    <span className="text-xl font-black tabular-nums">{unitPriceKD.toFixed(3)}</span>
                    <span className="text-xs font-bold text-[#EA580C]">KD</span>
                  </>
                ) : (
                  <span className="text-sm font-bold text-[#EA580C]">Price by size / selection</span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {/* Nutritional Macro Breakdown Card (Only shown if published) */}
          {macros ? (
            <div className="bg-[#FAF9F5] border border-[#1A1D20]/10 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Dumbbell className="w-4 h-4 text-[#EA580C]" />
                  <span className="text-xs font-bold text-[#18181B]">Nutritional Breakdown (Per Serving)</span>
                </div>
                <span className="text-xs font-semibold text-[#71717A]">
                  {macros.calories} kcal
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-2.5 bg-white rounded-lg border border-[#EA580C]/30 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-[#EA580C] block">Protein</span>
                  <span className="text-lg font-black text-[#EA580C] tabular-nums">{macros.protein}g</span>
                  <span className="text-[9px] text-[#71717A] block">{proteinPercent}% of macros</span>
                </div>

                <div className="p-2.5 bg-white rounded-lg border border-[#1A1D20]/10 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-[#71717A] block">Carbs</span>
                  <span className="text-lg font-black text-[#18181B] tabular-nums">{macros.carbs}g</span>
                  <span className="text-[9px] text-[#71717A] block">{carbsPercent}% of macros</span>
                </div>

                <div className="p-2.5 bg-white rounded-lg border border-[#1A1D20]/10 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-[#71717A] block">Fat</span>
                  <span className="text-lg font-black text-[#18181B] tabular-nums">{macros.fat}g</span>
                  <span className="text-[9px] text-[#71717A] block">{fatPercent}% of macros</span>
                </div>
              </div>

              <div className="w-full bg-[#E4E4E7] h-2 rounded-full overflow-hidden flex">
                <div style={{ width: `${proteinPercent}%` }} className="bg-[#EA580C] h-full" />
                <div style={{ width: `${carbsPercent}%` }} className="bg-[#A1A1AA] h-full" />
                <div style={{ width: `${fatPercent}%` }} className="bg-[#27272A] h-full" />
              </div>
            </div>
          ) : (
            <div className="bg-[#FAF9F5] border border-[#1A1D20]/10 rounded-xl p-4 text-xs text-[#52525B]">
              Nutrition counts are not published by Zero Carb for this item on their official menu listing.
            </div>
          )}

          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#71717A] mb-2">
                Menu Tags
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#EA580C]/10 text-[#EA580C] border border-[#EA580C]/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Image & Data Verification Record */}
          <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#1A1D20]/10 space-y-1.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-bold text-[#18181B]">
                {item.verificationStatus === 'verified' ? (
                  <span className="text-emerald-700">✓ Verified Unique Dish Image ({item.imageSource})</span>
                ) : (
                  <span className="text-red-700">✕ Missing Unique Photo ({item.imageSource})</span>
                )}
              </span>
              <span className="text-[10px] text-[#71717A] font-mono">
                ID #{item.talabatId}
              </span>
            </div>
            {item.auditNotes && (
              <p className="text-[11px] text-[#52525B] leading-relaxed">{item.auditNotes}</p>
            )}
          </div>

          {/* Customization Options */}
          {item.customizations && item.customizations.length > 0 && (
            <div className="space-y-4 pt-2 border-t border-[#1A1D20]/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                Customize Your Order
              </h4>
              {item.customizations.map((cust) => (
                <div key={cust.id} className="space-y-1.5">
                  <span className="text-xs font-bold text-[#18181B] block">{cust.name}</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {cust.options.map((opt) => {
                      const isSelected = customizations[cust.id] === opt.label;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setCustomizations({ ...customizations, [cust.id]: opt.label })}
                          className={`p-2.5 rounded-xl text-xs font-semibold border text-left transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-[#18181B] text-white border-[#18181B]'
                              : 'bg-[#FAF9F5] text-[#232322] border-[#1A1D20]/10 hover:border-[#EA580C]/50'
                          }`}
                        >
                          <span className="truncate">{opt.label}</span>
                          {opt.extraPriceKD ? (
                            <span className={`text-[10px] ml-1 shrink-0 ${isSelected ? 'text-[#EA580C]' : 'text-[#71717A]'}`}>
                              +{opt.extraPriceKD.toFixed(3)}
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Action Footer */}
        <div className="p-5 border-t border-[#1A1D20]/10 bg-[#FAF9F5] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center justify-between sm:justify-start gap-3">
            <span className="text-xs font-bold uppercase text-[#71717A]">Quantity</span>
            <div className="flex items-center bg-white border border-[#1A1D20]/15 rounded-xl p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-1.5 rounded-lg hover:bg-[#F0EEE9] text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-black text-[#18181B] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-1.5 rounded-lg hover:bg-[#F0EEE9] text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(item, quantity, customizations)}
            className="flex-1 sm:flex-initial py-3 px-6 rounded-xl bg-[#EA580C] hover:bg-[#D9480F] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              {totalPriceKD !== null
                ? `Add to Tray • ${totalPriceKD.toFixed(3)} KD`
                : 'Add to Tray • By Size'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
