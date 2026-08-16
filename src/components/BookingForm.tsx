import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  User, 
  Building2, 
  Phone, 
  Layers, 
  Sparkles, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppSettings, LeadConsultation, ServiceCategory, ServiceItem } from '../types';
import { generateBookingWaUrl } from '../utils/whatsapp';

interface BookingFormProps {
  settings: AppSettings;
  services: ServiceItem[];
  preselectedService?: ServiceItem | null;
  calculatorData?: { serviceName: string; totalAmount: number; selectedAddons: string[] } | null;
  onNewLeadSubmitted: (lead: LeadConsultation) => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  settings,
  services,
  preselectedService,
  calculatorData,
  onNewLeadSubmitted,
}) => {
  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [serviceCategory, setServiceCategory] = useState<ServiceCategory>('Pembuatan Website');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('srv-landing-page');
  const [estimatedBudget, setEstimatedBudget] = useState('Rp 850.000 - Rp 1.500.000');
  const [projectDetails, setProjectDetails] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastGeneratedUrl, setLastGeneratedUrl] = useState('');

  // Handle preselected service change
  useEffect(() => {
    if (preselectedService) {
      setServiceCategory(preselectedService.category);
      setSelectedServiceId(preselectedService.id);
      setEstimatedBudget(preselectedService.priceRange);
      setProjectDetails(`Tertarik dengan paket "${preselectedService.title}". Mohon info ketersediaan slot dan tahapan pengerjaan.`);
    }
  }, [preselectedService]);

  // Handle calculator data injection
  useEffect(() => {
    if (calculatorData) {
      setProjectDetails(`Hasil simulasi kalkulator paket "${calculatorData.serviceName}" dengan add-on: ${calculatorData.selectedAddons.join(', ') || 'Tanpa add-on'}. Estimasi total: Rp ${calculatorData.totalAmount.toLocaleString('id-ID')}`);
    }
  }, [calculatorData]);

  // Update budget suggestion when category or service changes
  const handleCategoryChange = (cat: ServiceCategory) => {
    setServiceCategory(cat);
    const firstService = services.find(s => s.category === cat);
    if (firstService) {
      setSelectedServiceId(firstService.id);
      setEstimatedBudget(firstService.priceRange);
    }
  };

  const handleServiceSelect = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    const s = services.find(item => item.id === serviceId);
    if (s) {
      setEstimatedBudget(s.priceRange);
    }
  };

  const selectedServiceObj = services.find(s => s.id === selectedServiceId);

  // Live preview message
  const livePreview = generateBookingWaUrl(
    settings.whatsappNumber,
    {
      fullName: fullName || '[Nama Anda]',
      whatsappNumber: whatsappNumber || '[No. WhatsApp]',
      businessName: businessName || '[Nama Usaha/Toko]',
      businessType: businessType || '[Bidang Usaha]',
      serviceCategory,
      estimatedBudget,
      projectDetails: projectDetails || '[Catatan Kebutuhan Anda]',
    },
    selectedServiceObj?.title
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !whatsappNumber || !businessName) {
      alert('Mohon lengkapi Nama, No. WhatsApp, dan Nama Usaha Anda.');
      return;
    }

    const newLead: LeadConsultation = {
      id: 'lead-' + Date.now(),
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      fullName,
      whatsappNumber,
      businessName,
      businessType: businessType || 'UMKM Umum',
      serviceCategory,
      specificServiceId: selectedServiceId,
      estimatedBudget,
      projectDetails: projectDetails || 'Konsultasi umum kebutuhan sistem/website',
      status: 'Baru',
    };

    onNewLeadSubmitted(newLead);
    setLastGeneratedUrl(livePreview.url);
    setIsSubmitted(true);

    // Open WhatsApp directly
    window.open(livePreview.url, '_blank');
  };

  return (
    <section id="booking" className="py-16 sm:py-24 bg-sky-50/20 dark:bg-slate-900/40 border-b border-sky-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-yellow-400 text-slate-950 text-xs font-black uppercase tracking-wider border border-yellow-300 shadow-xs">
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            Sistem Booking & Konsultasi WhatsApp
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight">
            Mulai Konsultasi Kebutuhan Usaha Anda
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            Isi formulir singkat di bawah ini. Sistem kami akan secara otomatis menyusun pesan WhatsApp terstruktur dan langsung menghubungkan Anda dengan tim konsultan kami.
          </p>
        </div>

        {/* Two-Column Form & Live Preview */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Column */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-sky-150 dark:border-slate-800 p-6 sm:p-8 shadow-xs transition-colors">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Nama Lengkap Anda <span className="text-rose-500">*</span></span>
                  </label>
                  <input
                    id="booking-input-name"
                    type="text"
                    required
                    placeholder="Contoh: Pak Wahyu / Bu Rina"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm focus:bg-white dark:focus:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium"
                  />
                </div>

                {/* WhatsApp Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Nomor WhatsApp Aktif <span className="text-rose-500">*</span></span>
                  </label>
                  <input
                    id="booking-input-whatsapp"
                    type="tel"
                    required
                    placeholder="Contoh: 081234567890"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm focus:bg-white dark:focus:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Business Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Nama Usaha / Toko <span className="text-rose-500">*</span></span>
                  </label>
                  <input
                    id="booking-input-business"
                    type="text"
                    required
                    placeholder="Contoh: Toko Berkah Mandiri"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm focus:bg-white dark:focus:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium"
                  />
                </div>

                {/* Business Type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-800 dark:text-slate-200">
                    Bidang / Kategori Usaha
                  </label>
                  <select
                    id="booking-select-type"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm focus:bg-white dark:focus:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium"
                  >
                    <option value="">-- Pilih Bidang Usaha --</option>
                    <option value="Kuliner / F&B">Kuliner / Makanan & Minuman (F&B)</option>
                    <option value="Fashion & Pakaian">Fashion & Pakaian</option>
                    <option value="Toko Retail / Sembako">Toko Retail / Grosir / Sembako</option>
                    <option value="Jasa & Konsultan">Jasa & Servis / Bengkel / Salon</option>
                    <option value="Klinik / Kesehatan / Herbal">Klinik / Apotek / Herbal</option>
                    <option value="Kontraktor & Properti">Kontraktor / Properti / Interior</option>
                    <option value="Ekspedisi / Logistik">Ekspedisi / Logistik</option>
                    <option value="Lainnya">Bidang Usaha Lainnya</option>
                  </select>
                </div>
              </div>

              {/* Service Category */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                  <span>Kategori Layanan yang Dibutuhkan</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Pembuatan Website', 'Manajemen Data', 'Otomatisasi & Alat', 'Administrasi'] as ServiceCategory[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`p-3 rounded-2xl text-xs font-bold text-center border transition-all cursor-pointer ${
                        serviceCategory === cat
                          ? 'bg-sky-600 text-white shadow-xs border-sky-600'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specific Service Dropdown */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-800 dark:text-slate-200">
                  Paket Layanan Spesifik
                </label>
                <select
                  id="booking-select-service"
                  value={selectedServiceId}
                  onChange={(e) => handleServiceSelect(e.target.value)}
                  className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-semibold text-slate-800 dark:text-white"
                >
                  {services
                    .filter(s => s.category === serviceCategory)
                    .map(s => (
                      <option key={s.id} value={s.id}>
                        {s.title} ({s.priceRange})
                      </option>
                    ))}
                </select>
              </div>

              {/* Estimated Budget Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-800 dark:text-slate-200">
                  Alokasi Budget yang Disiapkan
                </label>
                <input
                  type="text"
                  value={estimatedBudget}
                  onChange={(e) => setEstimatedBudget(e.target.value)}
                  placeholder="Contoh: Rp 850.000 - 1.500.000"
                  className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm focus:bg-white dark:focus:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium"
                />
              </div>

              {/* Project Details */}
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-800 dark:text-slate-200">
                  Kebutuhan Khusus / Ceritakan Usaha Anda
                </label>
                <textarea
                  rows={3}
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                  placeholder="Ceritakan gambaran fitur yang diinginkan, kendala pembukuan saat ini, atau tujuan utama pembuatan website..."
                  className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm focus:bg-white dark:focus:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-medium"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <motion.button
                  id="btn-submit-booking-form"
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 px-5 bg-yellow-400 hover:bg-yellow-300 active:bg-yellow-500 text-slate-950 font-black text-sm rounded-2xl shadow-lg shadow-yellow-400/25 flex items-center justify-center gap-2.5 transition-all border border-yellow-300 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim & Hubungkan Langsung ke WhatsApp</span>
                </motion.button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400 text-center">
                <Clock className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>Respon cepat dalam 5 - 15 menit di jam kerja (08.00 - 21.00 WIB)</span>
              </div>

            </form>
          </div>

          {/* Right Column: Live WhatsApp Format Preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-950 text-slate-100 rounded-3xl p-5 sm:p-6 shadow-xl border border-sky-900/40 space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-400 animate-pulse" />
                  <span className="text-xs font-black text-slate-200">Pratinjau Pesan WhatsApp Otomatis</span>
                </div>
                <span className="text-[10px] bg-slate-800 text-yellow-300 px-2.5 py-0.5 rounded-full font-mono font-bold">
                  Auto-Generated
                </span>
              </div>

              {/* Message Bubble simulation */}
              <div className="bg-slate-900 rounded-2xl p-4 text-xs font-mono text-slate-300 leading-relaxed whitespace-pre-wrap border border-slate-800 max-h-96 overflow-y-auto">
                {livePreview.rawText}
              </div>

              <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>Format terstruktur rapi memudahkan konsultasi langsung tepat sasaran.</span>
              </div>

            </div>

            {/* Inclusions summary */}
            <div className="bg-white dark:bg-slate-900 border border-sky-150 dark:border-slate-800 rounded-3xl p-5 text-xs text-slate-700 dark:text-slate-300 space-y-2 shadow-xs transition-colors">
              <h4 className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                Benefit Konsultasi dengan Dokter Web:
              </h4>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 pl-1">
                <li>• <strong className="text-slate-900 dark:text-white">100% Konsultasi Gratis</strong> tanpa dipungut biaya apapun.</li>
                <li>• Analisis rekomendasi paket paling hemat & efisien untuk tipe usaha Anda.</li>
                <li>• Estimasi pengerjaan akurat dan proposal rincian item jelas.</li>
                <li>• Dukungan sistem invoice formal, bayar DP 50%, dan metode pembayaran QRIS/Xendit/Transfer Bank.</li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
