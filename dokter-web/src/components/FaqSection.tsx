import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FaqItem {
  question: string;
  answer: string;
  tag?: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'Apakah biaya pembuatan website benar-benar sudah termasuk Domain dan Hosting?',
    answer: 'Ya, betul sekali! Semua paket pembuatan website (Landing Page & E-Commerce) di Dokter Web sudah termasuk alokasi sewa domain standar (.com atau .id) dan cloud hosting kilat untuk 1 tahun pertama (senilai Rp 300.000 - Rp 500.000). Anda tidak perlu pusing membeli hosting terpisah.',
    tag: 'Domain & Hosting'
  },
  {
    question: 'Bagaimana jika saya gaptek dan tidak paham teknis website atau koding?',
    answer: 'Tenang saja! Website dan sistem yang kami buat dirancang sangat praktis. Untuk update produk atau isi konten, kami sediakan panel simpel yang bisa diakses dari HP atau format WhatsApp. Selain itu, kami memberikan video panduan pemakaian dan layanan pendampingan (support) gratis.',
    tag: 'Kemudahan Penggunaan'
  },
  {
    question: 'Apakah sistem pembayarannya bisa dicicil atau bayar DP dulu?',
    answer: 'Sangat bisa. Kami menerapkan sistem pembayaran termin: DP (Uang Muka) sebesar 50% saat proyek mulai dikerjakan, dan sisa pelunasan 50% dibayarkan setelah proyek selesai, di-review, dan siap ditayangkan secara publik.',
    tag: 'Sistem Pembayaran'
  },
  {
    question: 'Berapa lama waktu pengerjaan untuk masing-masing layanan?',
    answer: 'Untuk Landing Page profil bisnis berkisar 3 - 5 hari kerja. Toko Online E-Commerce 5 - 8 hari kerja. Robot bookmarklet / otomatisasi form 2 - 4 hari kerja. Rekap data spreadsheet 1 - 2 hari kerja. Kami juga menyediakan opsi Pengerjaan Kilat Express jika Anda membutuhkan hasil darurat.',
    tag: 'Waktu Pengerjaan'
  },
  {
    question: 'Apakah ada potongan komisi penjualan pada website E-Commerce / Katalog?',
    answer: 'Nol rupiah (0% komisi). Berbeda dengan marketplace yang memotong 4% - 10% per transaksi, website toko online dari Dokter Web 100% milik Anda tanpa potongan komisi sepeser pun. Pesanan pelanggan langsung masuk ke nomor WhatsApp Anda.',
    tag: 'E-Commerce'
  },
  {
    question: 'Apa itu layanan Robot Bookmarklet / Otomatisasi Form?',
    answer: 'Bookmarklet adalah tombol pintas pintar yang dipasang di browser (Chrome/Edge/Safari). Jika staf Anda sering mengetik data berulang yang sama ke form website pemerintah, portal vendor logistik, atau marketplace, tombol ini akan mengisi seluruh kolom form secara otomatis hanya dalam 1 detik.',
    tag: 'Otomatisasi'
  },
  {
    question: 'Apakah ada garansi jika website atau sistem mengalami kendala?',
    answer: 'Ada! Kami memberikan garansi perbaikan gratis selama 30 hingga 45 hari setelah serah terima proyek untuk memastikan semua fitur berjalan lancar tanpa bug.',
    tag: 'Garansi'
  }
];

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white dark:bg-slate-950 border-b border-sky-100 dark:border-slate-800 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-xs font-black uppercase tracking-wider border border-sky-200 dark:border-sky-800 shadow-xs">
            <HelpCircle className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            Tanya Jawab Seputar Layanan
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight">
            Pertanyaan yang Sering Diajukan UMKM
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            Semua hal yang perlu Anda ketahui sebelum memulai pembuatan website & sistem digital bersama Dokter Web.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mt-10 space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={idx}
                id={`faq-item-${idx}`}
                layout
                className={`rounded-3xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'border-sky-300 dark:border-sky-600 bg-sky-50/40 dark:bg-slate-900 shadow-xs'
                    : 'border-sky-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-sky-200 dark:hover:border-slate-700'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-black text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-xl shrink-0 transition-colors ${
                    isOpen ? 'bg-yellow-400 text-slate-950 font-bold' : 'bg-sky-50 dark:bg-slate-800 text-sky-700 dark:text-sky-300'
                  }`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-5 pb-6 sm:px-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-sky-100 dark:border-slate-800 pt-3"
                    >
                      <p>{faq.answer}</p>
                      {faq.tag && (
                        <span className="inline-block mt-3 px-3 py-1 rounded-lg bg-sky-100/70 dark:bg-slate-800 text-sky-800 dark:text-sky-300 text-[11px] font-bold border border-sky-200/50 dark:border-slate-700">
                          Topik: {faq.tag}
                        </span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
