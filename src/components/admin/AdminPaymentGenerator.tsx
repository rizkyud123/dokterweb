import React, { useState } from 'react';
import { 
  CreditCard, 
  Plus, 
  Copy, 
  Check, 
  Share2, 
  Eye, 
  QrCode, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  FileText,
  DollarSign,
  Search,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppSettings, InvoiceItem, PaymentMethodType, ServiceCategory } from '../../types';
import { formatRupiah } from '../../utils/currency';
import { generateInvoiceWaUrl } from '../../utils/whatsapp';
import { InvoiceViewModal } from './InvoiceViewModal';
import { ConfirmDeleteModal } from '../common/ConfirmDeleteModal';

interface AdminPaymentGeneratorProps {
  invoices: InvoiceItem[];
  settings: AppSettings;
  onSaveInvoices: (invoices: InvoiceItem[]) => void;
}

export const AdminPaymentGenerator: React.FC<AdminPaymentGeneratorProps> = ({
  invoices,
  settings,
  onSaveInvoices,
}) => {
  // Form State
  const [clientName, setClientName] = useState('');
  const [clientBusiness, setClientBusiness] = useState('');
  const [clientWhatsapp, setClientWhatsapp] = useState('');
  const [projectTitle, setProjectTitle] = useState('Pembuatan Website Landing Page Profil Usaha');
  const [serviceCategory, setServiceCategory] = useState<ServiceCategory>('Pembuatan Website');
  const [termType, setTermType] = useState<InvoiceItem['termType']>('DP (50%)');
  const [originalProjectTotal, setOriginalProjectTotal] = useState<number>(1000000);
  const [amount, setAmount] = useState<number>(500000);
  const [paymentGateway, setPaymentGateway] = useState<PaymentMethodType>('Xendit Invoice');
  const [notes, setNotes] = useState('Termin 1 (DP 50%) untuk pengerjaan awal.');
  const [dueDays, setDueDays] = useState<number>(7);

  // Filter & Active Modal state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [activeInvoiceModal, setActiveInvoiceModal] = useState<InvoiceItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Auto-calculate amount based on term type
  const handleTermTypeChange = (term: InvoiceItem['termType']) => {
    setTermType(term);
    if (term === 'DP (50%)' || term === 'Pelunasan (50%)') {
      setAmount(Math.round(originalProjectTotal * 0.5));
      setNotes(term === 'DP (50%)' ? 'Uang Muka 50% untuk mulai pengerjaan proyek.' : 'Pelunasan 50% setelah website siap rilis.');
    } else if (term === 'Penuh (100%)') {
      setAmount(originalProjectTotal);
      setNotes('Pembayaran penuh 100% di awal.');
    }
  };

  const handleTotalChange = (val: number) => {
    setOriginalProjectTotal(val);
    if (termType === 'DP (50%)' || termType === 'Pelunasan (50%)') {
      setAmount(Math.round(val * 0.5));
    } else if (termType === 'Penuh (100%)') {
      setAmount(val);
    }
  };

  // Generate new Invoice & Payment Link
  const handleGenerateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !amount || !clientWhatsapp) {
      alert('Mohon lengkapi Nama Klien, No. WhatsApp, dan Nominal Tagihan.');
      return;
    }

    const dateNow = new Date();
    const dueDateObj = new Date();
    dueDateObj.setDate(dateNow.getDate() + dueDays);

    const yearMonth = dateNow.toISOString().slice(0, 7).replace('-', '');
    const randSuffix = Math.floor(100 + Math.random() * 900);
    const invoiceNum = `INV-DW-${yearMonth}-${randSuffix}`;

    // Generate simulated authentic Payment Link
    let paymentUrl = '';
    const slug = `${clientBusiness.toLowerCase().replace(/[^a-z0-9]/g, '-') || 'client'}-${randSuffix}`;
    
    if (paymentGateway === 'Xendit Invoice') {
      paymentUrl = `https://checkout.xendit.co/v2/inv-dw-${yearMonth}-${slug}`;
    } else if (paymentGateway === 'DANA Bisnis / QRIS') {
      paymentUrl = `https://link.dana.id/pay/dokterweb-inv-${slug}`;
    } else {
      paymentUrl = `https://dokterweb.id/pay/transfer-manual?inv=${invoiceNum}`;
    }

    const newInvoice: InvoiceItem = {
      id: 'inv-' + Date.now(),
      invoiceNumber: invoiceNum,
      createdAt: dateNow.toISOString().slice(0, 10),
      dueDate: dueDateObj.toISOString().slice(0, 10),
      clientName,
      clientBusiness: clientBusiness || 'Usaha Mandiri',
      clientWhatsapp,
      projectTitle,
      serviceCategory,
      termType,
      amount,
      originalProjectTotal,
      paymentGateway,
      generatedPaymentUrl: paymentUrl,
      notes,
      status: 'Pending',
    };

    const updated = [newInvoice, ...invoices];
    onSaveInvoices(updated);
    setActiveInvoiceModal(newInvoice);

    // Reset Form
    setClientName('');
    setClientBusiness('');
    setClientWhatsapp('');
  };

  const handleUpdateStatus = (id: string, newStatus: InvoiceItem['status']) => {
    const updated = invoices.map(inv => {
      if (inv.id === id) {
        return {
          ...inv,
          status: newStatus,
          paidAt: newStatus === 'Terbayar' ? new Date().toISOString().replace('T', ' ').slice(0, 16) : undefined
        };
      }
      return inv;
    });
    onSaveInvoices(updated);
    if (activeInvoiceModal && activeInvoiceModal.id === id) {
      setActiveInvoiceModal({
        ...activeInvoiceModal,
        status: newStatus,
        paidAt: newStatus === 'Terbayar' ? new Date().toISOString().replace('T', ' ').slice(0, 16) : undefined
      });
    }
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      const updated = invoices.filter(i => i.id !== deleteTargetId);
      onSaveInvoices(updated);
      if (activeInvoiceModal?.id === deleteTargetId) setActiveInvoiceModal(null);
      setDeleteTargetId(null);
    }
  };

  const handleCopyLinkOnly = (inv: InvoiceItem) => {
    navigator.clipboard.writeText(inv.generatedPaymentUrl);
    setCopiedId(inv.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredInvoices = invoices.filter(inv => {
    const matchQuery = inv.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.clientBusiness.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === 'all' || inv.status === filterStatus;
    return matchQuery && matchStatus;
  });

  const invoiceToDelete = invoices.find(i => i.id === deleteTargetId);

  return (
    <div className="space-y-8">
      
      {/* Top Banner Overview with Sky Blue & Yellow */}
      <div className="bg-gradient-to-r from-sky-700 via-sky-600 to-blue-700 rounded-2xl p-6 text-white shadow-md space-y-2">
        <div className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-yellow-300" />
          <h2 className="text-xl font-extrabold">Generator Link Pembayaran & Invoice Proyek</h2>
        </div>
        <p className="text-xs sm:text-sm text-sky-100 max-w-3xl leading-relaxed">
          Buat tagihan proyek termin (DP/Pelunasan/Full), generate tautan pembayaran otomatis dari <strong>Xendit Invoice</strong> atau <strong>DANA Bisnis (QRIS)</strong>, dan salin pesan penagihan WhatsApp yang siap dikirim 1-klik ke klien.
        </p>
      </div>

      {/* Grid: Create Invoice Form & History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form Generator */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-sky-100 p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-150">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
              <Plus className="w-4 h-4 text-sky-600" />
              <span>Buat Tagihan Baru</span>
            </h3>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-yellow-400 text-slate-950">
              Formulir Admin
            </span>
          </div>

          <form onSubmit={handleGenerateInvoice} className="space-y-4 text-xs">
            
            {/* Client Info */}
            <div className="space-y-1">
              <label className="font-bold text-slate-800">Nama Klien / Penanggung Jawab *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Pak Bambang"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-800">Nama Usaha / Brand</label>
                <input
                  type="text"
                  placeholder="Contoh: Toko Roti Mama"
                  value={clientBusiness}
                  onChange={(e) => setClientBusiness(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-800">No. WhatsApp Klien *</label>
                <input
                  type="tel"
                  required
                  placeholder="081234567890"
                  value={clientWhatsapp}
                  onChange={(e) => setClientWhatsapp(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-1">
              <label className="font-bold text-slate-800">Judul Proyek / Keterangan Pekerjaan</label>
              <input
                type="text"
                required
                placeholder="Contoh: Pembuatan Toko Online WhatsApp"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-800">Kategori Layanan</label>
                <select
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value as ServiceCategory)}
                  className="w-full px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 focus:bg-white"
                >
                  <option value="Pembuatan Website">Pembuatan Website</option>
                  <option value="Manajemen Data">Manajemen Data</option>
                  <option value="Otomatisasi & Alat">Otomatisasi & Alat</option>
                  <option value="Administrasi">Administrasi</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-800">Jenis Termin Pembayaran</label>
                <select
                  value={termType}
                  onChange={(e) => handleTermTypeChange(e.target.value as InvoiceItem['termType'])}
                  className="w-full px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-sky-800 focus:bg-white"
                >
                  <option value="DP (50%)">DP / Uang Muka (50%)</option>
                  <option value="Pelunasan (50%)">Pelunasan (50%)</option>
                  <option value="Penuh (100%)">Pembayaran Penuh (100%)</option>
                  <option value="Termin Khusus">Termin Khusus / Kustom</option>
                </select>
              </div>
            </div>

            {/* Price Calculations */}
            <div className="grid grid-cols-2 gap-3 p-3 bg-sky-50/70 rounded-xl border border-sky-200">
              <div className="space-y-1">
                <label className="font-semibold text-slate-600">Total Kontrak Proyek (Rp)</label>
                <input
                  type="number"
                  step={50000}
                  value={originalProjectTotal}
                  onChange={(e) => handleTotalChange(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-sky-950">Nominal Ditagihkan (Rp) *</label>
                <input
                  type="number"
                  step={50000}
                  required
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 bg-white border border-sky-400 rounded-lg text-sky-800 font-extrabold text-sm"
                />
              </div>
            </div>

            {/* Payment Gateway Selector */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-800">Pilih Gerbang / Format Pembayaran:</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Xendit Invoice', val: 'Xendit Invoice' },
                  { label: 'DANA / QRIS', val: 'DANA Bisnis / QRIS' },
                  { label: 'Transfer BCA', val: 'Transfer Bank BCA' }
                ].map((g) => (
                  <button
                    key={g.val}
                    type="button"
                    onClick={() => setPaymentGateway(g.val as PaymentMethodType)}
                    className={`p-2 rounded-xl text-[11px] font-bold border transition-all text-center cursor-pointer ${
                      paymentGateway === g.val
                        ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes & Due Date */}
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 space-y-1">
                <label className="font-semibold text-slate-700">Catatan Tagihan</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Jatuh Tempo</label>
                <select
                  value={dueDays}
                  onChange={(e) => setDueDays(Number(e.target.value))}
                  className="w-full px-2 py-1.5 bg-slate-50 border border-slate-300 rounded-xl"
                >
                  <option value={3}>3 Hari</option>
                  <option value={7}>7 Hari</option>
                  <option value={14}>14 Hari</option>
                  <option value={30}>30 Hari</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              id="btn-generate-payment-link"
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 cursor-pointer transition-all mt-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>Generate Link Pembayaran & Invoice</span>
            </motion.button>

          </form>
        </div>

        {/* Right Column: Invoice History Table */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-sky-100 p-6 shadow-xs space-y-5">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-150">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">
                Riwayat Tagihan & Link Pembayaran ({invoices.length})
              </h3>
              <p className="text-xs text-slate-500">Kelola status pembayaran & kirim invoice ke WA klien</p>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-2.5 py-1 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg text-slate-700"
              >
                <option value="all">Semua Status</option>
                <option value="Pending">Pending</option>
                <option value="Terbayar">Terbayar (Lunas)</option>
              </select>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Cari berdasarkan nama klien, usaha, atau nomor invoice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          {/* Table List */}
          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {filteredInvoices.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                Belum ada tagihan yang cocok dengan pencarian.
              </div>
            ) : (
              filteredInvoices.map((inv) => (
                <div
                  key={inv.id}
                  id={`invoice-row-${inv.id}`}
                  className="p-4 rounded-2xl border border-sky-100 bg-slate-50/50 hover:bg-white hover:border-sky-300 hover:shadow-xs transition-all space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-slate-700">
                          {inv.invoiceNumber}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          inv.status === 'Terbayar' 
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                            : 'bg-yellow-100 text-yellow-900 border border-yellow-300'
                        }`}>
                          {inv.status}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 mt-1">
                        {inv.clientName} <span className="text-slate-500 font-normal">({inv.clientBusiness})</span>
                      </h4>
                      <p className="text-xs text-slate-600">{inv.projectTitle} • {inv.termType}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-slate-400 block">Nominal:</span>
                      <span className="text-base font-extrabold text-sky-800">
                        {formatRupiah(inv.amount)}
                      </span>
                    </div>
                  </div>

                  {/* Payment link preview line */}
                  <div className="p-2 bg-white rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs font-mono text-slate-600">
                    <span className="truncate">{inv.generatedPaymentUrl}</span>
                    <button
                      onClick={() => handleCopyLinkOnly(inv)}
                      className="px-2 py-1 bg-sky-50 hover:bg-sky-100 text-sky-800 rounded-lg text-[11px] font-sans font-semibold shrink-0 flex items-center gap-1 cursor-pointer"
                    >
                      {copiedId === inv.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === inv.id ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between pt-1 text-xs">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateStatus(inv.id, inv.status === 'Terbayar' ? 'Pending' : 'Terbayar')}
                        className={`text-[11px] font-bold px-3 py-1 rounded-xl transition-colors cursor-pointer ${
                          inv.status === 'Terbayar'
                            ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                            : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border border-emerald-200'
                        }`}
                      >
                        {inv.status === 'Terbayar' ? 'Tandai Belum Bayar' : '✓ Tandai Lunas'}
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActiveInvoiceModal(inv)}
                        className="px-3 py-1 bg-sky-50 hover:bg-sky-100 text-sky-800 rounded-xl font-bold text-xs flex items-center gap-1 border border-sky-200 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-sky-600" />
                        <span>Lihat Faktur & WA</span>
                      </button>

                      <button
                        id={`btn-delete-invoice-${inv.id}`}
                        onClick={() => setDeleteTargetId(inv.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                        title="Hapus Invoice"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              ))
            )}
          </div>

        </div>

      </div>

      {/* Invoice Detailed Modal */}
      <InvoiceViewModal
        invoice={activeInvoiceModal}
        settings={settings}
        onClose={() => setActiveInvoiceModal(null)}
        onUpdateStatus={handleUpdateStatus}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={!!deleteTargetId}
        title="Hapus Riwayat Invoice & Tagihan?"
        itemName={invoiceToDelete ? `${invoiceToDelete.invoiceNumber} (${invoiceToDelete.clientName})` : undefined}
        description="Faktur dan tautan pembayaran ini akan dihapus dari daftar tagihan proyek."
        confirmLabel="Ya, Hapus Tagihan"
        cancelLabel="Batal"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />

    </div>
  );
};
