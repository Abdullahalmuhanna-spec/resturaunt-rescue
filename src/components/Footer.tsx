import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B261C] text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/12 text-left">
          {/* Col 1: Brand */}
          <div className="space-y-3 md:col-span-2 max-w-md">
            <BrandLogo variant="light" size="md" showTagline={true} />
            <p className="text-xs text-white/75 leading-relaxed font-normal pt-1">
              Restaurant Rescue builds custom restaurant websites, interactive QR menus, and high-contrast 4K counter menu boards tailored for restaurants and cafés across Kuwait.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2.5 text-xs">
            <h4 className="font-bold uppercase tracking-[0.14em] text-[#DCEAE2] mb-2">
              Studio Navigation
            </h4>
            <ul className="space-y-2 text-white/75">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services &amp; Deliverables
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#interactive-demo" className="hover:text-white transition-colors">
                  Interactive Menu Sandbox
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition-colors">
                  Our Work &amp; Case Studies
                </a>
              </li>
              <li>
                <a href="#preview-form" className="hover:text-white transition-colors">
                  Get a Free Preview
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact &amp; FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Studio Operations */}
          <div className="space-y-2.5 text-xs">
            <h4 className="font-bold uppercase tracking-[0.14em] text-[#DCEAE2] mb-2">
              Studio Operations
            </h4>
            <div className="space-y-2 text-white/75">
              <p>Authorized Admin: amuhanna987@gmail.com</p>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-left text-white hover:text-[#DCEAE2] underline font-semibold block pt-1 cursor-pointer"
              >
                Access Admin Dashboard →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Restaurant Rescue · Kuwait. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-white/75 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
