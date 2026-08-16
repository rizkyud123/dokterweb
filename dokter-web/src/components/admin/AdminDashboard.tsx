import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CreditCard, 
  Layers, 
  FolderGit2, 
  Users, 
  Settings, 
  ArrowLeft,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  Clock,
  Sparkles,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppSettings, InvoiceItem, LeadConsultation, PortfolioItem, ServiceItem } from '../../types';
import { formatRupiah } from '../../utils/currency';
import { AdminPaymentGenerator } from './AdminPaymentGenerator';
import { AdminServices } from './AdminServices';
import { AdminPortfolio } from './AdminPortfolio';
import { AdminLeads } from './AdminLeads';
import { AdminSettings } from './AdminSettings';
import { DokterWebLogo } from '../DokterWebLogo';
import { Wifi, Cloud } from 'lucide-react';

interface AdminDashboardProps {
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  leads: LeadConsultation[];
  invoices: InvoiceItem[];
  settings: AppSettings;
  isCloudConnected?: boolean;
  onSaveServices: (services: ServiceItem[]) => void;
  onSavePortfolio: (portfolio: PortfolioItem[]) => void;
  onSaveLeads: (leads: LeadConsultation[]) => void;
  onSaveInvoices: (invoices: InvoiceItem[]) => void;
  onSaveSettings: (settings: AppSettings) => void;
  onResetAllData: () => void;
  onExitAdmin: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  services,
  portfolio,
  leads,
  invoices,
  settings,
  isCloudConnected = true,
  onSaveServices,
  onSavePortfolio,
  onSaveLeads,
  onSaveInvoices,
  onSaveSettings,
  onResetAllData,
  onExitAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'payments' | 'services' | 'portfolio' | 'leads' | 'settings'>('overview');

  // Overview calculations
  const totalInvoicesValue = invoices.reduce((sum, i) => sum + i.amount, 0);
  const paidInvoices = invoices.filter(i => i.status === 'Terbayar');
  const totalPaidValue = paidInvoices.reduce((sum, i) => sum + i.amount, 0);
  const pendingInvoices = invoices.filter(i => i.status === 'Pending');
  const newLeads = leads.filter(l => l.status === 'Baru');

  const navTabs = [
    { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
    { id: 'payments', label: 'Link Pembayaran & Invoice', icon: CreditCard, count: pendingInvoices.length },
    { id: 'services', label: 'CMS Layanan & Harga', icon: Layers, count: services.length },
    { id: 'portfolio', label: 'CMS Portofolio', icon: FolderGit2, count: portfolio.length },
    { id: 'leads', label: 'Leads Konsultasi', icon: Users, count: newLeads.length, highlight: newLeads.length > 0 },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  const handleCreateInvoiceFromLead = (lead: LeadConsultation) => {
    setActiveTab('payments');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col font-sans transition-colors">
      
      {/* Admin Top Header in Clean Navy / Slate with Light Blue & Yellow Highlights */}
      <header className="bg-slate-900 dark:bg-slate-900/90 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 p-1 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white shadow-xs">
                <DokterWebLogo className="w-full h-full" variant="yellow" showText={false} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-base tracking-tight text-white">Dokter Web Dashboard</span>
                  <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-yellow-400 text-slate-950">
                    Admin
                  </span>
                </div>
                <p className="text-[11px] text-sky-200">Pengelolaan Konten, Tagihan & Konsultasi UMKM</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs font-semibold">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-emerald-400 font-bold text-[11px]">Cloud Mirror Real-time Aktif</span>
              </div>

              <motion.button
                id="btn-exit-admin-top"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onExitAdmin}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-950 bg-yellow-400 hover:bg-yellow-300 rounded-xl shadow-xs border border-yellow-300 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Lihat Tampilan Website</span>
              </motion.button>
            </div>

          </div>

          {/* Navigation Bar Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 scrollbar-none pt-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`admin-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive 
                        ? 'bg-slate-950/40 text-yellow-300'
                        : tab.highlight
                        ? 'bg-yellow-400 text-slate-950 font-black animate-pulse'
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

        </div>
      </header>

      {/* Main Admin Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {/* Tab 1: Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                
                {/* Quick Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  
                  <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs space-y-2 transition-colors">
                    <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
                      <span className="font-semibold">Total Tagihan Lunas</span>
                      <div className="p-2 bg-sky-50 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 rounded-xl">
                        <DollarSign className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-xl font-black text-slate-900 dark:text-white">
                      {formatRupiah(totalPaidValue)}
                    </div>
                    <p className="text-[11px] text-sky-700 dark:text-sky-400 font-bold">
                      {paidInvoices.length} tagihan lunas terbayar
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs space-y-2 transition-colors">
                    <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
                      <span className="font-semibold">Tagihan Pending (Menunggu)</span>
                      <div className="p-2 bg-yellow-50 dark:bg-yellow-950/50 text-yellow-800 dark:text-yellow-400 rounded-xl">
                        <Clock className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-xl font-black text-yellow-700 dark:text-yellow-400">
                      {formatRupiah(pendingInvoices.reduce((sum, i) => sum + i.amount, 0))}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      {pendingInvoices.length} invoice belum dibayar klien
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs space-y-2 transition-colors">
                    <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
                      <span className="font-semibold">Leads Konsultasi Masuk</span>
                      <div className="p-2 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 rounded-xl">
                        <Users className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-xl font-black text-slate-900 dark:text-white">
                      {leads.length} <span className="text-xs text-slate-400 font-normal">Klien</span>
                    </div>
                    <p className="text-[11px] text-amber-600 dark:text-amber-400 font-bold">
                      {newLeads.length} leads baru menunggu respon WA
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs space-y-2 transition-colors">
                    <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
                      <span className="font-semibold">Portofolio & Layanan Aktif</span>
                      <div className="p-2 bg-sky-50 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 rounded-xl">
                        <FolderGit2 className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="text-xl font-black text-slate-900 dark:text-white">
                      {portfolio.length} / {services.length}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      {portfolio.length} portofolio & {services.length} paket tayang
                    </p>
                  </div>

                </div>

                {/* Quick Action Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  <motion.div 
                    whileHover={{ y: -3 }}
                    onClick={() => setActiveTab('payments')}
                    className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-md cursor-pointer transition-all space-y-3 group"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center font-bold">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                        Buat Link Pembayaran Xendit / DANA
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        Input nominal termin proyek (DP 50%/Full) dan generate tautan pembayaran siap kirim via WhatsApp.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1 pt-1">
                      Buka Generator Tagihan →
                    </span>
                  </motion.div>

                  <motion.div 
                    whileHover={{ y: -3 }}
                    onClick={() => setActiveTab('services')}
                    className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-md cursor-pointer transition-all space-y-3 group"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-yellow-100 dark:bg-yellow-950/60 text-slate-900 dark:text-yellow-300 flex items-center justify-center font-bold">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                        Kelola Layanan & Ubah Harga (CMS)
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        Sesuaikan range harga, tambah paket baru, atau perbarui bonus domain & hosting.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1 pt-1">
                      Buka CMS Layanan →
                    </span>
                  </motion.div>

                  <motion.div 
                    whileHover={{ y: -3 }}
                    onClick={() => setActiveTab('portfolio')}
                    className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-md cursor-pointer transition-all space-y-3 group"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center font-bold">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                        Upload Portofolio Proyek Klien
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        Tampilkan screenshot website baru, cuplikan dashboard Looker Studio, atau robot bookmarklet.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1 pt-1">
                      Buka CMS Portofolio →
                    </span>
                  </motion.div>

                </div>

                {/* Recent Invoices & Recent Leads Quick Split */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Recent Invoices */}
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-150 dark:border-slate-800">
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Tagihan Terbaru</h3>
                      <button
                        onClick={() => setActiveTab('payments')}
                        className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                      >
                        Lihat Semua
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {invoices.slice(0, 4).map((inv) => (
                        <div key={inv.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-150 dark:border-slate-700 flex items-center justify-between text-xs">
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white">{inv.clientName} ({inv.clientBusiness})</div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">{inv.invoiceNumber} • {inv.termType}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-extrabold text-sky-800 dark:text-sky-300">{formatRupiah(inv.amount)}</div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              inv.status === 'Terbayar' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300' : 'bg-yellow-100 dark:bg-yellow-950/60 text-yellow-900 dark:text-yellow-300 border border-yellow-300 dark:border-yellow-700'
                            }`}>
                              {inv.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Leads */}
                  <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-sky-100 dark:border-slate-800 shadow-xs space-y-4 transition-colors">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-150 dark:border-slate-800">
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Inquiry Konsultasi Terbaru</h3>
                      <button
                        onClick={() => setActiveTab('leads')}
                        className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                      >
                        Lihat Semua
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {leads.slice(0, 4).map((lead) => (
                        <div key={lead.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-150 dark:border-slate-700 flex items-center justify-between text-xs">
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white">{lead.fullName}</div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">{lead.businessName} • {lead.serviceCategory}</div>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            lead.status === 'Baru' ? 'bg-yellow-100 dark:bg-yellow-950/60 text-yellow-900 dark:text-yellow-300 border border-yellow-300 dark:border-yellow-700' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                          }`}>
                            {lead.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* Tab 2: Payments & Invoices */}
            {activeTab === 'payments' && (
              <AdminPaymentGenerator
                invoices={invoices}
                settings={settings}
                onSaveInvoices={onSaveInvoices}
              />
            )}

            {/* Tab 3: Services CMS */}
            {activeTab === 'services' && (
              <AdminServices
                services={services}
                onSaveServices={onSaveServices}
              />
            )}

            {/* Tab 4: Portfolio CMS */}
            {activeTab === 'portfolio' && (
              <AdminPortfolio
                portfolio={portfolio}
                onSavePortfolio={onSavePortfolio}
              />
            )}

            {/* Tab 5: Leads CRM */}
            {activeTab === 'leads' && (
              <AdminLeads
                leads={leads}
                onSaveLeads={onSaveLeads}
                onCreateInvoiceFromLead={handleCreateInvoiceFromLead}
              />
            )}

            {/* Tab 6: Settings */}
            {activeTab === 'settings' && (
              <AdminSettings
                settings={settings}
                onSaveSettings={onSaveSettings}
                onResetAllData={onResetAllData}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
};
