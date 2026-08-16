import React, { useState } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Share2, 
  Printer, 
  MessageSquare, 
  ExternalLink, 
  QrCode, 
  CreditCard,
  Building2,
  Calendar,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppSettings, InvoiceItem } from '../../types';
import { formatRupiah } from '../../utils/currency';
import { generateInvoiceWaUrl } from '../../utils/whatsapp';
import { DokterWebLogo } from '../DokterWebLogo';

interface InvoiceViewModalProps {
  invoice: InvoiceItem | null;
  settings: AppSettings;
  onClose: () => void;
  onUpdateStatus?: (id: string, newStatus: InvoiceItem['status']) => void;
}

export const InvoiceViewModal: React.FC<InvoiceViewModalProps> = ({
  invoice,
  settings,
  onClose,
  onUpdateStatus,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  if (!invoice) return null;

  const bankText = settings.bankAccounts
    .map(b => `• ${b.bank}: ${b.accountNumber} a/n ${b.accountHolder}`)
    .join('\n');

  const waData = generateInvoiceWaUrl(invoice, bankText);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(invoice.generatedPaymentUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyWaText = () => {
    navigator.clipboard.writeText(waData.rawText);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
        <motion.div 
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-sky-100 overflow-hidden flex flex-col max-h-[92vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="p-4 sm:p-5 border-b border-slate-150 flex items-center justify-between bg-sky-50/60">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center font-extrabold text-xs shadow-xs">
                INV
              </div>
              <div>
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                  Invoice {invoice.invoiceNumber}
                </h3>
                <p className="text-xs text-slate-500">{invoice.clientBusiness} - {invoice.clientName}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="p-2 text-slate-600 hover:text-slate-900 hover:bg-white rounded-xl text-xs font-semibold flex items-center gap-1 border border-slate-200"
                title="Cetak / Simpan PDF"
              >
                <Printer className="w-4 h-4 text-sky-600" />
                <span className="hidden sm:inline">Cetak Faktur</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body / Invoice Sheet */}
          <div className="p-6 overflow-y-auto space-y-6 text-slate-800">
            
            {/* Printable Invoice Container */}
            <div className="p-6 rounded-2xl border border-sky-150 bg-white shadow-xs space-y-6">
              
              {/* Invoice Top Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 p-1 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
                    <DokterWebLogo className="w-full h-full" showText={false} variant="light" />
                  </div>
                  <div>
                    <span className="text-lg font-extrabold text-slate-900">
                      {settings.brandName}
                    </span>
                    <p className="text-xs text-slate-500">{settings.brandTagline}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">WA: +{settings.whatsappNumber} | {settings.email}</p>
                  </div>
                </div>

                <div className="sm:text-right">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                    invoice.status === 'Terbayar' 
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : invoice.status === 'Pending'
                      ? 'bg-yellow-100 text-yellow-900 border border-yellow-300'
                      : 'bg-rose-100 text-rose-800'
                  }`}>
                    Status: {invoice.status}
                  </span>
                  <p className="text-xs font-mono font-bold text-slate-700 mt-1">
                    #{invoice.invoiceNumber}
                  </p>
                  <p className="text-[11px] text-slate-500">Tgl Terbit: {invoice.createdAt}</p>
                  <p className="text-[11px] text-rose-600 font-medium">Jatuh Tempo: {invoice.dueDate}</p>
                </div>
              </div>

              {/* Bill To Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-150">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Ditagihkan Kepada:
                  </span>
                  <p className="font-bold text-slate-900 text-sm">{invoice.clientName}</p>
                  <p className="text-slate-600">{invoice.clientBusiness}</p>
                  <p className="text-slate-500">WhatsApp: {invoice.clientWhatsapp}</p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-150">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Metode & Gerbang Pembayaran:
                  </span>
                  <p className="font-bold text-sky-800 text-sm">{invoice.paymentGateway}</p>
                  <p className="text-slate-600">Termin: {invoice.termType}</p>
                  {invoice.paidAt && (
                    <p className="text-emerald-700 font-bold mt-1">Lunas pada: {invoice.paidAt}</p>
                  )}
                </div>
              </div>

              {/* Invoice Line Items Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Deskripsi Layanan / Proyek</th>
                      <th className="p-3 text-right">Kategori</th>
                      <th className="p-3 text-right">Nominal Tagihan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3.5 font-medium text-slate-900">
                        {invoice.projectTitle}
                        {invoice.notes && (
                          <p className="text-[11px] text-slate-500 font-normal mt-0.5">{invoice.notes}</p>
                        )}
                      </td>
                      <td className="p-3.5 text-right text-slate-600">
                        {invoice.serviceCategory}
                      </td>
                      <td className="p-3.5 text-right font-extrabold text-slate-900 text-sm">
                        {formatRupiah(invoice.amount)}
                      </td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-slate-50 border-t border-slate-200">
                    {invoice.termType !== 'Penuh (100%)' && (
                      <tr>
                        <td colSpan={2} className="p-2.5 text-right font-medium text-slate-500">
                          Total Nilai Kontrak Proyek:
                        </td>
                        <td className="p-2.5 text-right font-medium text-slate-700">
                          {formatRupiah(invoice.originalProjectTotal)}
                        </td>
                      </tr>
                    )}
                    <tr>
                      <td colSpan={2} className="p-3.5 text-right font-bold text-slate-900 text-sm">
                        Total Tagihan Saat Ini ({invoice.termType}):
                      </td>
                      <td className="p-3.5 text-right font-extrabold text-sky-700 text-base">
                        {formatRupiah(invoice.amount)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Payment Link Card & QRIS Display */}
              <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-950 flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-sky-700" />
                    Link Pembayaran Otomatis:
                  </span>
                  <span className="text-[11px] font-bold text-sky-700">
                    {invoice.paymentGateway}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={invoice.generatedPaymentUrl}
                    className="w-full px-3 py-2 bg-white border border-sky-300 rounded-xl text-xs font-mono text-slate-700 truncate"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="px-3.5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shrink-0 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? 'Tersalin' : 'Salin'}</span>
                  </button>
                </div>

                {invoice.paymentGateway === 'DANA Bisnis / QRIS' && (
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-4 bg-white p-3.5 rounded-xl border border-sky-200">
                    <img
                      src={settings.qrisImageUrl}
                      alt="QRIS Dokter Web"
                      className="w-28 h-28 object-contain border border-slate-200 rounded-xl p-1 bg-white"
                    />
                    <div className="text-xs text-slate-600 space-y-1 text-center sm:text-left">
                      <p className="font-bold text-slate-900">QRIS DANA Bisnis (Semua E-Wallet / Mobile Banking)</p>
                      <p className="text-[11px] text-slate-500">Scan QRIS di atas melalui GoPay, OVO, ShopeePay, DANA, BCA Mobile, Livin Mandiri, atau BRImo.</p>
                      <p className="text-xs font-bold text-sky-800">Nominal: {formatRupiah(invoice.amount)}</p>
                    </div>
                  </div>
                )}

                {/* Bank Transfer Alternatives */}
                <div className="pt-2 border-t border-sky-200/80 text-[11px] text-slate-700 space-y-1">
                  <p className="font-bold text-slate-900">Pilihan Transfer Rekening Manual:</p>
                  {settings.bankAccounts.map((acc, idx) => (
                    <p key={idx} className="font-mono text-slate-700">
                      • {acc.bank}: <strong>{acc.accountNumber}</strong> a/n {acc.accountHolder}
                    </p>
                  ))}
                </div>
              </div>

            </div>

            {/* Quick WA Dispatcher */}
            <div className="p-5 bg-slate-950 text-slate-200 rounded-2xl space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-yellow-400" />
                  Format Pesan WhatsApp Siap Kirim ke Klien:
                </span>
                <button
                  onClick={handleCopyWaText}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[11px] flex items-center gap-1 cursor-pointer"
                >
                  {copiedText ? <Check className="w-3 h-3 text-yellow-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedText ? 'Tersalin' : 'Salin Pesan WA'}</span>
                </button>
              </div>

              <div className="bg-slate-900 p-3.5 rounded-xl text-xs font-mono text-slate-300 max-h-40 overflow-y-auto whitespace-pre-wrap border border-slate-800">
                {waData.rawText}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <a
                  href={waData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-yellow-400/20"
                >
                  <Share2 className="w-4 h-4 text-slate-950" />
                  <span>Kirim Langsung via WhatsApp ({invoice.clientWhatsapp})</span>
                </a>
              </div>
            </div>

          </div>

          {/* Modal Bottom Actions */}
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3 text-xs">
            {onUpdateStatus && (
              <div className="flex items-center gap-2">
                <span className="text-slate-500 font-medium">Ubah Status:</span>
                <select
                  value={invoice.status}
                  onChange={(e) => onUpdateStatus(invoice.id, e.target.value as InvoiceItem['status'])}
                  className="px-3 py-1.5 bg-white border border-slate-300 rounded-xl font-bold text-slate-800"
                >
                  <option value="Pending">Pending (Belum Bayar)</option>
                  <option value="Terbayar">Terbayar (Lunas)</option>
                  <option value="Kadaluarsa">Kadaluarsa</option>
                  <option value="Dibatalkan">Dibatalkan</option>
                </select>
              </div>
            )}

            <button
              onClick={onClose}
              className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-xl ml-auto cursor-pointer"
            >
              Tutup
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
