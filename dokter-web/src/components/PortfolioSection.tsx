import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  Eye, 
  Building2,
  Layers,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PortfolioItem, ServiceCategory } from '../types';
import { PortfolioModal } from './PortfolioModal';

interface PortfolioSectionProps {
  portfolio: PortfolioItem[];
  onSelectPortfolioForBooking: (item: PortfolioItem) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  portfolio,
  onSelectPortfolioForBooking,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | null>(null);

  const categories = [
    { label: 'Semua Portofolio', value: 'all' },
    { label: 'Website & Toko Online', value: 'Pembuatan Website' },
    { label: 'Dashboard & Analisis Data', value: 'Manajemen Data' },
    { label: 'Robot Otomatisasi Form', value: 'Otomatisasi & Alat' },
    { label: 'Sistem Template Excel/Faktur', value: 'Administrasi' },
  ];

  const filteredPortfolio = selectedCategory === 'all'
    ? portfolio
    : portfolio.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-16 sm:py-24 bg-white dark:bg-slate-950 border-b border-sky-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-xs font-black uppercase tracking-wider border border-sky-200 dark:border-sky-800 shadow-xs">
            Galeri Portofolio & Bukti Nyata
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight">
            Proyek Nyata Klien UMKM Dokter Web
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            Lihat cuplikan website klien, dashboard laporan penjualan visual, skrip otomatisasi bot form, dan template database kasir yang telah kami selesaikan.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <motion.button
                key={cat.value}
                id={`portfolio-filter-${cat.value.toLowerCase().replace(/\s+/g, '-')}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-white border border-slate-200 dark:border-slate-700'
                }`}
              >
                {cat.label}
              </motion.button>
            );
          })}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence>
            {filteredPortfolio.map((item) => (
              <motion.div
                key={item.id}
                id={`portfolio-card-${item.id}`}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-sky-150 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-lg hover:border-sky-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between group"
              >
                {/* Thumbnail Container */}
                <div 
                  className="relative h-48 sm:h-52 bg-slate-100 dark:bg-slate-800 overflow-hidden cursor-pointer"
                  onClick={() => setActiveModalItem(item)}
                >
                  <img
                    src={item.thumbnailUrl || item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-400 text-slate-950 text-xs font-black shadow-md">
                      <Eye className="w-3.5 h-3.5" />
                      Lihat Rincian Studi Kasus
                    </span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-white/95 dark:bg-slate-900/90 backdrop-blur-xs text-slate-800 dark:text-slate-200 border border-sky-100 dark:border-slate-700 shadow-xs">
                      {item.businessType}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-sky-700 dark:text-sky-400 font-bold mb-1">
                      <span>{item.category}</span>
                      <span className="text-slate-400 dark:text-slate-500 font-normal">{item.completionDate || item.completionTime}</span>
                    </div>

                    <h3 
                      className="text-base font-black text-slate-900 dark:text-white leading-snug group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors cursor-pointer"
                      onClick={() => setActiveModalItem(item)}
                    >
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-1.5 leading-relaxed">
                      {item.summary || item.description}
                    </p>
                  </div>

                  {/* Key Result Highlight */}
                  {((item.results && item.results.length > 0) || item.result) && (
                    <div className="p-2.5 rounded-2xl bg-sky-50/70 dark:bg-slate-800/70 border border-sky-150 dark:border-slate-700 text-[11px] text-sky-950 dark:text-sky-200 flex items-start gap-2 mt-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2 font-bold">{item.results?.[0] || item.result}</span>
                    </div>
                  )}

                  {/* Tech Chips */}
                  {(() => {
                    const stack = item.techStack || item.tags || [];
                    return (
                      <div className="flex flex-wrap gap-1 pt-2">
                        {stack.slice(0, 3).map((tech, idx) => (
                          <span key={idx} className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-semibold border border-slate-200/50 dark:border-slate-700/50">
                            {tech}
                          </span>
                        ))}
                        {stack.length > 3 && (
                          <span className="px-1.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[10px]">
                            +{stack.length - 3}
                          </span>
                        )}
                      </div>
                    );
                  })()}
                </div>

                {/* Action Bar */}
                <div className="px-5 py-3.5 bg-sky-50/40 dark:bg-slate-800/40 border-t border-sky-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => setActiveModalItem(item)}
                    className="text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-400 flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Detail Kasus</span>
                  </button>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onSelectPortfolioForBooking(item)}
                    className="text-xs font-extrabold text-slate-950 bg-yellow-400 hover:bg-yellow-300 px-3.5 py-1.5 rounded-xl border border-yellow-300 shadow-xs transition-colors cursor-pointer"
                  >
                    Pesan Seperti Ini
                  </motion.button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Modal Popup */}
      <PortfolioModal
        item={activeModalItem}
        onClose={() => setActiveModalItem(null)}
        onSelectForBooking={onSelectPortfolioForBooking}
      />
    </section>
  );
};
