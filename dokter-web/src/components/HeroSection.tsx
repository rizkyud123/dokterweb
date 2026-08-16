import React from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  MessageSquare, 
  Server, 
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppSettings } from '../types';
import { generateQuickConsultationWaUrl } from '../utils/whatsapp';
import { DokterWebLogo } from './DokterWebLogo';

interface HeroSectionProps {
  settings: AppSettings;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ settings, onNavigate }) => {
  const quickWaUrl = generateQuickConsultationWaUrl(settings.whatsappNumber);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-sky-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-sky-100 dark:border-slate-800 transition-colors">
      {/* Background Subtle Elements in Sky Blue & Soft Yellow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-200/40 dark:bg-sky-900/20 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-200/30 dark:bg-yellow-950/20 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold shadow-xs">
              <span className="flex h-2.5 w-2.5 rounded-full bg-yellow-400 animate-ping" />
              <span className="font-extrabold text-sky-700 dark:text-sky-400">Mitra Solusi IT & Web UMKM</span>
              <span className="text-slate-400">|</span>
              <span className="text-slate-600 dark:text-slate-300">Garansi & Support Nyata</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 dark:text-white tracking-tight leading-tight">
              Website Profesional & Solusi Digital Ramah <span className="text-sky-600 dark:text-sky-400 relative inline-block">
                Kantong UMKM
                <span className="absolute bottom-1 left-0 w-full h-2.5 bg-yellow-300 dark:bg-yellow-500/40 -z-10 rounded-sm transform -rotate-1" />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Tingkatkan omzet dan kredibilitas bisnis Anda dengan website cepat, manajemen data rapi, dan otomatisasi robot input. 
              <strong className="text-slate-900 dark:text-white font-bold"> Tarif terjangkau mulai Rp 150rb</strong>, sudah termasuk <strong className="text-sky-700 dark:text-sky-400">domain .com/.id & cloud hosting standar 1 tahun penuh</strong>!
            </p>

            {/* Inclusions Highlights with Blue/Yellow accents */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-bold bg-white/95 dark:bg-slate-900/90 p-3 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs"
              >
                <div className="p-1 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                </div>
                <span>Gratis Domain & Hosting 1 Thn</span>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-bold bg-white/95 dark:bg-slate-900/90 p-3 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs"
              >
                <div className="p-1 rounded-lg bg-yellow-100 dark:bg-yellow-950 text-slate-900 dark:text-yellow-400">
                  <Zap className="w-4 h-4 shrink-0 fill-current" />
                </div>
                <span>Direct WhatsApp Checkout (0% Fee)</span>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-bold bg-white/95 dark:bg-slate-900/90 p-3 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs"
              >
                <div className="p-1 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                </div>
                <span>Pengerjaan Cepat 3-5 Hari Kerja</span>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-bold bg-white/95 dark:bg-slate-900/90 p-3 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs"
              >
                <div className="p-1 rounded-lg bg-yellow-100 dark:bg-yellow-950 text-slate-900 dark:text-yellow-400">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                </div>
                <span>Garansi Support & Panduan Video</span>
              </motion.div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <motion.button
                id="hero-cta-services"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-extrabold text-white bg-sky-600 hover:bg-sky-700 active:bg-sky-800 rounded-2xl shadow-lg shadow-sky-600/25 transition-all cursor-pointer"
              >
                <span>Lihat Layanan & Harga</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                id="hero-cta-calculator"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate('calculator')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-slate-900 bg-yellow-400 hover:bg-yellow-300 active:bg-yellow-500 border border-yellow-300 rounded-2xl shadow-md shadow-yellow-400/20 transition-all cursor-pointer"
              >
                <span>Hitung Budget Sendiri</span>
              </motion.button>

              <motion.a
                id="hero-cta-whatsapp"
                whileHover={{ x: 3 }}
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-bold text-sky-700 dark:text-sky-400 hover:text-sky-900 dark:hover:text-sky-300 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Konsultasi WA Gratis</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Quick Card Preview */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-sky-150 dark:border-slate-800 shadow-xl p-6 sm:p-7 space-y-5 relative transition-colors">
              
              <div className="flex items-center justify-between pb-4 border-b border-sky-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 flex items-center justify-center p-1 shadow-xs">
                    <DokterWebLogo className="w-full h-full" showText={false} variant="light" />
                  </div>
                  <div>
                    <h2 className="text-sm font-black text-slate-900 dark:text-white">Spesifikasi Layanan Dokter Web</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Transparan, Terstruktur & Siap Pakai</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-yellow-400 text-slate-950 font-extrabold text-xs shadow-xs border border-yellow-300">
                  UMKM Ready
                </span>
              </div>

              {/* Service Quick Badges */}
              <div className="space-y-3">
                <motion.div 
                  whileHover={{ x: 2 }}
                  className="p-3.5 rounded-2xl bg-sky-50/60 dark:bg-slate-800/60 border border-sky-150 dark:border-slate-700/60 flex items-start gap-3 transition-colors"
                >
                  <div className="p-2 rounded-xl bg-sky-600 text-white mt-0.5 shadow-xs">
                    <Server className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">Domain & Cloud Hosting 1 Tahun</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      Termasuk alokasi sewa domain .com/.id dan hosting kilat standar (senilai Rp 300rb - 500rb) tanpa biaya tersembunyi.
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 2 }}
                  className="p-3.5 rounded-2xl bg-sky-50/60 dark:bg-slate-800/60 border border-sky-150 dark:border-slate-700/60 flex items-start gap-3 transition-colors"
                >
                  <div className="p-2 rounded-xl bg-yellow-400 text-slate-950 mt-0.5 shadow-xs font-bold">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">Dashboard & Olah Data Penjualan</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      Visualisasi omzet, profit, dan grafik produk terlaris dari nota & POS kasir (Rp 500rb - 1.5jt).
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 2 }}
                  className="p-3.5 rounded-2xl bg-sky-50/60 dark:bg-slate-800/60 border border-sky-150 dark:border-slate-700/60 flex items-start gap-3 transition-colors"
                >
                  <div className="p-2 rounded-xl bg-sky-100 dark:bg-slate-700 text-sky-800 dark:text-sky-300 mt-0.5">
                    <Zap className="w-4 h-4 fill-current text-sky-600 dark:text-sky-400" />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">Robot Otomatisasi & Script Form</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      Hemat waktu berjam-jam dengan skrip bookmarklet 1-klik untuk input form berulang (Rp 300rb - 800rb).
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Quick Metric Footer */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                  Bisa Bayar DP 50%
                </span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Faktur & Link Xendit/DANA</span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="font-extrabold text-sky-700 dark:text-sky-400">Garansi 30 Hari</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
