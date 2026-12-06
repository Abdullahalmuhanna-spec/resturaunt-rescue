import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { InteractiveRestaurantDemo } from './components/InteractiveRestaurantDemo';
import { MyWorkSection } from './components/MyWorkSection';
import { FreePreviewForm } from './components/FreePreviewForm';
import { FAQContactSection } from './components/FAQContactSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ZeroCarbMenuExperience } from './components/ZeroCarbMenu/ZeroCarbMenuExperience';
import { AboutUs } from './components/AboutUs';
import { HowItWorks } from './components/HowItWorks';
import { PortfolioProject, ServiceType } from './types';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceType>('digital_menu');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const [currentView, setCurrentView] = useState<'main' | 'zerocarb'>('main');

  // URL route handling for /admin and /our-work/zerocarb (works at root '/' and GitHub Pages subpaths)
  useEffect(() => {
    const baseUrl = import.meta.env.BASE_URL || '/';
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1).toLowerCase() : baseUrl.toLowerCase();

    const getRelativePath = () => {
      let pathname = window.location.pathname.toLowerCase().replace(/\/+$/, '');
      if (normalizedBase && pathname.startsWith(normalizedBase)) {
        pathname = pathname.slice(normalizedBase.length);
      }
      return pathname.replace(/\/+$/, '') || '/';
    };

    const checkUrlRoute = () => {
      const relPath = getRelativePath();
      const hash = window.location.hash.toLowerCase();
      const params = new URLSearchParams(window.location.search);

      // Check ZeroCarb menu concept route
      if (
        relPath === '/our-work/zerocarb' ||
        relPath.startsWith('/our-work/zerocarb/') ||
        hash === '#our-work/zerocarb' ||
        hash === '#zerocarb'
      ) {
        setCurrentView('zerocarb');
      } else {
        setCurrentView('main');
      }

      // Check admin dashboard route
      if (relPath === '/admin' || relPath.startsWith('/admin/') || hash === '#admin' || params.has('admin')) {
        setShowAdminDashboard(true);
      }
    };

    checkUrlRoute();
    window.addEventListener('hashchange', checkUrlRoute);
    window.addEventListener('popstate', checkUrlRoute);

    // Keyboard shortcut for owner: Ctrl+Shift+A or Cmd+Shift+A
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setShowAdminDashboard((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', checkUrlRoute);
      window.removeEventListener('popstate', checkUrlRoute);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const getBasePath = () => {
    const baseUrl = import.meta.env.BASE_URL || '/';
    return baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  };

  const handleCloseAdminDashboard = () => {
    setShowAdminDashboard(false);
    // Clean up URL if opened via /admin, hash, or query param
    const base = getBasePath();
    const baseTrimmed = base.slice(0, -1).toLowerCase();
    const pathname = window.location.pathname.toLowerCase().replace(/\/+$/, '');
    const relPath = baseTrimmed && pathname.startsWith(baseTrimmed) ? pathname.slice(baseTrimmed.length) : pathname;

    if (relPath === '/admin' || relPath.startsWith('/admin/')) {
      history.replaceState(null, '', base);
    }
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    const params = new URLSearchParams(window.location.search);
    if (params.has('admin')) {
      params.delete('admin');
      const newSearch = params.toString() ? `?${params.toString()}` : '';
      history.replaceState(null, '', window.location.pathname + newSearch + window.location.hash);
    }
  };

  const scrollToPreviewForm = (service?: ServiceType) => {
    if (service) {
      setSelectedService(service);
    }
    const element = document.getElementById('preview-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToWork = () => {
    const element = document.getElementById('work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenZeroCarb = () => {
    if (selectedProject) {
      setSelectedProject(null);
    }
    setCurrentView('zerocarb');
    try {
      history.pushState(null, '', `${getBasePath()}our-work/zerocarb`);
    } catch {
      window.location.hash = '#our-work/zerocarb';
    }
  };

  const handleBackFromZeroCarb = () => {
    setCurrentView('main');
    try {
      history.pushState(null, '', getBasePath());
    } catch {
      window.location.hash = '';
    }
    setTimeout(() => {
      const el = document.getElementById('work');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // If visitor is exploring the dedicated ZeroCarb interactive demo
  if (currentView === 'zerocarb') {
    return <ZeroCarbMenuExperience onBackToOurWork={handleBackFromZeroCarb} />;
  }

  return (
    <div className="min-h-screen bg-white text-[#111A16] flex flex-col font-sans selection:bg-[#E8F1EB] selection:text-[#123C2D]">
      {/* Top Navbar */}
      <Navbar
        onOpenPreviewForm={() => scrollToPreviewForm()}
        onOpenAdmin={() => setShowAdminDashboard(true)}
      />

      <main className="flex-grow">
        {/* 1. Hero */}
        <Hero
          onExploreWork={scrollToWork}
          onGetPreview={() => scrollToPreviewForm()}
        />

        {/* 2. About Us */}
        <AboutUs
          onRequestPreview={() => scrollToPreviewForm()}
          onExploreServices={() => {
            const el = document.getElementById('services');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 3. Services */}
        <Services
          onSelectService={(service) => scrollToPreviewForm(service)}
        />

        {/* 4. How It Works (6-step process) */}
        <HowItWorks
          onStartPreview={() => scrollToPreviewForm()}
        />

        {/* 3. Interactive Menu Demo */}
        <InteractiveRestaurantDemo />

        {/* 4. My Work Section featuring ZeroCarb */}
        <MyWorkSection
          onSelectProject={(project) => {
            if (project.id === 'zerocarb') {
              handleOpenZeroCarb();
            } else {
              setSelectedProject(project);
            }
          }}
          onOpenZeroCarb={handleOpenZeroCarb}
        />

        {/* 5. Free Design Preview Request Form */}
        <div id="preview-form">
          <FreePreviewForm
            initialService={selectedService}
            onOpenAdminSettings={() => setShowAdminDashboard(true)}
          />
        </div>

        {/* 6. FAQ & Contact Desk */}
        <FAQContactSection />
      </main>

      {/* 7. Footer */}
      <Footer
        onOpenAdmin={() => setShowAdminDashboard(true)}
      />

      {/* Case Study Modal for Non-ZeroCarb Projects */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onLaunchDemo={handleOpenZeroCarb}
        />
      )}

      {/* Private Admin Dashboard Modal/View */}
      {showAdminDashboard && (
        <AdminDashboard
          isOpen={showAdminDashboard}
          onClose={handleCloseAdminDashboard}
        />
      )}
    </div>
  );
}
