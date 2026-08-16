import React, { useState } from 'react';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  ExternalLink, 
  X, 
  RotateCcw, 
  Save, 
  Image as ImageIcon,
  CheckCircle2,
  TrendingUp,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PortfolioItem, ServiceCategory } from '../../types';
import { INITIAL_PORTFOLIO } from '../../data/initialData';
import { ConfirmDeleteModal } from '../common/ConfirmDeleteModal';

interface AdminPortfolioProps {
  portfolio: PortfolioItem[];
  onSavePortfolio: (portfolio: PortfolioItem[]) => void;
}

export const AdminPortfolio: React.FC<AdminPortfolioProps> = ({
  portfolio,
  onSavePortfolio,
}) => {
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Delete modal state
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('Pembuatan Website');
  const [businessType, setBusinessType] = useState('');
  const [description, setDescription] = useState('');
  const [resultText, setResultText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [completionTime, setCompletionTime] = useState('4 Hari Kerja');

  const handleStartEdit = (item: PortfolioItem) => {
    setEditingItem(item);
    setIsAddingNew(false);
    setTitle(item.title);
    setClientName(item.clientName);
    setCategory(item.category);
    setBusinessType(item.businessType);
    setDescription(item.description || item.detailedDescription || item.summary || '');
    setResultText(item.result || (item.results && item.results[0]) || '');
    setImageUrl(item.imageUrl || item.thumbnailUrl || '');
    setTagsText((item.tags || item.techStack || []).join(', '));
    setDemoUrl(item.demoUrl || item.liveUrl || '');
    setCompletionTime(item.completionTime || item.completionDate || '4 Hari Kerja');
  };

  const handleStartAddNew = () => {
    setEditingItem(null);
    setIsAddingNew(true);
    setTitle('');
    setClientName('');
    setCategory('Pembuatan Website');
    setBusinessType('Kuliner / Retail / Jasa');
    setDescription('');
    setResultText('Peningkatan order masuk via WhatsApp');
    setImageUrl('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80');
    setTagsText('Landing Page, WhatsApp Form, Responsive');
    setDemoUrl('');
    setCompletionTime('3 Hari Kerja');
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !clientName) {
      alert('Mohon lengkapi Judul Proyek dan Nama Klien.');
      return;
    }

    const tags = tagsText
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const fallbackImg = imageUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80';

    if (isAddingNew) {
      const newItem: PortfolioItem = {
        id: 'port-' + Date.now(),
        title,
        clientName,
        category,
        businessType,
        thumbnailUrl: fallbackImg,
        imageUrl: fallbackImg,
        summary: description || title,
        description,
        detailedDescription: description,
        results: resultText ? [resultText] : ['Peningkatan performa operasional usaha'],
        result: resultText,
        techStack: tags,
        tags,
        liveUrl: demoUrl,
        demoUrl,
        completionDate: completionTime,
        completionTime,
      };
      onSavePortfolio([...portfolio, newItem]);
    } else if (editingItem) {
      const updated = portfolio.map(p => {
        if (p.id === editingItem.id) {
          return {
            ...p,
            title,
            clientName,
            category,
            businessType,
            thumbnailUrl: fallbackImg,
            imageUrl: fallbackImg,
            summary: description || p.summary,
            description,
            detailedDescription: description || p.detailedDescription,
            results: resultText ? [resultText] : p.results,
            result: resultText,
            techStack: tags.length > 0 ? tags : p.techStack,
            tags,
            liveUrl: demoUrl || p.liveUrl,
            demoUrl,
            completionDate: completionTime || p.completionDate,
            completionTime,
          };
        }
        return p;
      });
      onSavePortfolio(updated);
    }

    setEditingItem(null);
    setIsAddingNew(false);
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      const updated = portfolio.filter(p => p.id !== deleteTargetId);
      onSavePortfolio(updated);
      setDeleteTargetId(null);
    }
  };

  const handleConfirmReset = () => {
    onSavePortfolio(INITIAL_PORTFOLIO);
    setIsResetConfirmOpen(false);
  };

  const itemToDelete = portfolio.find(p => p.id === deleteTargetId);

  return (
    <div className="space-y-8">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-sky-100 shadow-xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <span>CMS Portofolio & Studi Kasus Klien</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-yellow-400 text-slate-950 font-bold">
              {portfolio.length} Proyek
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Kelola karya nyata, studi kasus kenaikan omzet, dan contoh implementasi sistem UMKM.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsResetConfirmOpen(true)}
            className="px-3.5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-300 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Reset Portofolio ke Bawaan"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Default</span>
          </button>

          <motion.button
            id="btn-add-new-portfolio"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleStartAddNew}
            className="px-4 py-2.5 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs shadow-sky-600/20 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Portofolio Baru</span>
          </motion.button>
        </div>
      </div>

      {/* Edit / Add Modal */}
      <AnimatePresence>
        {(isAddingNew || editingItem) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-sky-100 overflow-hidden flex flex-col max-h-[92vh]"
            >
              
              <div className="p-4 sm:p-5 border-b border-slate-150 flex items-center justify-between bg-sky-50/60">
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                  {isAddingNew ? 'Tambah Portofolio Klien Baru' : `Edit Portofolio: ${editingItem?.title}`}
                </h3>
                <button
                  onClick={() => {
                    setEditingItem(null);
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
                    <label className="font-bold text-slate-800">Judul Proyek *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Landing Page Kopi Janji Rasa"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Nama Klien / Bisnis *</label>
                    <input
                      type="text"
                      required
                      placeholder="Kedai Kopi & Roastery"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Kategori Layanan *</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-medium focus:ring-2 focus:ring-sky-500"
                    >
                      <option value="Pembuatan Website">Pembuatan Website</option>
                      <option value="Manajemen Data">Manajemen Data</option>
                      <option value="Otomatisasi & Alat">Otomatisasi & Alat</option>
                      <option value="Administrasi">Administrasi</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Sektor / Tipe Bisnis</label>
                    <input
                      type="text"
                      placeholder="Food & Beverages / Fashion / Toko Bangunan"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-800">Ringkasan Masalah & Solusi yang Dibangun</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Membantu kedai kopi memiliki web profil interaktif dengan tombol pesan via WhatsApp tanpa komisi..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Dampak / Hasil Nyata untuk Klien</label>
                    <input
                      type="text"
                      placeholder="Peningkatan order WA 45% dalam 2 minggu"
                      value={resultText}
                      onChange={(e) => setResultText(e.target.value)}
                      className="w-full px-3 py-2 bg-sky-50/50 border border-sky-300 rounded-xl font-bold text-sky-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Durasi Pengerjaan</label>
                    <input
                      type="text"
                      placeholder="3 Hari Kerja"
                      value={completionTime}
                      onChange={(e) => setCompletionTime(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-800 flex items-center gap-1">
                    <ImageIcon className="w-3.5 h-3.5 text-sky-600" />
                    <span>URL Gambar / Mockup Showcase</span>
                  </label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Tags / Fitur Utama (pisahkan dengan koma)</label>
                    <input
                      type="text"
                      placeholder="Landing Page, Katalog WA, Domain .com"
                      value={tagsText}
                      onChange={(e) => setTagsText(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-800">Link Demo / Live Web (Opsional)</label>
                    <input
                      type="url"
                      placeholder="https://example.com"
                      value={demoUrl}
                      onChange={(e) => setDemoUrl(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                    />
                  </div>
                </div>

                {/* Submit Actions */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingItem(null);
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
                    <span>Simpan Portofolio</span>
                  </button>
                </div>

              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Grid of Portfolio in Admin */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolio.map((item) => (
          <motion.div
            key={item.id}
            id={`admin-portfolio-${item.id}`}
            whileHover={{ y: -3 }}
            className="bg-white rounded-2xl border border-sky-100 overflow-hidden shadow-xs flex flex-col justify-between hover:border-sky-300 transition-all"
          >
            <div>
              <div className="h-44 w-full bg-slate-100 relative overflow-hidden group">
                <img
                  src={item.imageUrl || item.thumbnailUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-xs text-white text-[10px] font-bold">
                  {item.category}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-yellow-400 text-slate-950 text-[10px] font-extrabold border border-yellow-300">
                  {item.completionTime || item.completionDate}
                </span>
              </div>

              <div className="p-5 space-y-2.5">
                <div>
                  <span className="text-[11px] font-bold text-sky-600 uppercase tracking-wider">
                    {item.clientName} ({item.businessType})
                  </span>
                  <h3 className="font-extrabold text-base text-slate-900 mt-0.5 leading-snug">
                    {item.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2">
                  {item.description || item.summary}
                </p>

                <div className="p-2.5 bg-sky-50/70 rounded-xl border border-sky-200 text-xs font-bold text-sky-900 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-sky-600 shrink-0" />
                  <span className="truncate">{item.result || item.results?.[0]}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <Tag className="w-3 h-3" />
                <span>{(item.tags || item.techStack || []).length} tags</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleStartEdit(item)}
                  className="px-3 py-1.5 bg-white hover:bg-sky-50 text-slate-800 hover:text-sky-700 border border-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-sky-600" />
                  <span>Edit</span>
                </button>

                <button
                  id={`btn-delete-portfolio-${item.id}`}
                  onClick={() => setDeleteTargetId(item.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                  title="Hapus Portofolio"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

          </motion.div>
        ))}
      </div>

      {/* Confirmation Delete Modal */}
      <ConfirmDeleteModal
        isOpen={!!deleteTargetId}
        title="Hapus Portofolio Klien?"
        itemName={itemToDelete?.title}
        description="Portofolio ini akan dihapus dari etalase bukti karya dan website utama."
        confirmLabel="Ya, Hapus Portofolio"
        cancelLabel="Tidak, Batalkan"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />

      {/* Reset Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={isResetConfirmOpen}
        title="Kembalikan Portofolio ke Standar Default?"
        itemName="Koleksi 4 Portofolio Bawaan Dokter Web"
        description="Semua portofolio yang pernah Anda tambahkan atau sunting akan direset ke konfigurasi awal."
        confirmLabel="Ya, Reset Portofolio"
        cancelLabel="Batal"
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetConfirmOpen(false)}
      />

    </div>
  );
};
