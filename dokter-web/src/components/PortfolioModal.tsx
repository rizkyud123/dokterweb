import React from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  Calendar, 
  Building2, 
  Tag, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PortfolioItem } from '../types';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onSelectForBooking?: (item: PortfolioItem) => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({
  item,
  onClose,
  onSelectForBooking,
}) => {
  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
        <motion.div 
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl shadow-2xl border border-sky-100 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh] transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="p-5 sm:p-6 border-b border-sky-100 dark:border-slate-800 flex items-center justify-between bg-sky-50/60 dark:bg-slate-800/60">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold px-3 py-0.5 rounded-full bg-sky-600 text-white shadow-xs">
                  {item.category}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                  {item.completionDate || item.completionTime}
                </span>
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                {item.title}
              </h3>
            </div>
            <button
              id="close-portfolio-modal-btn"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Scrollable */}
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Main Visual Image */}
            <div className="rounded-2xl overflow-hidden border border-sky-100 dark:border-slate-800 shadow-xs relative max-h-72 bg-slate-100 dark:bg-slate-800">
              <img
                src={item.thumbnailUrl || item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Client & Business Meta */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-sky-50/50 dark:bg-slate-800/50 border border-sky-150 dark:border-slate-700 text-xs">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                <Building2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span><strong className="text-slate-900 dark:text-white">Klien:</strong> {item.clientName}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                <Tag className="w-4 h-4 text-yellow-500 fill-current" />
                <span><strong className="text-slate-900 dark:text-white">Bidang Usaha:</strong> {item.businessType}</span>
              </div>
            </div>

            {/* Detailed Story & Challenge */}
            <div className="space-y-2">
              <h4 className="text-sm font-black text-slate-900 dark:text-white">Latar Belakang & Solusi Proyek</h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.detailedDescription || item.description || item.summary}
              </p>
            </div>

            {/* Tangible Results */}
            {((item.results && item.results.length > 0) || item.result) && (
              <div className="space-y-2.5">
                <h4 className="text-sm font-black text-slate-900 dark:text-white">Hasil & Dampak Nyata untuk Klien:</h4>
                <div className="space-y-2">
                  {(item.results && item.results.length > 0 ? item.results : [item.result!]).map((res, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-sky-50 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 text-xs text-sky-950 dark:text-sky-200">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                      <span className="font-bold">{res}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack Chips */}
            {(() => {
              const stack = item.techStack || item.tags || [];
              if (stack.length === 0) return null;
              return (
                <div className="space-y-2">
                  <h4 className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider">Teknologi & Fitur Kunci:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {stack.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200 dark:border-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Modal Footer Actions */}
          <div className="p-4 sm:p-5 border-t border-sky-100 dark:border-slate-800 bg-sky-50/40 dark:bg-slate-800/40 flex flex-wrap items-center justify-between gap-3">
            {(item.liveUrl || item.demoUrl) ? (
              <a
                href={item.liveUrl || item.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400 hover:text-sky-900 dark:hover:text-sky-300"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Lihat Contoh Live Demo</span>
              </a>
            ) : (
              <span className="text-xs text-slate-400 dark:text-slate-500">Arsip Proyek Internal / Private</span>
            )}

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
              >
                Tutup
              </button>
              {onSelectForBooking && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onSelectForBooking(item);
                    onClose();
                  }}
                  className="px-5 py-2.5 text-xs font-black text-slate-950 bg-yellow-400 hover:bg-yellow-300 rounded-xl shadow-xs border border-yellow-300 cursor-pointer"
                >
                  Pesan Seperti Ini Untuk Usaha Saya
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
