/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  getStoredInvoices, 
  getStoredLeads, 
  getStoredPortfolio, 
  getStoredServices, 
  getStoredSettings, 
  resetAllDataToDefault, 
  saveStoredInvoices, 
  saveStoredLeads, 
  saveStoredPortfolio, 
  saveStoredServices, 
  saveStoredSettings 
} from './utils/storage';
import { 
  ensureInitialCloudData,
  subscribeToServices,
  subscribeToPortfolio,
  subscribeToLeads,
  subscribeToInvoices,
  subscribeToSettings,
  cloudSaveAllServices,
  cloudSaveAllPortfolio,
  cloudSaveAllLeads,
  cloudSaveLead,
  cloudSaveAllInvoices,
  cloudSaveSettings,
  cloudResetAllToDefault
} from './services/firebaseService';
import { 
  AppSettings, 
  InvoiceItem, 
  LeadConsultation, 
  PortfolioItem, 
  ServiceItem 
} from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { CostCalculator } from './components/CostCalculator';
import { BookingForm } from './components/BookingForm';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminPinModal } from './components/common/AdminPinModal';
import { ToastContainer, ToastItem } from './components/common/ToastContainer';
import { playNotificationChime } from './utils/sound';
import { MessageSquare, ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';
import { generateQuickConsultationWaUrl } from './utils/whatsapp';

export default function App() {
  // Theme state ('light' | 'dark')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('dokterweb_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  // Sync theme with <html> class
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('dokterweb_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Toast Notifications state
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = (toast: Omit<ToastItem, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    const newToast: ToastItem = { ...toast, id };
    setToasts(prev => [newToast, ...prev].slice(0, 5));
    playNotificationChime();
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 6500);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Persistence state
  const [services, setServices] = useState<ServiceItem[]>(getStoredServices());
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(getStoredPortfolio());
  const [leads, setLeads] = useState<LeadConsultation[]>(getStoredLeads());
  const [invoices, setInvoices] = useState<InvoiceItem[]>(getStoredInvoices());
  const [settings, setSettings] = useState<AppSettings>(getStoredSettings());
  const [isCloudSynced, setIsCloudSynced] = useState<boolean>(true);

  // View state & Security
  const [activeView, setActiveView] = useState<'client' | 'admin'>('client');
  const [isAdminPinModalOpen, setIsAdminPinModalOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Interaction cross-component state
  const [preselectedService, setPreselectedService] = useState<ServiceItem | null>(null);
  const [calculatorData, setCalculatorData] = useState<{
    serviceName: string;
    totalAmount: number;
    selectedAddons: string[];
  } | null>(null);

  // Track initial loads to avoid spamming notification on initial page load
  const isInitialLeadsLoadRef = useRef<boolean>(true);
  const knownLeadIdsRef = useRef<Set<string>>(new Set(getStoredLeads().map(l => l.id)));

  // Initial load & Firestore Real-time Mirroring Listeners
  useEffect(() => {
    // 1. Ensure initial cloud data is seeded if database is fresh
    ensureInitialCloudData().catch((err) => {
      console.warn('Initial cloud seed notice:', err);
    });

    // 2. Real-time Listeners (Instantly mirrors updates between Computer A, B, C...)
    const unsubServices = subscribeToServices((cloudItems) => {
      if (cloudItems && cloudItems.length > 0) {
        setServices(cloudItems);
        saveStoredServices(cloudItems);
      }
    });

    const unsubPortfolio = subscribeToPortfolio((cloudItems) => {
      if (cloudItems && cloudItems.length > 0) {
        setPortfolio(cloudItems);
        saveStoredPortfolio(cloudItems);
      }
    });

    const unsubLeads = subscribeToLeads((cloudItems) => {
      if (cloudItems) {
        // Detect newly arrived leads from other devices / online form
        if (!isInitialLeadsLoadRef.current) {
          const newIncoming = cloudItems.filter(item => !knownLeadIdsRef.current.has(item.id));
          if (newIncoming.length > 0) {
            newIncoming.forEach(lead => {
              addToast({
                title: 'Permintaan Konsultasi / Lead Baru Masuk!',
                description: `${lead.fullName} (${lead.businessName}) • ${lead.serviceCategory}`,
                type: 'lead',
                actionLabel: 'Buka Admin Leads',
                onAction: () => {
                  setActiveView('admin');
                },
              });
            });
          }
        } else {
          isInitialLeadsLoadRef.current = false;
        }

        knownLeadIdsRef.current = new Set(cloudItems.map(l => l.id));
        setLeads(cloudItems);
        saveStoredLeads(cloudItems);
      }
    });

    const unsubInvoices = subscribeToInvoices((cloudItems) => {
      if (cloudItems) {
        setInvoices(cloudItems);
        saveStoredInvoices(cloudItems);
      }
    });

    const unsubSettings = subscribeToSettings((cloudSettings) => {
      if (cloudSettings) {
        setSettings(cloudSettings);
        saveStoredSettings(cloudSettings);
      }
    });

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      unsubServices();
      unsubPortfolio();
      unsubLeads();
      unsubInvoices();
      unsubSettings();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Update handlers - Broadcasts instantly to Cloud Server and mirrors everywhere
  const handleSaveServices = async (updated: ServiceItem[]) => {
    setServices(updated);
    saveStoredServices(updated);
    try {
      await cloudSaveAllServices(updated);
    } catch (e) {
      console.error('Error saving services to cloud:', e);
    }
  };

  const handleSavePortfolio = async (updated: PortfolioItem[]) => {
    setPortfolio(updated);
    saveStoredPortfolio(updated);
    try {
      await cloudSaveAllPortfolio(updated);
    } catch (e) {
      console.error('Error saving portfolio to cloud:', e);
    }
  };

  const handleSaveLeads = async (updated: LeadConsultation[]) => {
    setLeads(updated);
    saveStoredLeads(updated);
    try {
      await cloudSaveAllLeads(updated);
    } catch (e) {
      console.error('Error saving leads to cloud:', e);
    }
  };

  const handleSaveInvoices = async (updated: InvoiceItem[]) => {
    setInvoices(updated);
    saveStoredInvoices(updated);
    try {
      await cloudSaveAllInvoices(updated);
    } catch (e) {
      console.error('Error saving invoices to cloud:', e);
    }
  };

  const handleSaveSettings = async (updated: AppSettings) => {
    setSettings(updated);
    saveStoredSettings(updated);
    try {
      await cloudSaveSettings(updated);
    } catch (e) {
      console.error('Error saving settings to cloud:', e);
    }
  };

  const handleResetAllData = async () => {
    try {
      await cloudResetAllToDefault();
      resetAllDataToDefault();
    } catch (e) {
      console.error('Error resetting cloud data:', e);
      resetAllDataToDefault();
      setServices(getStoredServices());
      setPortfolio(getStoredPortfolio());
      setLeads(getStoredLeads());
      setInvoices(getStoredInvoices());
      setSettings(getStoredSettings());
    }
  };

  // Smooth navigation
  const scrollToSection = (sectionId: string) => {
    if (activeView === 'admin') {
      setActiveView('client');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cross-component handlers
  const handleSelectServiceForBooking = (service: ServiceItem) => {
    setPreselectedService(service);
    scrollToSection('booking');
  };

  const handleSelectPortfolioForBooking = (item: PortfolioItem) => {
    const matchingService = services.find(s => s.category === item.category);
    if (matchingService) {
      setPreselectedService(matchingService);
    }
    scrollToSection('booking');
  };

  const handleCalculatorProceed = (calcData: {
    serviceName: string;
    totalAmount: number;
    selectedAddons: string[];
  }) => {
    setCalculatorData(calcData);
    scrollToSection('booking');
  };

  const handleNewLeadSubmitted = async (newLead: LeadConsultation) => {
    // Add locally and to known set immediately
    knownLeadIdsRef.current.add(newLead.id);
    const updated = [newLead, ...leads];
    setLeads(updated);
    saveStoredLeads(updated);
    try {
      await cloudSaveLead(newLead);
      addToast({
        title: 'Formulir Berhasil Dikirim',
        description: `Pesan WhatsApp Anda untuk "${newLead.fullName}" sedang dialihkan ke WhatsApp.`,
        type: 'success',
      });
    } catch (e) {
      console.error('Error saving new lead to cloud:', e);
    }
  };

  const handleAdminAuthSuccess = () => {
    setActiveView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickWaUrl = generateQuickConsultationWaUrl(settings.whatsappNumber);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-yellow-200 selection:text-slate-950 transition-colors duration-200">
      
      {/* Toast Notification Container with Audio alerts */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Top Navbar with Theme Toggle and Logo Double Click for Admin */}
      <Navbar
        settings={settings}
        activeView={activeView}
        isCloudConnected={isCloudSynced}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSwitchView={setActiveView}
        onNavigateSection={scrollToSection}
        onOpenAdminLogin={() => setIsAdminPinModalOpen(true)}
      />

      {/* Admin PIN Login Security Modal */}
      <AdminPinModal
        isOpen={isAdminPinModalOpen}
        onSuccess={handleAdminAuthSuccess}
        onClose={() => setIsAdminPinModalOpen(false)}
      />

      {/* Conditional View: Admin CMS vs Client Front-end */}
      {activeView === 'admin' ? (
        <AdminDashboard
          services={services}
          portfolio={portfolio}
          leads={leads}
          invoices={invoices}
          settings={settings}
          isCloudConnected={isCloudSynced}
          onSaveServices={handleSaveServices}
          onSavePortfolio={handleSavePortfolio}
          onSaveLeads={handleSaveLeads}
          onSaveInvoices={handleSaveInvoices}
          onSaveSettings={handleSaveSettings}
          onResetAllData={handleResetAllData}
          onExitAdmin={() => setActiveView('client')}
        />
      ) : (
        <main>
          {/* Hero Section */}
          <HeroSection
            settings={settings}
            onNavigate={scrollToSection}
          />

          {/* Services & Pricing Section */}
          <ServicesSection
            services={services}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />

          {/* Portfolio Section */}
          <PortfolioSection
            portfolio={portfolio}
            onSelectPortfolioForBooking={handleSelectPortfolioForBooking}
          />

          {/* Budget Calculator */}
          <CostCalculator
            settings={settings}
            onProceedToBooking={handleCalculatorProceed}
          />

          {/* Booking & Consultation Form */}
          <BookingForm
            settings={settings}
            services={services}
            preselectedService={preselectedService}
            calculatorData={calculatorData}
            onNewLeadSubmitted={handleNewLeadSubmitted}
          />

          {/* FAQ Section */}
          <FaqSection />

          {/* Footer with Logo Double Click for Admin */}
          <Footer
            settings={settings}
            onNavigateSection={scrollToSection}
            onOpenAdminLogin={() => setIsAdminPinModalOpen(true)}
          />
        </main>
      )}

      {/* Floating Direct WhatsApp Button for Client view */}
      {activeView === 'client' && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
          {showScrollTop && (
            <motion.button
              id="scroll-to-top-btn"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-50 dark:hover:bg-slate-700 rounded-2xl shadow-lg border border-sky-150 dark:border-slate-700 transition-all cursor-pointer"
              aria-label="Kembali ke Atas"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}

          <motion.a
            id="floating-whatsapp-btn"
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2.5 bg-yellow-400 hover:bg-yellow-300 active:bg-yellow-500 text-slate-950 font-black px-4.5 py-3.5 rounded-2xl shadow-xl shadow-yellow-400/30 border border-yellow-300 transition-all cursor-pointer"
            aria-label="Konsultasi WhatsApp Dokter Web"
          >
            <MessageSquare className="w-5 h-5 fill-current" />
            <span className="text-xs sm:text-sm tracking-wide hidden sm:inline">
              Chat Dokter Web
            </span>
          </motion.a>
        </div>
      )}

    </div>
  );
}
