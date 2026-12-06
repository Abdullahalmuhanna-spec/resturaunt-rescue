import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ChevronRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenPreviewForm: () => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenPreviewForm,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const sections = ['about', 'services', 'how-it-works', 'work', 'contact'];
      const scrollPos = window.scrollY + 120;
      let matched = '';
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            matched = sectionId;
            break;
          }
        }
      }
      setActiveSection(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'How It Works', href: '#how-it-works', id: 'how-it-works' },
    { label: 'Our Work', href: '#work', id: 'work' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 bg-white/95 backdrop-blur-md text-[#111A16] ${
        isScrolled
          ? 'border-b border-[#123C2D]/15 shadow-xs py-3'
          : 'border-b border-[#123C2D]/10 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#123C2D] rounded-md shrink-0"
            aria-label="Restaurant Rescue Homepage"
          >
            <BrandLogo variant="dark" size="md" showTagline={false} />
          </a>

          {/* Zone 2: 5 Clean Single-line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#475750]"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`transition-colors whitespace-nowrap shrink-0 relative py-1.5 ${
                    isActive
                      ? 'text-[#123C2D] font-semibold'
                      : 'hover:text-[#123C2D]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-0.5 bg-[#123C2D] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action CTA */}
          <div className="hidden sm:flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenPreviewForm}
              className="px-5 py-2.5 rounded-lg bg-[#123C2D] hover:bg-[#0B261C] text-white font-semibold text-sm tracking-tight transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
            >
              <span>Get a Free Preview</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPreviewForm}
              className="sm:hidden px-3.5 py-2 min-h-[40px] rounded-lg bg-[#123C2D] hover:bg-[#0B261C] text-white font-semibold text-xs whitespace-nowrap cursor-pointer"
            >
              Free Preview
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#F6F9F7] text-[#123C2D] hover:bg-[#EBF2EE] transition-colors cursor-pointer border border-[#123C2D]/15"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#123C2D]/10 px-4 sm:px-6 pt-3 pb-6 space-y-4 text-left shadow-lg animate-fade-in">
          <div className="divide-y divide-[#123C2D]/10">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className="flex items-center justify-between text-sm font-semibold text-[#111A16] hover:text-[#123C2D] py-3.5 min-h-[44px] transition-colors"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-[#475750]" />
              </a>
            ))}
          </div>

          <div className="pt-1 space-y-2">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenPreviewForm();
              }}
              className="w-full py-3.5 min-h-[44px] rounded-lg bg-[#123C2D] hover:bg-[#0B261C] text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span>Get a Free Preview</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-center text-[#475750]">
              No upfront payment · Test your custom preview first
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
