import React, { useState } from 'react';
import { 
  Globe, 
  ShoppingBag, 
  FileSpreadsheet, 
  BarChart3, 
  Zap, 
  FileText, 
  Check, 
  Clock, 
  Sparkles, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceCategory, ServiceItem } from '../types';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectServiceForBooking: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectServiceForBooking,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories: { label: string; value: string }[] = [
    { label: 'Semua Layanan', value: 'all' },
    { label: 'Pembuatan Website', value: 'Pembuatan Website' },
    { label: 'Manajemen Data', value: 'Manajemen Data' },
    { label: 'Otomatisasi & Alat', value: 'Otomatisasi & Alat' },
    { label: 'Administrasi', value: 'Administrasi' },
  ];

  const filteredServices = selectedCategory === 'all'
    ? services
    : services.filter(s => s.category === selectedCategory);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-5 h-5" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5" />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-5 h-5" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'FileText': return <FileText className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 bg-sky-50/30 dark:bg-slate-900/50 border-b border-sky-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-yellow-400 text-slate-950 text-xs font-black uppercase tracking-wider border border-yellow-300 shadow-xs">
            Struktur Layanan & Estimasi Tarif
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight">
            Paket Digital & IT Berkualitas Khusus UMKM
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            Harga transparan, terjangkau, dan tanpa biaya siluman. Seluruh paket pembuatan website sudah termasuk alokasi sewa domain dan cloud hosting standar untuk 1 tahun pertama.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <motion.button
                key={cat.value}
                id={`filter-category-${cat.value.toLowerCase().replace(/\s+/g, '-')}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-white border border-sky-150 dark:border-slate-700'
                }`}
              >
                {cat.label}
              </motion.button>
            );
          })}
        </div>

        {/* Services Cards Grid with motion */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          <AnimatePresence>
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                id={`service-card-${service.id}`}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`bg-white dark:bg-slate-900 rounded-3xl border transition-all flex flex-col justify-between overflow-hidden relative shadow-xs ${
                  service.isPopular
                    ? 'border-sky-400 dark:border-sky-500 shadow-md ring-2 ring-sky-400/30'
                    : 'border-sky-100 dark:border-slate-800 hover:border-sky-300 dark:hover:border-slate-700'
                }`}
              >
                {/* Popular Badge */}
                {service.badge && (
                  <div className="absolute top-0 right-0">
                    <div className={`text-[11px] font-black px-3.5 py-1.5 rounded-bl-2xl uppercase tracking-wider ${
                      service.isPopular 
                        ? 'bg-yellow-400 text-slate-950 border-b border-l border-yellow-300' 
                        : 'bg-sky-700 text-white'
                    }`}>
                      {service.badge}
                    </div>
                  </div>
                )}

                {/* Card Body */}
                <div className="p-6 sm:p-7 space-y-5">
                  
                  {/* Category & Icon */}
                  <div className="flex items-center gap-3.5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs ${
                      service.isPopular 
                        ? 'bg-sky-600 text-white' 
                        : 'bg-sky-50 dark:bg-slate-800 text-sky-700 dark:text-sky-400 border border-sky-150 dark:border-slate-700'
                    }`}>
                      {getServiceIcon(service.iconName)}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
                        {service.category}
                      </span>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white leading-snug">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* Price Display */}
                  <div className="p-4 bg-sky-50/60 dark:bg-slate-800/60 rounded-2xl border border-sky-150 dark:border-slate-700">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold block">Estimasi Tarif Proyek:</span>
                    <div className="text-xl sm:text-2xl font-black text-sky-800 dark:text-sky-300 tracking-tight mt-0.5">
                      {service.priceRange}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">
                      <Clock className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                      <span>Pengerjaan: {service.estimatedDuration}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-black text-slate-900 dark:text-white block">
                      Detail Layanan yang Diberikan:
                    </span>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <Check className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 mt-0.5 shrink-0" />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Included Notice (Domain & Hosting, etc.) */}
                  {service.includedNotice && (
                    <div className="p-3 rounded-2xl bg-yellow-50 dark:bg-yellow-950/40 border border-yellow-200 dark:border-yellow-900 text-[11px] text-yellow-950 dark:text-yellow-300 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-yellow-700 dark:text-yellow-400 shrink-0 mt-0.5" />
                      <span className="leading-snug font-bold">{service.includedNotice}</span>
                    </div>
                  )}
                </div>

                {/* Card Footer Action */}
                <div className="p-6 bg-sky-50/40 dark:bg-slate-800/40 border-t border-sky-100 dark:border-slate-800 mt-4">
                  <motion.button
                    id={`btn-order-service-${service.id}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectServiceForBooking(service)}
                    className={`w-full py-3 px-4 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      service.isPopular
                        ? 'bg-yellow-400 hover:bg-yellow-300 text-slate-950 shadow-md shadow-yellow-400/20 border border-yellow-300'
                        : 'bg-sky-600 hover:bg-sky-700 text-white shadow-sm shadow-sky-600/20'
                    }`}
                  >
                    <span>Pilih & Konsultasi Layanan Ini</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Comparison Summary Banner in Clean Sky/Yellow Accent */}
        <div className="mt-14 bg-white dark:bg-slate-900 rounded-3xl border border-sky-150 dark:border-slate-800 p-6 sm:p-8 shadow-xs transition-colors">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-sky-100 dark:divide-slate-800">
            
            <div className="space-y-2 md:pr-6 pt-4 md:pt-0">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Apakah Ada Biaya Tersembunyi?</h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Tidak ada. Semua estimasi pembuatan website sudah mencakup domain standar (.com/.id) dan hosting 1 tahun. Anda hanya perlu renewal tahun depan.
              </p>
            </div>

            <div className="space-y-2 md:px-6 pt-4 md:pt-0">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Bisa Bayar Sistem Termin / DP?</h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Sangat bisa! Anda cukup membayar DP 50% di awal, dan pelunasan 50% sisanya setelah website atau sistem selesai ditinjau dan siap tayang.
              </p>
            </div>

            <div className="space-y-2 md:pl-6 pt-4 md:pt-0">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Kustomisasi Sesuai Kebutuhan</h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Punya kebutuhan fitur khusus atau data dengan volume ratusan ribu baris? Gunakan fitur kalkulator atau chat langsung untuk penawaran khusus.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
