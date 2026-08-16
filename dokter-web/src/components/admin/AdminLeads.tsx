import React, { useState } from 'react';
import { 
  Users, 
  MessageSquare, 
  Trash2, 
  Search, 
  Building2, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  ExternalLink 
} from 'lucide-react';
import { motion } from 'motion/react';
import { LeadConsultation } from '../../types';
import { cleanPhone } from '../../utils/whatsapp';
import { ConfirmDeleteModal } from '../common/ConfirmDeleteModal';

interface AdminLeadsProps {
  leads: LeadConsultation[];
  onSaveLeads: (leads: LeadConsultation[]) => void;
  onCreateInvoiceFromLead?: (lead: LeadConsultation) => void;
}

export const AdminLeads: React.FC<AdminLeadsProps> = ({
  leads,
  onSaveLeads,
  onCreateInvoiceFromLead,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const handleStatusChange = (id: string, newStatus: LeadConsultation['status']) => {
    const updated = leads.map(lead => {
      if (lead.id === id) {
        return { ...lead, status: newStatus };
      }
      return lead;
    });
    onSaveLeads(updated);
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      const updated = leads.filter(l => l.id !== deleteTargetId);
      onSaveLeads(updated);
      setDeleteTargetId(null);
    }
  };

  const handleDirectWaReply = (lead: LeadConsultation) => {
    const phone = cleanPhone(lead.whatsappNumber);
    const text = `Halo Kak *${lead.fullName}* (${lead.businessName}), salam kenal dari Tim Dokter Web! 👋\n\nKami telah menerima formulir konsultasi Anda mengenai kebutuhan *${lead.serviceCategory}*. Apakah saat ini ada waktu luang untuk berdiskusi santai mengenai konsep dan tahapannya?`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const filteredLeads = leads.filter(lead => {
    const matchQuery = lead.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.whatsappNumber.includes(searchQuery);
    const matchStatus = statusFilter === 'all' || lead.status === statusFilter;
    return matchQuery && matchStatus;
  });

  const leadToDelete = leads.find(l => l.id === deleteTargetId);

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-sky-100 shadow-xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-sky-600" />
            <span>Manajemen Leads & Konsultasi Masuk</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-yellow-400 text-slate-950 font-bold">
              {leads.length} Leads
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Daftar calon klien yang mengisi formulir konsultasi booking dari website.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:ring-2 focus:ring-sky-500"
          >
            <option value="all">Semua Status Leads</option>
            <option value="Baru">Baru</option>
            <option value="Sedang Diskusi">Sedang Diskusi</option>
            <option value="Pengerjaan">Pengerjaan</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        <input
          type="text"
          placeholder="Cari nama klien, nama toko, atau nomor WA..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-xs"
        />
      </div>

      {/* Leads Table/Cards */}
      <div className="space-y-3">
        {filteredLeads.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-sky-100 text-slate-400 text-xs">
            Belum ada leads inquiry yang cocok.
          </div>
        ) : (
          filteredLeads.map((lead) => (
            <motion.div
              key={lead.id}
              whileHover={{ y: -1 }}
              className="p-5 bg-white rounded-2xl border border-sky-100 shadow-xs space-y-4 hover:border-sky-300 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-800 flex items-center justify-center font-extrabold text-sm border border-sky-200">
                    {lead.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                      {lead.fullName}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                      <Building2 className="w-3.5 h-3.5 text-sky-600" />
                      <span>{lead.businessName} ({lead.businessType})</span>
                      <span>•</span>
                      <span>{lead.createdAt}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadConsultation['status'])}
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                      lead.status === 'Baru'
                        ? 'bg-yellow-100 text-yellow-900 border-yellow-300'
                        : lead.status === 'Sedang Diskusi'
                        ? 'bg-sky-50 text-sky-800 border-sky-200'
                        : lead.status === 'Pengerjaan'
                        ? 'bg-blue-50 text-blue-800 border-blue-200'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    }`}
                  >
                    <option value="Baru">Baru Masuk</option>
                    <option value="Sedang Diskusi">Sedang Diskusi</option>
                    <option value="Pengerjaan">Pengerjaan</option>
                    <option value="Selesai">Selesai / Deal</option>
                    <option value="Dibatalkan">Dibatalkan</option>
                  </select>
                </div>
              </div>

              {/* Inquiry Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-150">
                <div>
                  <span className="text-slate-400 font-semibold block">Layanan Diminati:</span>
                  <span className="font-bold text-slate-800">{lead.serviceCategory}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block">Alokasi Budget:</span>
                  <span className="font-bold text-sky-800">{lead.estimatedBudget || '-'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block">WhatsApp Klien:</span>
                  <span className="font-mono font-bold text-slate-800">{lead.whatsappNumber}</span>
                </div>
              </div>

              {lead.projectDetails && (
                <div className="text-xs text-slate-700 bg-slate-50/60 p-3 rounded-xl border border-slate-150">
                  <span className="font-bold text-slate-900 block mb-1">Catatan Klien:</span>
                  <p className="italic">"{lead.projectDetails}"</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  onClick={() => handleDirectWaReply(lead)}
                  className="px-4 py-2 bg-yellow-400 hover:bg-yellow-300 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs border border-yellow-300 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Balas Chat WhatsApp</span>
                </button>

                <div className="flex items-center gap-2">
                  {onCreateInvoiceFromLead && (
                    <button
                      onClick={() => onCreateInvoiceFromLead(lead)}
                      className="px-3.5 py-2 bg-sky-50 hover:bg-sky-100 text-sky-800 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-sky-200 transition-colors cursor-pointer"
                    >
                      <CreditCard className="w-3.5 h-3.5 text-sky-600" />
                      <span>Buat Tagihan Proyek</span>
                    </button>
                  )}

                  <button
                    onClick={() => setDeleteTargetId(lead.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                    title="Hapus Lead"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </motion.div>
          ))
        )}
      </div>

      {/* Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={!!deleteTargetId}
        title="Hapus Data Inquiry Leads?"
        itemName={leadToDelete ? `${leadToDelete.fullName} (${leadToDelete.businessName})` : undefined}
        description="Data calon klien ini akan dihapus permanen dari daftar prospek masuk."
        confirmLabel="Ya, Hapus Leads"
        cancelLabel="Batal"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />

    </div>
  );
};
