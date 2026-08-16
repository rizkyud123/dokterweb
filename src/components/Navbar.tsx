import React, { useState, useRef } from 'react';
import { 
  Laptop, 
  Menu, 
  X, 
  MessageSquare, 
  ChevronRight,
  Calculator,
  Layers,
  Sparkles,
  ShieldCheck,
  Zap,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppSettings } from '../types';
import { DokterWebLogo } from './DokterWebLogo';

interface NavbarProps {
  settings: AppSettings;
  activeView: 'client' | 'admin';
  isCloudConnected?: boolean;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  onSwitchView: (view: 'client' | 'admin') => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenAdminLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  activeView,
  isCloudConnected = true,
  theme = 'light',
  onToggleTheme,
  onSwitchView,
  onNavigateSection,
  onOpenAdminLogin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastClickTimeRef = useRef<number>(0);

  const navItems = [
    { label: 'Layanan & Tarif', target: 'services' },
    { label: 'Portofolio Klien', target: 'portfolio' },
    { label: 'Kalkulator Budget', target: 'calculator' },
    { label: 'Konsultasi & Booking', target: 'booking' },
    { label: 'FAQ', target: 'faq' },
  ];

  const handleNavClick = (target: string) => {
    onNavigateSection(target);
    setMobileMenuOpen(false);
  };

  // Double click / Double tap handler on logo to trigger Admin PIN login
  const handleLogoClick = () => {
    const now = Date.now();
    const timeSinceLastClick = now - lastClickTimeRef.current;
    
    if (timeSinceLastClick < 400 && timeSinceLastClick > 50) {
      // Double click detected!
      onOpenAdminLogin();
      lastClickTimeRef.current = 0;
    } else {
      lastClickTimeRef.current = now;
      if (activeView === 'admin') {
        onSwitchView('client');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-sky-100 dark:border-slate-800 transition-colors shadow-xs">
      {/* Top Banner Notice with Light Blue & Yellow */}
      <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 dark:from-slate-900 dark:via-sky-950 dark:to-slate-900 text-white text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-2 border-b border-sky-400/20 dark:border-slate-800">
        <div className="flex items-center gap-1.5 bg-yellow-400 text-slate-950 px-2 py-0.5 rounded-full font-extrabold text-[11px] shadow-xs shrink-0">
          <Zap className="w-3 h-3 fill-current" />
          <span>PROMO UMKM</span>
        </div>
        <span className="truncate">
          Paket Pembuatan Web Sudah Termasuk Domain & Cloud Hosting 1 Tahun Penuh!
        </span>
        <span className="hidden md:inline text-sky-100 dark:text-sky-300 text-[11px]">
          • Tanpa Biaya Tersembunyi
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo & Brand with Double-Click Support */}
          <motion.div 
            id="brand-logo-btn"
            onClick={handleLogoClick}
            onDoubleClick={onOpenAdminLogin}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 cursor-pointer select-none group"
            title="Klik 2x logo untuk login admin"
          >
            <div className="w-11 h-11 p-1 rounded-2xl bg-sky-50 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 shadow-xs flex items-center justify-center group-hover:border-yellow-400 group-hover:bg-sky-100/60 transition-all">
              <DokterWebLogo className="w-full h-full" showText={false} variant={theme === 'dark' ? 'yellow' : 'light'} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl text-slate-900 dark:text-white tracking-tight">
                  Dokter<span className="text-sky-600 dark:text-sky-400">Web</span>
                </span>
                <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-yellow-400 text-slate-950 border border-yellow-300 shadow-2xs">
                  UMKM
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                {settings.brandTagline || 'Solusi Digital & IT Ramah Kantong UMKM'}
              </p>
            </div>
          </motion.div>

          {/* Desktop Nav Links */}
          {activeView === 'client' ? (
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.target}
                  id={`nav-link-${item.target}`}
                  onClick={() => handleNavClick(item.target)}
                  className="px-3.5 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-50 dark:hover:bg-slate-800 rounded-xl transition-all"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          ) : (
            <div className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 dark:bg-slate-800 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-slate-700 rounded-xl font-bold text-xs">
                <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                Panel Admin Dokter Web Aktif
              </span>
            </div>
          )}

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* Theme Toggle Button */}
            {onToggleTheme && (
              <motion.button
                id="theme-toggle-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onToggleTheme}
                className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-slate-800 border border-sky-100 dark:border-slate-700 transition-colors cursor-pointer"
                aria-label={theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
                title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4.5 h-4.5 text-yellow-400" />
                ) : (
                  <Moon className="w-4.5 h-4.5 text-slate-700" />
                )}
              </motion.button>
            )}

            {activeView === 'client' ? (
              <motion.button
                id="header-booking-btn"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleNavClick('booking')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 bg-yellow-400 hover:bg-yellow-300 active:bg-yellow-500 rounded-xl shadow-sm shadow-yellow-400/30 transition-all border border-yellow-300 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-slate-950" />
                <span>Konsultasi Gratis</span>
              </motion.button>
            ) : (
              <button
                id="switch-to-client-btn"
                onClick={() => onSwitchView('client')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-slate-700 border border-sky-200 dark:border-slate-700 rounded-xl transition-all shadow-xs"
              >
                <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Lihat Tampilan Website (Klien)</span>
              </button>
            )}

            {/* Mobile menu toggle button */}
            {activeView === 'client' && (
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-sky-50 dark:hover:bg-slate-800 rounded-xl"
                aria-label="Buka Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && activeView === 'client' && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-sky-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-5 shadow-lg overflow-hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.target}
                  id={`mobile-nav-${item.target}`}
                  onClick={() => handleNavClick(item.target)}
                  className="flex items-center justify-between w-full px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-sky-700 dark:hover:text-sky-400 rounded-xl transition-colors"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-sky-400" />
                </button>
              ))}

              <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
                <button
                  id="mobile-booking-cta"
                  onClick={() => handleNavClick('booking')}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-yellow-400 text-slate-950 font-bold text-sm rounded-xl shadow-xs border border-yellow-300"
                >
                  <MessageSquare className="w-4 h-4 text-slate-950" />
                  <span>Konsultasi Cepat via WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
