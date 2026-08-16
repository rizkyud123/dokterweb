import React, { useRef } from 'react';
import { 
  MessageSquare, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Zap,
  CheckCircle2,
  Heart
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppSettings } from '../types';
import { generateQuickConsultationWaUrl } from '../utils/whatsapp';
import { DokterWebLogo } from './DokterWebLogo';

interface FooterProps {
  settings: AppSettings;
  onNavigateSection: (sectionId: string) => void;
  onOpenAdminLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  onNavigateSection,
  onOpenAdminLogin,
}) => {
  const quickWaUrl = generateQuickConsultationWaUrl(settings.whatsappNumber);
  const lastClickTimeRef = useRef<number>(0);

  const handleLogoClick = () => {
    const now = Date.now();
    const timeSinceLastClick = now - lastClickTimeRef.current;
    
    if (timeSinceLastClick < 400 && timeSinceLastClick > 50) {
      onOpenAdminLogin();
      lastClickTimeRef.current = 0;
    } else {
      lastClickTimeRef.current = now;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-850 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1 & 2: Brand Info with Double-Click on Logo */}
          <div className="lg:col-span-2 space-y-4">
            <motion.div 
              onClick={handleLogoClick}
              onDoubleClick={onOpenAdminLogin}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 cursor-pointer select-none group inline-flex"
              title="Klik 2x logo untuk autentikasi admin"
            >
              <div className="w-11 h-11 p-1 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-white shadow-md shadow-sky-950/50 group-hover:border-yellow-400 transition-colors">
                <DokterWebLogo className="w-full h-full" variant="dark" showText={false} />
              </div>
              <div>
                <span className="font-extrabold text-xl text-white tracking-tight">
                  Dokter<span className="text-sky-400">Web</span>
                </span>
                <span className="ml-2 text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-yellow-400 text-slate-950">
                  UMKM
                </span>
              </div>
            </motion.div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pr-6">
              Platform layanan digital dan IT spesialis UMKM Indonesia. Menghadirkan landing page cepat, e-commerce praktis, rekap data terstruktur, dan bot otomatisasi dengan harga terjangkau.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>Termasuk domain .com/.id & cloud hosting standar 1 tahun.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Tanpa biaya potongan per transaksi, 100% milik UMKM.</span>
              </div>
            </div>
          </div>

          {/* Col 3: Layanan Kami */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider text-sky-400">
              Kategori Layanan
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button 
                  onClick={() => onNavigateSection('services')}
                  className="hover:text-yellow-400 transition-colors text-left"
                >
                  Landing Page Bisnis (Rp 850k - 1.5jt)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('services')}
                  className="hover:text-yellow-400 transition-colors text-left"
                >
                  E-Commerce WhatsApp (Rp 1.5jt - 2.5jt)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('services')}
                  className="hover:text-yellow-400 transition-colors text-left"
                >
                  Data Entry & Rekap (Rp 150k - 350k)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('services')}
                  className="hover:text-yellow-400 transition-colors text-left"
                >
                  Dashboard Analisis Data (Rp 500k - 1.5jt)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('services')}
                  className="hover:text-yellow-400 transition-colors text-left"
                >
                  Robot Bookmarklet Form (Rp 300k - 800k)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('services')}
                  className="hover:text-yellow-400 transition-colors text-left"
                >
                  Template Excel & Faktur (Rp 200k - 500k)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Navigasi Cepat */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider text-sky-400">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button 
                  onClick={() => onNavigateSection('portfolio')}
                  className="hover:text-yellow-400 transition-colors"
                >
                  Portofolio Klien UMKM
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('calculator')}
                  className="hover:text-yellow-400 transition-colors"
                >
                  Kalkulator Budget Interaktif
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('booking')}
                  className="hover:text-yellow-400 transition-colors"
                >
                  Form Konsultasi WhatsApp
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection('faq')}
                  className="hover:text-yellow-400 transition-colors"
                >
                  FAQ & Pertanyaan Umum
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Kontak Pengelola */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider text-sky-400">
              Kontak Resmi
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 font-bold transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>WA: +{settings.whatsappNumber}</span>
              </a>
              <div className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4 text-sky-400" />
                <span>{settings.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-sky-400" />
                <span>{settings.address}</span>
              </div>
            </div>

            <div className="pt-3">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-sky-900/30"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat Sekarang</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {settings.brandName}. Solusi Digital & IT Ramah UMKM.</p>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Didedikasikan untuk kemajuan UMKM Indonesia</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
          </div>
        </div>

      </div>
    </footer>
  );
};
