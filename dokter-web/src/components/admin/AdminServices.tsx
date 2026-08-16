import React, { useState } from 'react';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Globe, 
  ShoppingBag, 
  FileSpreadsheet, 
  BarChart3, 
  Zap, 
  FileText,
  Clock,
  Sparkles,
  Save,
  RotateCcw,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceCategory, ServiceItem } from '../../types';
import { INITIAL_SERVICES } from '../../data/initialData';
import { ConfirmDeleteModal } from '../common/ConfirmDeleteModal';

interface AdminServicesProps {
  services: ServiceItem[];
  onSaveServices: (services: ServiceItem[]) => void;
}

export const AdminServices: React.FC<AdminServicesProps> = ({
  services,
  onSaveServices,
}) => {
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Delete modal state
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  // Form State
  const [category, setCategory] = useState<ServiceCategory>('Pembuatan Website');
  const [title, setTitle] = useState('');
  const [priceRange, setPriceRange] = useState('Rp 850.000 - Rp 1.500.000');
  const [minPrice, setMinPrice] = useState(850000);
  const [maxPrice, setMaxPrice] = useState(1500000);
  const [description, setDescription] = useState('');
  const [deliverablesText, setDeliverablesText] = useState('');
  const [includedNotice, setIncludedNotice] = useState('Termasuk sewa domain & cloud hosting standar 1 tahun');
  const [badge, setBadge] = useState('');
  const [iconName, setIconName] = useState('Globe');
  const [isPopular, setIsPopular] = useState(false);
  const [estimatedDuration, setEstimatedDuration] = useState('3 - 5 Hari Kerja');

  const handleStartEdit = (service: ServiceItem) => {
    setEditingService(service);
    setIsAddingNew(false);
    setCategory(service.category);
    setTitle(service.title);
    setPriceRange(service.priceRange);
    setMinPrice(service.minPrice);
    setMaxPrice(service.maxPrice);
    setDescription(service.description);
    setDeliverablesText(service.deliverables.join('\n'));
    setIncludedNotice(service.includedNotice || '');
    setBadge(service.badge || '');
    setIconName(service.iconName);
    setIsPopular(!!service.isPopular);
    setEstimatedDuration(service.estimatedDuration);
  };

  const handleStartAddNew = () => {
    setEditingService(null);
    setIsAddingNew(true);
    setCategory('Pembuatan Website');
    setTitle('');
    setPriceRange('Rp 500.000 - Rp 1.000.000');
    setMinPrice(500000);
    setMaxPrice(1000000);
    setDescription('');
    setDeliverablesText('Fitur 1\nFitur 2\nGaransi 30 Hari');
    setIncludedNotice('Termasuk garansi dan panduan pemakaian');
    setBadge('Paket Baru');
    setIconName('Globe');
    setIsPopular(false);
    setEstimatedDuration('3 Hari Kerja');
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !priceRange) {
      alert('Mohon isi Judul Layanan dan Range Harga.');
      return;
    }

    const deliverables = deliverablesText
      .split('\n')
      .map(item => item.trim())
      .filter(Boolean);

    if (isAddingNew) {
      const newService: ServiceItem = {
        id: 'srv-' + Date.now(),
        category,
        title,
        priceRange,
        minPrice,
        maxPrice,
        description,
        deliverables,
        includedNotice,
        badge,
        iconName,
        isPopular,
        estimatedDuration,
      };
      onSaveServices([...services, newService]);
    } else if (editingService) {
      const updated = services.map(s => {
        if (s.id === editingService.id) {
          return {
            ...s,
            category,
            title,
            priceRange,
            minPrice,
            maxPrice,
            description,
            deliverables,
            includedNotice,
            badge,
            iconName,
            isPopular,
            estimatedDuration,
          };
        }
        return s;
      });
      onSaveServices(updated);
    }

    setEditingService(null);
    setIsAddingNew(false);
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      const updated = services.filter(s => s.id !== deleteTargetId);
      onSaveServices(updated);
      setDeleteTargetId(null);
    }
  };

  const handleConfirmReset = () => {
    onSaveServices(INITIAL_SERVICES);
    setIsResetConfirmOpen(false);
  };

  const serviceToDelete = services.find(s => s.id === deleteTargetId);

  return (
    <div className="space-y-8">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-sky-100 shadow-xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span>CMS Manajemen Layanan & Tarif</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-yellow-400 text-slate-950 font-bold">
              {services.length} Paket
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Ubah harga, tambah paket baru, atau perbarui rincian deliverable yang tampil di website.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsResetConfirmOpen(true)}
            className="px-3.5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-300 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Reset ke Layanan Awal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Default</span>
          </button>

          <motion.button
            id="btn-add-new-service"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleStartAddNew}
            className="px-4 py-2.5 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs shadow-sky-600/20 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Layanan Baru</span>
          </motion.button>
        </div>
      </div>

      {/* Edit / Add Modal Form */}
      <AnimatePresence>
        {(isAddingNew || editingService) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-sky-100 overflow-hidden flex flex-col max-h-[92vh]"
            >
              
              <div className="p-4 sm:p-5 border-b border-slate-150 flex items-center justify-between bg-sky-50/60">
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                  {isAddingNew ? 'Tambah Paket Layanan Baru' : `Edit Layanan: ${editingService?.title}`}
                </h3>
                <button
                  onClick={() => {
                    setEditingService(null);
                    setIsAddingNew(false);
                  }}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveForm} className="p-6 overflow-y-auto space-y-4 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Kategori Layanan *</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-medium focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    >
                      <option value="Pembuatan Website">Pembuatan Website</option>
                      <option value="Manajemen Data">Manajemen Data</option>
                      <option value="Otomatisasi & Alat">Otomatisasi & Alat</option>
                      <option value="Administrasi">Administrasi</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Judul Layanan *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Landing Page Bisnis UMKM"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1 sm:col-span-1">
                    <label className="font-bold text-slate-800">Tampilan Range Tarif *</label>
                    <input
                      type="text"
                      required
                      placeholder="Rp 850.000 - Rp 1.500.000"
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-full px-3 py-2 bg-sky-50/50 border border-sky-300 rounded-xl font-mono font-bold text-sky-800 focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Harga Min (Rp)</label>
                    <input
                      type="number"
                      value={minPrice}
                      onChange={(e) => setMinPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Harga Max (Rp)</label>
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-800">Deskripsi Ringkas</label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Penjelasan manfaat dan solusi layanan ini untuk UMKM..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-800">
                    Detail Deliverables / Yang Didapatkan Klien (1 item per baris)
                  </label>
                  <textarea
                    rows={5}
                    value={deliverablesText}
                    onChange={(e) => setDeliverablesText(e.target.value)}
                    placeholder="Gratis Domain .com 1 Tahun&#10;Cloud Hosting Kilat&#10;Garansi 30 Hari"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Keterangan Inklusi Domain/Hosting</label>
                    <input
                      type="text"
                      placeholder="Sudah termasuk sewa domain & hosting 1 tahun..."
                      value={includedNotice}
                      onChange={(e) => setIncludedNotice(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Estimasi Durasi Pengerjaan</label>
                    <input
                      type="text"
                      placeholder="3 - 5 Hari Kerja"
                      value={estimatedDuration}
                      onChange={(e) => setEstimatedDuration(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 items-center pt-2">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Label / Badge</label>
                    <input
                      type="text"
                      placeholder="Contoh: Paling Populer"
                      value={badge}
                      onChange={(e) => setBadge(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Ikon Layanan</label>
                    <select
                      value={iconName}
                      onChange={(e) => setIconName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    >
                      <option value="Globe">Globe (Website)</option>
                      <option value="ShoppingBag">ShoppingBag (E-Commerce)</option>
                      <option value="FileSpreadsheet">FileSpreadsheet (Rekap Data)</option>
                      <option value="BarChart3">BarChart3 (Dashboard)</option>
                      <option value="Zap">Zap (Robot Bookmarklet)</option>
                      <option value="FileText">FileText (Excel Kasir)</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 pt-4">
                    <input
                      type="checkbox"
                      id="isPopularCheck"
                      checked={isPopular}
                      onChange={(e) => setIsPopular(e.target.checked)}
                      className="w-4 h-4 text-sky-600 rounded focus:ring-sky-500"
                    />
                    <label htmlFor="isPopularCheck" className="font-bold text-slate-800 cursor-pointer">
                      Sorot Sebagai Populer
                    </label>
                  </div>
                </div>

                {/* Submit / Cancel Actions */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingService(null);
                      setIsAddingNew(false);
                    }}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm shadow-sky-600/20"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Perubahan</span>
                  </button>
                </div>

              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Services List Cards in Admin */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((s) => (
          <motion.div
            key={s.id}
            id={`admin-service-${s.id}`}
            whileHover={{ y: -2 }}
            className="p-6 bg-white rounded-2xl border border-sky-100 shadow-xs flex flex-col justify-between space-y-4 hover:border-sky-300 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
                  {s.category}
                </span>
                <div className="flex items-center gap-1.5">
                  {s.isPopular && (
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-yellow-400 text-slate-950 border border-yellow-300 shadow-2xs">
                      Populer
                    </span>
                  )}
                  <span className="text-xs text-slate-400">{s.estimatedDuration}</span>
                </div>
              </div>

              <div>
                <h3 className="font-extrabold text-base text-slate-900">{s.title}</h3>
                <div className="text-sky-700 font-extrabold text-sm sm:text-base mt-0.5">
                  {s.priceRange}
                </div>
                <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{s.description}</p>
              </div>

              {/* Deliverables snippet */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 text-xs text-slate-700 space-y-1">
                <span className="font-bold block text-slate-800 text-[11px]">Rincian Deliverable ({s.deliverables.length}):</span>
                {s.deliverables.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 truncate">
                    <Check className="w-3 h-3 text-sky-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
                {s.deliverables.length > 3 && (
                  <span className="text-[10px] text-slate-400 block pt-0.5">
                    +{s.deliverables.length - 3} item lainnya
                  </span>
                )}
              </div>
            </div>

            {/* Admin Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                onClick={() => handleStartEdit(s)}
                className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-sky-600" />
                <span>Edit Paket</span>
              </button>

              <button
                id={`btn-delete-service-${s.id}`}
                onClick={() => setDeleteTargetId(s.id)}
                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                title="Hapus Layanan"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

          </motion.div>
        ))}
      </div>

      {/* Reusable Confirmation Delete Modal */}
      <ConfirmDeleteModal
        isOpen={!!deleteTargetId}
        title="Hapus Paket Layanan?"
        itemName={serviceToDelete?.title}
        description="Paket layanan ini akan dihapus dari daftar katalog publik dan formulir booking konsultasi."
        confirmLabel="Ya, Hapus Layanan"
        cancelLabel="Tidak, Batalkan"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />

      {/* Reset Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={isResetConfirmOpen}
        title="Kembalikan Layanan ke Standar Default?"
        itemName="Daftar 6 Layanan Bawaan Dokter Web"
        description="Semua penyesuaian harga dan paket yang pernah Anda tambahkan akan direset ke konfigurasi awal."
        confirmLabel="Ya, Reset ke Default"
        cancelLabel="Batal"
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetConfirmOpen(false)}
      />

    </div>
  );
};
