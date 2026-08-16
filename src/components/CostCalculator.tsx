import React, { useState } from 'react';
import { 
  Calculator, 
  Check, 
  Sparkles, 
  ArrowRight, 
  MessageSquare, 
  ShieldCheck,
  Zap,
  Gift
} from 'lucide-react';
import { motion } from 'motion/react';
import { formatRupiah } from '../utils/currency';
import { AppSettings } from '../types';
import { cleanPhone } from '../utils/whatsapp';

interface CostCalculatorProps {
  settings: AppSettings;
  onProceedToBooking: (estimatedData: { serviceName: string; totalAmount: number; selectedAddons: string[] }) => void;
}

interface BaseOption {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  description: string;
  includesHosting: boolean;
}

const BASE_OPTIONS: BaseOption[] = [
  {
    id: 'base-landing',
    name: 'Landing Page / Profil Bisnis UMKM',
    category: 'Pembuatan Website',
    basePrice: 850000,
    description: 'Termasuk Domain & Hosting 1 Thn, 1 Halaman konversi responsif, Google Maps, Tombol WA.',
    includesHosting: true,
  },
  {
    id: 'base-ecommerce',
    name: 'Toko Online E-Commerce / Katalog WA',
    category: 'Pembuatan Website',
    basePrice: 1500000,
    description: 'Termasuk Domain & Hosting 1 Thn, Etalase Produk Unlimited, Checkout Keranjang WA, Hitung Ongkir.',
    includesHosting: true,
  },
  {
    id: 'base-data-rekap',
    name: 'Data Entry & Rekapitulasi Pembukuan',
    category: 'Manajemen Data',
    basePrice: 200000,
    description: 'Input & rekap nota/struk fisik ke spreadsheet rapi, validasi data, formula otomatis.',
    includesHosting: false,
  },
  {
    id: 'base-dashboard',
    name: 'Dashboard Visualisasi Kinerja (Looker / Sheets)',
    category: 'Manajemen Data',
    basePrice: 650000,
    description: 'Grafik omzet real-time, top produk, tren profit harian/bulanan interaktif dari POS kasir.',
    includesHosting: false,
  },
  {
    id: 'base-bookmarklet',
    name: 'Robot Bookmarklet Input Form Web Otomatis',
    category: 'Otomatisasi & Alat',
    basePrice: 400000,
    description: 'Skrip 1-klik di bookmark browser untuk auto-fill form website berulang tanpa instalasi software.',
    includesHosting: false,
  },
  {
    id: 'base-excel-faktur',
    name: 'Template Excel Faktur, Kasir & Stok Otomatis',
    category: 'Administrasi',
    basePrice: 250000,
    description: 'File spreadsheet siap pakai dengan cetak invoice otomatis, rekap kas harian, dan peringatan stok menipis.',
    includesHosting: false,
  },
];

interface AddonOption {
  id: string;
  name: string;
  price: number;
  description: string;
}

const ADDON_OPTIONS: AddonOption[] = [
  {
    id: 'addon-express',
    name: 'Pengerjaan Kilat Express (48 Jam Kerja)',
    price: 200000,
    description: 'Proyek diprioritaskan selesai dalam 2 hari kerja.',
  },
  {
    id: 'addon-gmaps',
    name: 'Setup & Optimasi Google Profil Bisnis (Maps)',
    price: 150000,
    description: 'Mendaftarkan lokasi usaha di Google Maps agar mudah dicari pelanggan sekitar.',
  },
  {
    id: 'addon-multi-wa',
    name: 'Tombol Rotasi WhatsApp Multi-Admin',
    price: 100000,
    description: 'Membagi pesan masuk secara merata ke beberapa nomor customer service Anda.',
  },
  {
    id: 'addon-banner',
    name: 'Paket 3 Desain Banner Promosi / Slide Promo',
    price: 100000,
    description: 'Desain visual promosi produk siap tayang di website & status WA.',
  },
  {
    id: 'addon-training',
    name: 'Sesi Training Private 1-on-1 via Zoom (45 Menit)',
    price: 100000,
    description: 'Panduan langsung tanya jawab sampai paham cara mengelola sistem/website Anda.',
  },
];

export const CostCalculator: React.FC<CostCalculatorProps> = ({
  settings,
  onProceedToBooking,
}) => {
  const [selectedBaseId, setSelectedBaseId] = useState<string>('base-landing');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [clientName, setClientName] = useState<string>('');
  const [businessName, setBusinessName] = useState<string>('');

  const selectedBase = BASE_OPTIONS.find(b => b.id === selectedBaseId) || BASE_OPTIONS[0];

  const toggleAddon = (id: string) => {
    setSelectedAddonIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = ADDON_OPTIONS.find(a => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const totalEstimate = selectedBase.basePrice + addonsTotal;
  const downPayment = Math.round(totalEstimate * 0.5);

  const handleSendEstimateToWa = () => {
    const targetPhone = cleanPhone(settings.whatsappNumber);
    const selectedAddonNames = selectedAddonIds
      .map(id => ADDON_OPTIONS.find(a => a.id === id)?.name)
      .filter(Boolean);

    const text = `*SIMULASI ESTIMASI BUDGET - DOKTER WEB* 🧮

Halo Tim Dokter Web, saya telah menghitung estimasi paket kebutuhan usaha saya:

👤 *Nama:* ${clientName || 'Calon Klien'}
🏢 *Usaha:* ${businessName || 'UMKM Indonesia'}

📦 *Paket Utama:* ${selectedBase.name}
💰 *Biaya Paket:* ${formatRupiah(selectedBase.basePrice)}
${selectedBase.includesHosting ? '✅ _(Termasuk Domain & Cloud Hosting 1 Tahun)_' : ''}

🛠️ *Opsi Tambahan yang Dipilih:*
${selectedAddonNames.length > 0 ? selectedAddonNames.map(n => `• ${n}`).join('\n') : '- Tidak ada tambahan'}

💵 *TOTAL ESTIMASI:* *${formatRupiah(totalEstimate)}*
💳 *Estimasi DP 50%:* *${formatRupiah(downPayment)}*

---
_Mohon konfirmasi ketersediaan slot pengerjaan dan rincian selanjutnya. Terima kasih!_`;

    window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleApplyToBookingForm = () => {
    const selectedAddonNames = selectedAddonIds
      .map(id => ADDON_OPTIONS.find(a => a.id === id)?.name)
      .filter(Boolean) as string[];

    onProceedToBooking({
      serviceName: selectedBase.name,
      totalAmount: totalEstimate,
      selectedAddons: selectedAddonNames,
    });
  };

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-gradient-to-b from-sky-950 via-slate-900 to-sky-950 text-white border-b border-sky-900 relative overflow-hidden">
      {/* Background glow in Light Blue & Yellow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-900/90 border border-sky-700 text-sky-200 text-xs font-black uppercase tracking-wider shadow-xs">
            <Calculator className="w-4 h-4 text-yellow-400" />
            Kalkulator & Estimator Budget Interaktif
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Hitung Rincian Biaya Sesuai Kebutuhan Anda
          </h2>
          <p className="text-sky-200/80 text-sm sm:text-base leading-relaxed">
            Sesuaikan paket utama dengan opsi tambahan yang Anda perlukan. Transparan, fleksibel, dan langsung dapatkan simulasi DP 50%.
          </p>
        </div>

        {/* Calculator Interactive Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Selectors */}
          <div className="lg:col-span-7 space-y-8 bg-sky-900/30 border border-sky-800/60 p-6 sm:p-8 rounded-3xl backdrop-blur-xs">
            
            {/* Step 1: Base Service Selection */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-yellow-400 text-slate-950 text-xs flex items-center justify-center font-black">1</span>
                  Pilih Layanan Utama:
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {BASE_OPTIONS.map((base) => {
                  const isSelected = selectedBaseId === base.id;
                  return (
                    <motion.div
                      key={base.id}
                      id={`calc-base-${base.id}`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedBaseId(base.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-sky-800/90 border-yellow-400 ring-2 ring-yellow-400/40 shadow-lg'
                          : 'bg-slate-900/70 border-sky-800/60 hover:bg-sky-800/40 text-sky-100'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase text-sky-300">
                          {base.category}
                        </span>
                        <span className="font-black text-sm text-yellow-300">
                          {formatRupiah(base.basePrice)}
                        </span>
                      </div>
                      <h4 className="font-black text-xs sm:text-sm text-white mt-1">
                        {base.name}
                      </h4>
                      <p className="text-[11px] text-sky-200/70 mt-1 line-clamp-2">
                        {base.description}
                      </p>
                      {base.includesHosting && (
                        <div className="mt-2 text-[10px] text-yellow-300 flex items-center gap-1 font-bold">
                          <Check className="w-3 h-3 text-yellow-400" />
                          <span>Termasuk Domain & Hosting 1 Thn</span>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Add-on Options */}
            <div className="space-y-4 pt-4 border-t border-sky-800/80">
              <h3 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-yellow-400 text-slate-950 text-xs flex items-center justify-center font-black">2</span>
                Pilih Opsi Tambahan / Add-ons (Opsional):
              </h3>

              <div className="space-y-2.5">
                {ADDON_OPTIONS.map((addon) => {
                  const isChecked = selectedAddonIds.includes(addon.id);
                  return (
                    <motion.div
                      key={addon.id}
                      id={`calc-addon-${addon.id}`}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between gap-3 transition-all ${
                        isChecked
                          ? 'bg-sky-800/90 border-yellow-400 shadow-md'
                          : 'bg-slate-900/60 border-sky-800/60 hover:bg-sky-800/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-lg flex items-center justify-center border transition-colors ${
                          isChecked ? 'bg-yellow-400 border-yellow-300 text-slate-950 font-bold' : 'border-sky-700 bg-sky-950'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-white">
                            {addon.name}
                          </div>
                          <div className="text-[11px] text-sky-200/70">
                            {addon.description}
                          </div>
                        </div>
                      </div>
                      <div className="text-xs sm:text-sm font-black text-yellow-300 whitespace-nowrap">
                        +{formatRupiah(addon.price)}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Live Summary Card */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-sky-100 dark:border-slate-800 space-y-5 sticky top-24 transition-colors">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-black text-lg text-slate-900 dark:text-white">Ringkasan Estimasi</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Kalkulasi biaya riil & termin</p>
              </div>
              <span className="p-2 bg-yellow-100 dark:bg-yellow-950 text-slate-950 dark:text-yellow-400 rounded-2xl border border-yellow-200 dark:border-yellow-900">
                <Sparkles className="w-5 h-5" />
              </span>
            </div>

            {/* Selected Package Breakdown */}
            <div className="space-y-3 text-xs">
              <div className="flex items-start justify-between gap-3 pb-2 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">{selectedBase.name}</span>
                  <span className="text-[11px] text-sky-700 dark:text-sky-400 font-semibold">
                    {selectedBase.includesHosting ? 'Termasuk Domain & Hosting 1 Thn' : 'Paket Standar'}
                  </span>
                </div>
                <span className="font-black text-slate-900 dark:text-white whitespace-nowrap">
                  {formatRupiah(selectedBase.basePrice)}
                </span>
              </div>

              {selectedAddonIds.length > 0 && (
                <div className="space-y-1.5 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                    Opsi Tambahan ({selectedAddonIds.length}):
                  </span>
                  {selectedAddonIds.map(id => {
                    const add = ADDON_OPTIONS.find(a => a.id === id);
                    if (!add) return null;
                    return (
                      <div key={id} className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                        <span className="truncate pr-2 font-medium">• {add.name}</span>
                        <span className="font-bold whitespace-nowrap text-slate-800 dark:text-slate-200">{formatRupiah(add.price)}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Total Display */}
            <div className="p-4 bg-sky-50 dark:bg-slate-800/80 rounded-2xl border border-sky-150 dark:border-slate-700 space-y-2">
              <div className="flex items-center justify-between text-xs text-sky-950 dark:text-sky-200">
                <span className="font-bold">Total Estimasi Biaya:</span>
                <span className="text-xl font-black text-sky-700 dark:text-sky-400">
                  {formatRupiah(totalEstimate)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-sky-200 dark:border-slate-700">
                <span className="font-medium">Estimasi DP Mulai (50%):</span>
                <span className="font-black text-slate-900 dark:text-white text-sm">
                  {formatRupiah(downPayment)}
                </span>
              </div>
            </div>

            {/* Quick Name / Business Inputs */}
            <div className="space-y-2 text-xs">
              <input
                type="text"
                placeholder="Nama Anda (Opsional)"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
              />
              <input
                type="text"
                placeholder="Nama Usaha / Toko (Opsional)"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
              />
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <motion.button
                id="btn-calc-send-wa"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSendEstimateToWa}
                className="w-full py-3.5 px-4 bg-yellow-400 hover:bg-yellow-300 active:bg-yellow-500 text-slate-950 font-black text-xs sm:text-sm rounded-2xl shadow-md shadow-yellow-400/20 flex items-center justify-center gap-2 transition-all border border-yellow-300 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Kirim Rincian Ini ke WA Dokter Web</span>
              </motion.button>

              <button
                id="btn-calc-fill-booking"
                onClick={handleApplyToBookingForm}
                className="w-full py-2.5 px-4 bg-sky-50 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-slate-700 text-sky-800 dark:text-sky-300 font-bold text-xs rounded-2xl border border-sky-200 dark:border-slate-700 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Gunakan di Form Booking Lengkap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>Bebas Konsultasi & Tanpa Biaya Siluman</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
