import React, { useState } from 'react';
import { 
  Settings, 
  Save, 
  RotateCcw, 
  Check, 
  Building2, 
  CreditCard, 
  QrCode, 
  Phone, 
  Mail,
  ShieldCheck,
  Plus,
  Trash2
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppSettings } from '../../types';
import { DEFAULT_APP_SETTINGS } from '../../data/initialData';
import { ConfirmDeleteModal } from '../common/ConfirmDeleteModal';

interface AdminSettingsProps {
  settings: AppSettings;
  onSaveSettings: (settings: AppSettings) => void;
  onResetAllData: () => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({
  settings,
  onSaveSettings,
  onResetAllData,
}) => {
  const [formData, setFormData] = useState<AppSettings>(settings);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isResetAllConfirmOpen, setIsResetAllConfirmOpen] = useState(false);
  const [deleteBankIndex, setDeleteBankIndex] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleAddBank = () => {
    setFormData({
      ...formData,
      bankAccounts: [
        ...formData.bankAccounts,
        { bank: 'Bank Baru', accountNumber: '000000000', accountHolder: 'NAMA PEMILIK' }
      ]
    });
  };

  const handleConfirmRemoveBank = () => {
    if (deleteBankIndex !== null) {
      const updated = formData.bankAccounts.filter((_, i) => i !== deleteBankIndex);
      setFormData({ ...formData, bankAccounts: updated });
      setDeleteBankIndex(null);
    }
  };

  const handleBankChange = (index: number, field: string, val: string) => {
    const updated = [...formData.bankAccounts];
    updated[index] = { ...updated[index], [field]: val };
    setFormData({ ...formData, bankAccounts: updated });
  };

  const handleConfirmResetAll = () => {
    onResetAllData();
    setIsResetAllConfirmOpen(false);
  };

  const bankToDelete = deleteBankIndex !== null ? formData.bankAccounts[deleteBankIndex] : null;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      <div className="flex items-center justify-between bg-white p-6 rounded-2xl border border-sky-100 shadow-xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Settings className="w-5 h-5 text-sky-600" />
            <span>Pengaturan Identitas & Rekening Pembayaran</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Konfigurasi nomor WhatsApp tujuan pesan booking, nama brand, dan nomor rekening invoice.
          </p>
        </div>

        {savedSuccess && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-yellow-400 text-slate-950 rounded-xl text-xs font-bold shadow-xs border border-yellow-300"
          >
            <Check className="w-4 h-4 text-slate-950" />
            <span>Tersimpan!</span>
          </motion.span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-xs">
        
        {/* Brand & Contact Info */}
        <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-slate-900 pb-2 border-b border-slate-150">
            Identitas Usaha & Kontak WhatsApp
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-800">Nama Brand / Usaha</label>
              <input
                type="text"
                value={formData.brandName}
                onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-bold focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-800">Tagline Slogan</label>
              <input
                type="text"
                value={formData.brandTagline}
                onChange={(e) => setFormData({ ...formData, brandTagline: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-800 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-sky-600" />
                <span>Nomor WhatsApp Penerima Booking (Tanpa tanda +) *</span>
              </label>
              <input
                type="text"
                required
                placeholder="6281234567890"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                className="w-full px-3 py-2 bg-sky-50/50 border border-sky-300 rounded-xl font-mono font-bold text-sky-800 focus:ring-2 focus:ring-sky-500"
              />
              <p className="text-[11px] text-slate-400">Pesan dari formulir klien akan otomatis dikirim ke nomor WhatsApp ini.</p>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-800 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-sky-600" />
                <span>Email Resmi</span>
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-800">Alamat / Lokasi Usaha</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Bank & QRIS Settings */}
        <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-150">
            <h3 className="font-extrabold text-sm text-slate-900">
              Daftar Rekening Bank & QRIS Invoice
            </h3>
            <button
              type="button"
              onClick={handleAddBank}
              className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-800 rounded-xl text-xs font-bold flex items-center gap-1 border border-sky-200 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Rekening</span>
            </button>
          </div>

          <div className="space-y-3">
            {formData.bankAccounts.map((bank, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <div className="sm:col-span-4 space-y-1">
                  <label className="font-semibold text-slate-600">Nama Bank</label>
                  <input
                    type="text"
                    value={bank.bank}
                    onChange={(e) => handleBankChange(idx, 'bank', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-medium"
                  />
                </div>
                <div className="sm:col-span-4 space-y-1">
                  <label className="font-semibold text-slate-600">Nomor Rekening</label>
                  <input
                    type="text"
                    value={bank.accountNumber}
                    onChange={(e) => handleBankChange(idx, 'accountNumber', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-mono font-bold"
                  />
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <label className="font-semibold text-slate-600">Atas Nama (A/N)</label>
                  <input
                    type="text"
                    value={bank.accountHolder}
                    onChange={(e) => handleBankChange(idx, 'accountHolder', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl"
                  />
                </div>
                <div className="sm:col-span-1 flex justify-end pt-4 sm:pt-0">
                  <button
                    type="button"
                    onClick={() => setDeleteBankIndex(idx)}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-xl cursor-pointer"
                    title="Hapus Rekening"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* QRIS Image URL */}
          <div className="space-y-1 pt-2">
            <label className="font-bold text-slate-800 flex items-center gap-1">
              <QrCode className="w-3.5 h-3.5 text-sky-600" />
              <span>URL Gambar QRIS DANA Bisnis</span>
            </label>
            <input
              type="url"
              value={formData.qrisImageUrl}
              onChange={(e) => setFormData({ ...formData, qrisImageUrl: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono text-[11px]"
            />
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => setIsResetAllConfirmOpen(true)}
            className="px-4 py-2.5 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 rounded-xl font-semibold border border-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Semua Data ke Default</span>
          </button>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-md shadow-sky-600/20 flex items-center gap-2 cursor-pointer transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Pengaturan</span>
          </motion.button>
        </div>

      </form>

      {/* Delete Bank Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={deleteBankIndex !== null}
        title="Hapus Rekening Bank?"
        itemName={bankToDelete ? `${bankToDelete.bank} - ${bankToDelete.accountNumber} a/n ${bankToDelete.accountHolder}` : undefined}
        description="Rekening ini tidak akan ditampilkan lagi pada template faktur dan invoice pembayaran."
        confirmLabel="Ya, Hapus Rekening"
        cancelLabel="Batal"
        onConfirm={handleConfirmRemoveBank}
        onCancel={() => setDeleteBankIndex(null)}
      />

      {/* Reset All Data Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={isResetAllConfirmOpen}
        title="Reset Seluruh Data Aplikasi?"
        itemName="Dokter Web CMS & Database"
        description="Peringatan: Seluruh data (Layanan, Portofolio, Leads Masuk, Invoice & Pengaturan) akan dikembalikan ke data awal bawaan sistem."
        confirmLabel="Ya, Reset Semua Data"
        cancelLabel="Batal / Tidak"
        onConfirm={handleConfirmResetAll}
        onCancel={() => setIsResetAllConfirmOpen(false)}
      />

    </div>
  );
};
