import React, { useState } from 'react';
import { Mail, Clock, Check, ChevronDown, Send, MapPin, AlertCircle, RefreshCw } from 'lucide-react';
import { AGENCY_FAQS } from '../data/agencyData';
import { submitCustomerRequest } from '../lib/supabase';
import { RevealOnScroll } from './RevealOnScroll';

export const FAQContactSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactBusiness, setContactBusiness] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [isSent, setIsSent] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendError(null);

    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setSendError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setSendError('Please enter a valid email address.');
      return;
    }

    setIsSending(true);
    try {
      const result = await submitCustomerRequest({
        full_name: contactName.trim(),
        email: contactEmail.trim(),
        business_name: contactBusiness.trim() || 'General Contact Inquiry',
        business_type: 'contact_inquiry',
        service_requested: 'restaurant_websites',
        notes: contactMessage.trim(),
      });

      if (result.success) {
        setReferenceId(result.requestId || null);
        setIsSent(true);
      } else {
        setSendError(result.error || 'Could not deliver your inquiry. Please try again.');
      }
    } catch (err: any) {
      setSendError(err?.message || 'Unexpected error sending inquiry.');
    } finally {
      setIsSending(false);
    }
  };

  const handleResetContact = () => {
    setContactName('');
    setContactEmail('');
    setContactBusiness('');
    setContactMessage('');
    setSendError(null);
    setReferenceId(null);
    setIsSent(false);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-24 bg-white text-[#111A16] border-b border-[#123C2D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* FAQ Column (7 cols) */}
          <RevealOnScroll className="lg:col-span-7 space-y-6 text-left" direction="up">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#123C2D]">
              <span className="h-px w-8 bg-[#123C2D]" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111A16] tracking-tight text-balance">
              Everything You Need to Know
            </h2>

            <p className="text-sm sm:text-base text-[#475750] leading-relaxed font-normal">
              Clear answers for restaurant owners, café operators, and hospitality teams across Kuwait.
            </p>

            <div className="space-y-3 pt-2">
              {AGENCY_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`bg-white rounded-xl border overflow-hidden transition-colors duration-200 ${
                      isOpen ? 'border-[#123C2D] shadow-sm' : 'border-[#123C2D]/15'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-5 text-left font-bold text-sm sm:text-base text-[#111A16] flex items-center justify-between gap-4 cursor-pointer hover:text-[#123C2D]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#123C2D] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-3 text-xs sm:text-sm text-[#475750] leading-relaxed font-normal border-t border-[#123C2D]/10">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>

          {/* Direct Studio Desk Contact Column (5 cols) */}
          <RevealOnScroll className="lg:col-span-5 space-y-6 text-left" direction="up" delayMs={80}>
            <div className="bg-[#F6F9F7] rounded-2xl p-7 sm:p-8 border border-[#123C2D]/15 shadow-sm space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#123C2D] uppercase tracking-[0.14em] mb-2">
                  <span className="h-px w-5 bg-[#123C2D]" aria-hidden="true" />
                  <span>Direct Studio Desk</span>
                </div>
                <h3 className="text-2xl font-extrabold text-[#111A16] tracking-tight">
                  Contact Restaurant Rescue
                </h3>
                <p className="text-xs text-[#475750] mt-1 leading-relaxed font-normal">
                  Questions about bilingual menus, digital boards, or custom projects? Send a direct note to our studio.
                </p>
              </div>

              {/* Studio Coordinates */}
              <div className="space-y-2.5 text-xs text-[#111A16]/85">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#123C2D]/10">
                  <Mail className="w-4 h-4 text-[#123C2D] shrink-0" />
                  <span className="font-semibold text-[#111A16]">
                    amuhanna987@gmail.com
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#123C2D]/10">
                  <MapPin className="w-4 h-4 text-[#123C2D] shrink-0" />
                  <span>Kuwait &amp; GCC Hospitality Digital Studio</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#123C2D]/10">
                  <Clock className="w-4 h-4 text-[#123C2D] shrink-0" />
                  <span>Preview Delivery: 2–3 Business Days</span>
                </div>
              </div>

              {/* Direct Contact Form or Clean Confirmation */}
              {isSent ? (
                <div className="p-6 rounded-xl bg-white border border-[#123C2D]/15 text-center space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-[#123C2D] text-white flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-extrabold text-[#111A16]">
                      Inquiry Received, {contactName}
                    </h4>
                    <p className="text-xs text-[#475750] leading-relaxed">
                      Recorded in our studio desk{referenceId ? ` (${referenceId})` : ''}. We will reply to <strong>{contactEmail}</strong> shortly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetContact}
                    className="px-4 py-2 rounded-lg bg-[#123C2D] hover:bg-[#0B261C] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitContact} noValidate className="space-y-3.5 pt-2">
                  {sendError && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{sendError}</span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-[11px] font-bold uppercase tracking-wider text-[#123C2D] block mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Chef Ahmed or Sara"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#123C2D]/20 text-xs text-[#111A16] placeholder-[#475750]/50 focus:outline-none focus:border-[#123C2D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-[11px] font-bold uppercase tracking-wider text-[#123C2D] block mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="name@restaurant.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#123C2D]/20 text-xs text-[#111A16] placeholder-[#475750]/50 focus:outline-none focus:border-[#123C2D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="text-[11px] font-bold uppercase tracking-wider text-[#123C2D] block mb-1"
                    >
                      Restaurant or Café Name
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      value={contactBusiness}
                      onChange={(e) => setContactBusiness(e.target.value)}
                      placeholder="e.g. Olive Branch Café"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#123C2D]/20 text-xs text-[#111A16] placeholder-[#475750]/50 focus:outline-none focus:border-[#123C2D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="text-[11px] font-bold uppercase tracking-wider text-[#123C2D] block mb-1"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Tell us what you'd like to improve..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#123C2D]/20 text-xs text-[#111A16] placeholder-[#475750]/50 focus:outline-none focus:border-[#123C2D]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3.5 px-4 rounded-lg bg-[#123C2D] hover:bg-[#0B261C] disabled:opacity-50 text-white text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSending ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
