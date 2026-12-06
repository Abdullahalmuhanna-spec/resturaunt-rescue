import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, RefreshCw } from 'lucide-react';
import { PreviewRequestPayload, ServiceType } from '../types';
import { submitCustomerRequest } from '../lib/supabase';
import { RevealOnScroll } from './RevealOnScroll';

interface FreePreviewFormProps {
  initialService?: ServiceType;
  onOpenAdminSettings?: () => void;
}

export const FreePreviewForm: React.FC<FreePreviewFormProps> = ({
  initialService = 'digital_menu',
  onOpenAdminSettings,
}) => {
  const [formData, setFormData] = useState<PreviewRequestPayload>({
    full_name: '',
    email: '',
    business_name: '',
    business_type: 'restaurant',
    service_requested: initialService,
    phone: '',
    current_website_or_menu: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRequestId, setSubmittedRequestId] = useState<string | null>(null);
  const [savedToDatabase, setSavedToDatabase] = useState<boolean>(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      service_requested: initialService,
    }));
  }, [initialService]);

  const validateField = (field: 'full_name' | 'email' | 'business_name', value: string): string => {
    const trimmed = value.trim();
    if (field === 'full_name') {
      return trimmed ? '' : 'Please enter your full name';
    }
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
        ? ''
        : 'Please enter a valid email address';
    }
    if (field === 'business_name') {
      return trimmed ? '' : 'Please enter your restaurant or café name';
    }
    return '';
  };

  const validateForm = () => {
    const errs: Record<string, string> = {};
    const nameErr = validateField('full_name', formData.full_name);
    const emailErr = validateField('email', formData.email);
    const bizErr = validateField('business_name', formData.business_name);
    if (nameErr) errs.full_name = nameErr;
    if (emailErr) errs.email = emailErr;
    if (bizErr) errs.business_name = bizErr;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitCustomerRequest(formData);

      if (result.success) {
        setSubmittedRequestId(result.requestId || 'REC-REQ');
        setSavedToDatabase(result.isDatabaseConnected);
      } else {
        setSubmitError(
          result.error ||
            'Failed to save your request. Please check connection settings in the Admin portal.'
        );
      }
    } catch (err: any) {
      setSubmitError(err?.message || 'An unexpected error occurred while submitting.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      full_name: '',
      email: '',
      business_name: '',
      business_type: 'restaurant',
      service_requested: initialService,
      phone: '',
      current_website_or_menu: '',
      notes: '',
    });
    setSubmittedRequestId(null);
    setSavedToDatabase(false);
    setSubmitError(null);
    setErrors({});
  };

  const inputBaseClass =
    'w-full px-3.5 py-2.5 rounded-lg border text-xs text-[#111A16] bg-white focus:outline-none focus:ring-2 transition-colors';

  return (
    <section
      id="preview-form"
      className="py-20 lg:py-24 bg-[#123C2D] text-white border-b border-white/10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-10 space-y-3" direction="up">
          <div className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#DCEAE2]">
            <span className="h-px w-6 bg-white/60" aria-hidden="true" />
            <span>Restaurant Rescue Design Desk</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>0 KD Upfront</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-balance">
            Get a Free Preview
          </h2>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal">
            Share your venue details and current menu. Restaurant Rescue creates a working, mobile-ready concept you can inspect on your own phone before making any decision.
          </p>
        </RevealOnScroll>

        {/* Card Container */}
        <RevealOnScroll direction="up" delayMs={80}>
          <div className="bg-white rounded-2xl p-6 sm:p-10 text-[#111A16] shadow-2xl border border-white/20 text-left">
            {submittedRequestId ? (
              <div className="text-center py-6 space-y-6">
                <div className="w-14 h-14 rounded-xl bg-[#123C2D] text-white flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#123C2D] block mb-1">
                    Preview Request Confirmed
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#111A16]">
                    Thank You, {formData.full_name}
                  </h3>
                  <p className="text-xs text-[#475750] mt-1">
                    Reference ID:{' '}
                    <span className="font-mono font-bold text-[#123C2D]">{submittedRequestId}</span>
                  </p>
                </div>

                <div className="p-5 bg-[#F6F9F7] rounded-xl border border-[#123C2D]/15 max-w-md mx-auto text-xs text-[#111A16]/85 text-left space-y-1.5">
                  <p>
                    <strong>Venue:</strong> {formData.business_name} ({formData.business_type})
                  </p>
                  <p>
                    <strong>Requested Discipline:</strong>{' '}
                    {formData.service_requested.replace('_', ' ')}
                  </p>
                  <p>
                    <strong>Contact Email:</strong> {formData.email}
                  </p>
                  <p className="pt-2 text-[11px] text-[#123C2D] font-semibold border-t border-[#123C2D]/10">
                    {savedToDatabase
                      ? 'Saved directly to the Restaurant Rescue Supabase studio database.'
                      : 'Saved to the browser studio queue (connect a Supabase Public Anon Key in Admin Settings to sync remotely).'}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 rounded-lg bg-[#123C2D] hover:bg-[#0B261C] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                  {!savedToDatabase && onOpenAdminSettings && (
                    <button
                      type="button"
                      onClick={onOpenAdminSettings}
                      className="px-5 py-3 rounded-lg bg-[#F6F9F7] hover:bg-[#EBF2EE] border border-[#123C2D]/20 text-[#123C2D] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Open Admin Queue
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {submitError && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Submission Notice</p>
                        <p className="mt-0.5">{submitError}</p>
                      </div>
                    </div>
                    {onOpenAdminSettings && (
                      <button
                        type="button"
                        onClick={onOpenAdminSettings}
                        className="text-xs font-bold underline text-red-900 shrink-0 cursor-pointer"
                      >
                        Settings
                      </button>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="preview-full-name" className="text-xs font-bold text-[#123C2D]">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="preview-full-name"
                      type="text"
                      value={formData.full_name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData({ ...formData, full_name: val });
                        if (errors.full_name) {
                          setErrors({ ...errors, full_name: validateField('full_name', val) });
                        }
                      }}
                      onBlur={(e) => {
                        const err = validateField('full_name', e.target.value);
                        setErrors((prev) => ({ ...prev, full_name: err }));
                      }}
                      placeholder="Enter your full name"
                      className={`${inputBaseClass} ${
                        errors.full_name
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-[#123C2D]/20 focus:ring-[#123C2D]/20 focus:border-[#123C2D]'
                      }`}
                    />
                    {errors.full_name && (
                      <p className="text-[11px] text-red-600 font-medium">{errors.full_name}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label htmlFor="preview-email" className="text-xs font-bold text-[#123C2D]">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="preview-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData({ ...formData, email: val });
                        if (errors.email) {
                          setErrors({ ...errors, email: validateField('email', val) });
                        }
                      }}
                      onBlur={(e) => {
                        const err = validateField('email', e.target.value);
                        setErrors((prev) => ({ ...prev, email: err }));
                      }}
                      placeholder="you@yourrestaurant.com"
                      className={`${inputBaseClass} ${
                        errors.email
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-[#123C2D]/20 focus:ring-[#123C2D]/20 focus:border-[#123C2D]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-600 font-medium">{errors.email}</p>
                    )}
                  </div>

                  {/* Restaurant / Café Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="preview-business-name" className="text-xs font-bold text-[#123C2D]">
                      Restaurant or Café Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="preview-business-name"
                      type="text"
                      value={formData.business_name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData({ ...formData, business_name: val });
                        if (errors.business_name) {
                          setErrors({
                            ...errors,
                            business_name: validateField('business_name', val),
                          });
                        }
                      }}
                      onBlur={(e) => {
                        const err = validateField('business_name', e.target.value);
                        setErrors((prev) => ({ ...prev, business_name: err }));
                      }}
                      placeholder="e.g. Olive Branch Bistro, Coastal Roasters"
                      className={`${inputBaseClass} ${
                        errors.business_name
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-[#123C2D]/20 focus:ring-[#123C2D]/20 focus:border-[#123C2D]'
                      }`}
                    />
                    {errors.business_name && (
                      <p className="text-[11px] text-red-600 font-medium">{errors.business_name}</p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label htmlFor="preview-phone" className="text-xs font-bold text-[#123C2D]">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="preview-phone"
                      type="tel"
                      value={formData.phone || ''}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+965 XXXX XXXX"
                      className={`${inputBaseClass} border-[#123C2D]/20 focus:ring-[#123C2D]/20 focus:border-[#123C2D]`}
                    />
                  </div>

                  {/* Business Type */}
                  <div className="space-y-1.5">
                    <label htmlFor="preview-business-type" className="text-xs font-bold text-[#123C2D]">
                      Establishment Type
                    </label>
                    <select
                      id="preview-business-type"
                      value={formData.business_type}
                      onChange={(e) => setFormData({ ...formData, business_type: e.target.value })}
                      className={`${inputBaseClass} border-[#123C2D]/20 focus:ring-[#123C2D]/20 focus:border-[#123C2D]`}
                    >
                      <option value="restaurant">Casual or Fine Dining Restaurant</option>
                      <option value="cafe">Café or Specialty Coffee Shop</option>
                      <option value="bakery">Bakery or Pastry Shop</option>
                      <option value="fast_casual">Fast Casual / Burger / Pizzeria</option>
                      <option value="food_truck">Food Truck or Pop-Up</option>
                    </select>
                  </div>

                  {/* Service Requested */}
                  <div className="space-y-1.5">
                    <label htmlFor="preview-service" className="text-xs font-bold text-[#123C2D]">
                      Primary Service of Interest
                    </label>
                    <select
                      id="preview-service"
                      value={formData.service_requested}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          service_requested: e.target.value as ServiceType,
                        })
                      }
                      className={`${inputBaseClass} border-[#123C2D]/20 focus:ring-[#123C2D]/20 focus:border-[#123C2D]`}
                    >
                      <option value="restaurant_websites">Restaurant &amp; Café Websites</option>
                      <option value="digital_menu">Interactive Digital Menus &amp; QR Codes</option>
                      <option value="menu_board">Digital Menu Boards (4K Displays)</option>
                      <option value="branding">Hospitality Branding &amp; Packaging</option>
                    </select>
                  </div>
                </div>

                {/* Current Website or Instagram link */}
                <div className="space-y-1.5">
                  <label htmlFor="preview-current-link" className="text-xs font-bold text-[#123C2D]">
                    Current Website or Instagram Link (Optional)
                  </label>
                  <input
                    id="preview-current-link"
                    type="text"
                    value={formData.current_website_or_menu || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, current_website_or_menu: e.target.value })
                    }
                    placeholder="https://instagram.com/yourcafe or your current site"
                    className={`${inputBaseClass} border-[#123C2D]/20 focus:ring-[#123C2D]/20 focus:border-[#123C2D]`}
                  />
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label htmlFor="preview-notes" className="text-xs font-bold text-[#123C2D]">
                    Notes or Goals for Your Project (Optional)
                  </label>
                  <textarea
                    id="preview-notes"
                    rows={3}
                    value={formData.notes || ''}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Tell us what you want to upgrade across your website, QR menu, or counter displays..."
                    className={`${inputBaseClass} border-[#123C2D]/20 focus:ring-[#123C2D]/20 focus:border-[#123C2D]`}
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-lg bg-[#123C2D] hover:bg-[#0B261C] disabled:opacity-50 text-white font-bold text-sm tracking-tight shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Submitting Request to Studio...</span>
                      </>
                    ) : (
                      <>
                        <span>Get a Free Preview</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
