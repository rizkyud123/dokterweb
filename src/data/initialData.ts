import { ServiceItem, PortfolioItem, AppSettings, InvoiceItem, LeadConsultation } from '../types';

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-landing-page',
    category: 'Pembuatan Website',
    title: 'Landing Page / Web Profil Bisnis',
    priceRange: 'Rp 850.000 - Rp 1.500.000',
    minPrice: 850000,
    maxPrice: 1500000,
    description: 'Solusi website profil usaha profesional & landing page konversi tinggi untuk meningkatkan kredibilitas brand di mata calon pembeli.',
    deliverables: [
      'Gratis Domain .com / .id (Tahun Pertama)',
      'Gratis Cloud Hosting Cepat & SSL HTTPS (Tahun Pertama)',
      'Desain Responsif (Sempurna di HP, Tablet, & Laptop)',
      'Tombol WhatsApp Floating langsung ke Sales',
      'Integrasi Google Maps & Galeri Foto Produk/Jasa',
      'Optimasi SEO Dasar & Kecepatan Loading Ringan',
      'Garansi Pemeliharaan 30 Hari'
    ],
    includedNotice: 'Sudah termasuk sewa domain & cloud hosting 1 tahun (senilai Rp 350.000 - Rp 500.000)',
    badge: 'Paling Populer UMKM',
    iconName: 'Globe',
    isPopular: true,
    estimatedDuration: '3 - 5 Hari Kerja'
  },
  {
    id: 'srv-ecommerce',
    category: 'Pembuatan Website',
    title: 'Website E-Commerce / Katalog Produk',
    priceRange: 'Rp 1.500.000 - Rp 2.500.000',
    minPrice: 1500000,
    maxPrice: 2500000,
    description: 'Toko online mandiri tanpa potongan komisi marketplace. Dilengkapi etalase produk, checkout langsung via WhatsApp, dan sistem pencarian praktis.',
    deliverables: [
      'Gratis Domain & Cloud Hosting 1 Tahun Penuh',
      'Katalog Produk Tanpa Batas dengan Varian & Foto',
      'Keranjang Belanja & Checkout WhatsApp Otomatis',
      'Hitung Estimasi Ongkir Otomatis (JNE, J&T, SiCepat)',
      'Panel Admin Sederhana untuk Tambah/Ubah Produk dari HP',
      'Panduan Video Cara Pakai & Serah Terima Lengkap',
      'Garansi & Pendampingan 45 Hari'
    ],
    includedNotice: 'Bebas biaya komisi penjualan seumur hidup, kontrol 100% milik Anda',
    badge: 'Rekomendasi Toko Retail',
    iconName: 'ShoppingBag',
    isPopular: false,
    estimatedDuration: '5 - 8 Hari Kerja'
  },
  {
    id: 'srv-data-entry',
    category: 'Manajemen Data',
    title: 'Data Entry & Rekapitulasi Data',
    priceRange: 'Rp 150.000 - Rp 350.000',
    minPrice: 150000,
    maxPrice: 350000,
    description: 'Jasa input dan rekap data nota transaksi, stok gudang, buku kas fisik, atau data pelanggan ke format spreadsheet digital yang rapi dan siap pakai.',
    deliverables: [
      'Konversi Data Nota Fisik / Foto / PDF ke Excel / Google Sheets',
      'Pembersihan Data (Data Cleaning) & Hapus Duplikasi',
      'Format Kolom Standar Akuntansi & Validasi Data',
      'Formula Otomatis (Total, Rata-rata, Saldo Akhir)',
      'Kerahasiaan Data Usaha Dijamin 100% Aman',
      'Tersedia Opsi Per Proyek atau Berlangganan Bulanan'
    ],
    includedNotice: 'Harga fleksibel disesuaikan dengan volume baris dan kompleksitas data',
    badge: 'Budget Hemat',
    iconName: 'FileSpreadsheet',
    isPopular: false,
    estimatedDuration: '1 - 2 Hari Kerja'
  },
  {
    id: 'srv-data-analytics',
    category: 'Manajemen Data',
    title: 'Analisis Data & Visualisasi (Dashboard Kinerja)',
    priceRange: 'Rp 500.000 - Rp 1.500.000',
    minPrice: 500000,
    maxPrice: 1500000,
    description: 'Ubah tumpukan data penjualan mentah menjadi dashboard visual interaktif (Looker Studio / Excel Dashboard) untuk memantau omzet, produk terlaris, dan laba.',
    deliverables: [
      'Dashboard Interaktif Real-time (Filter Tanggal, Cabang, Kategori)',
      'Visualisasi Grafik Omzet, Tren Penjualan, & Margin Keuntungan',
      'Metrik KPI Kunci (Top 10 Produk, Repeat Customer, Jam Ramai)',
      'Integrasi Otomatis dari Google Sheets / POS Kasir',
      'Akses Mudah via Browser HP Maupun PC',
      'Sesi Penjelasan & Pelatihan Membaca Insight Data (1 Jam)'
    ],
    includedNotice: 'Membantu pemilik bisnis mengambil keputusan berbasis data nyata',
    badge: 'Favorit Owner Bisnis',
    iconName: 'BarChart3',
    isPopular: true,
    estimatedDuration: '3 - 6 Hari Kerja'
  },
  {
    id: 'srv-automation-bot',
    category: 'Otomatisasi & Alat',
    title: 'Bookmarklet / Robot Input Form Web Otomatis',
    priceRange: 'Rp 300.000 - Rp 800.000',
    minPrice: 300000,
    maxPrice: 800000,
    description: 'Robot skrip pintar satu-klik (Bookmarklet / Web Script) untuk mengisi form website berulang secara otomatis tanpa perlu ketik manual satu per satu.',
    deliverables: [
      'Skrip 1-Klik di Bookmark Browser (Tanpa Instalasi Berat)',
      'Auto-Fill Form Website Pemerintah, Marketplace, atau Portal Vendor',
      'Ekstraksi Data Otomatis & Auto-Submit Aman',
      'Hemat Waktu Kerja Rutin hingga 80%',
      'Anti-Salah Input (Human Error Prevention)',
      'Panduan Penggunaan Singkat & Garansi Script Update'
    ],
    includedNotice: 'Sangat cocok untuk staf admin yang sering input data form berulang',
    badge: 'Efisiensi Tinggi',
    iconName: 'Zap',
    isPopular: false,
    estimatedDuration: '2 - 4 Hari Kerja'
  },
  {
    id: 'srv-admin-templates',
    category: 'Administrasi',
    title: 'Template Database, Excel Interaktif & Sistem Faktur',
    priceRange: 'Rp 200.000 - Rp 500.000',
    minPrice: 200000,
    maxPrice: 500000,
    description: 'Sistem pencatatan kas harian, stok inventaris, dan cetak invoice/surat jalan otomatis berbasis Excel/Google Sheets dengan rumus formula lengkap.',
    deliverables: [
      'Template Faktur / Invoice Otomatis dengan Logo Usaha',
      'Sistem Pencatatan Stok Keluar-Masuk (Inventory Control)',
      'Buku Kas Masuk & Keluar dengan Rekap Laba Rugi Otomatis',
      'Format Siap Cetak (A4/Struk) & Ekspor PDF 1-Klik',
      'Formula Otomatis (VLOOKUP, SUMIFS, Dropdown Validasi)',
      'Tutorial Penggunaan & Support Tanya Jawab'
    ],
    includedNotice: 'Sekali beli, dapat digunakan selamanya tanpa biaya langganan bulanan',
    badge: 'Mudah Digunakan',
    iconName: 'FileText',
    isPopular: false,
    estimatedDuration: '2 - 3 Hari Kerja'
  }
];

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'Website Profil & Katalog "Kopi Senja Nusantara"',
    clientName: 'Kopi Senja Nusantara',
    category: 'Pembuatan Website',
    businessType: 'F&B / Coffee Roastery',
    thumbnailUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80',
    summary: 'Landing page modern bernuansa hangat dengan galeri biji kopi artisan, menu digital interaktif, dan pemesanan direct WhatsApp.',
    detailedDescription: 'Kopi Senja Nusantara membutuhkan kehadiran digital untuk memperluas jangkauan ke luar kota dan memudahkan pelanggan memesan biji kopi pilihan langsung dari kebun mitra.',
    results: [
      'Meningkatkan pesanan online via WhatsApp sebesar 65% dalam 2 bulan',
      'Waktu loading halaman super cepat (di bawah 1.2 detik)',
      'Termasuk domain resmi kopisenjanusantara.com dan hosting tahun pertama'
    ],
    techStack: ['React', 'Tailwind CSS', 'Vite', 'Cloud Hosting', 'WhatsApp API Link'],
    liveUrl: 'https://kopisenjanusantara.example.com',
    completionDate: 'Januari 2026'
  },
  {
    id: 'port-2',
    title: 'Katalog E-Commerce "Batik Warisan Solo"',
    clientName: 'Batik Warisan Solo',
    category: 'Pembuatan Website',
    businessType: 'Fashion & Kriya',
    thumbnailUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80',
    summary: 'Toko online katalog produk batik tulis & cap dengan filter motif, cek stok real-time, dan checkout WhatsApp otomatis tanpa potongan komisi.',
    detailedDescription: 'Sebelumnya bergantung penuh pada marketplace dengan fee tinggi. Kini memiliki etalase mandiri yang elegan dengan foto resolusi tinggi dan hitung ongkir otomatis.',
    results: [
      'Menghemat biaya potongan marketplace senilai Rp 3,2 juta/bulan',
      'Pelanggan repeat order meningkat karena database nomor kontak langsung terpusat',
      'Desain mobile-friendly memudahkan ibu-ibu berbelanja langsung dari HP'
    ],
    techStack: ['Katalog E-Commerce', 'WhatsApp Checkout Engine', 'Custom Domain .id'],
    liveUrl: 'https://batikwarisansolo.example.com',
    completionDate: 'Desember 2025'
  },
  {
    id: 'port-3',
    title: 'Dashboard Penjualan Multi-Cabang "Ayam Geprek Mas Boy"',
    clientName: 'Ayam Geprek Mas Boy (4 Cabang)',
    category: 'Manajemen Data',
    businessType: 'Kuliner Cepat Saji',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
    summary: 'Visualisasi dashboard Looker Studio terintegrasi dari laporan POS kasir harian untuk memantau omzet, menu terlaris, dan sisa bahan baku.',
    detailedDescription: 'Owner sebelumnya menghabiskan waktu 2 jam setiap malam merekap nota manual dari 4 cabang. Dashboard otomatis ini mengolah data secara real-time.',
    results: [
      'Waktu rekapitulasi harian terpangkas dari 120 menit menjadi 5 menit',
      'Menemukan fakta bahwa cabang B memiliki jam sibuk pukul 19.00-21.00 sehingga stok ayam bisa disiapkan lebih dini',
      'Laporan laba bersih langsung otomatis terhitung tiap akhir bulan'
    ],
    techStack: ['Looker Studio', 'Google Sheets Automation', 'Data Visualization'],
    liveUrl: 'https://datastudio.google.com/reporting/demo-umkm',
    completionDate: 'Februari 2026'
  },
  {
    id: 'port-4',
    title: 'Robot Bookmarklet Input Faktur & Resi Ekspedisi',
    clientName: 'Distributor Herbal Berkah Sejahtera',
    category: 'Otomatisasi & Alat',
    businessType: 'Distributor & Grosir',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    summary: 'Skrip otomatisasi satu-klik di browser untuk menginput ratusan data pengiriman barang ke portal logistik mitra tanpa ketik ulang.',
    detailedDescription: 'Staf admin biasanya menginput 80-120 resi manual per hari ke form website pihak ketiga. Dengan bookmarklet ini, staf cukup mengklik satu tombol di bookmark.',
    results: [
      'Kecepatan input melonjak dari 1 form/menit menjadi 20 form/menit',
      'Nol tingkat kesalahan salah ketik nama penerima atau kode resi (0% human error)',
      'Staf admin dapat fokus ke pelayanan pelanggan (customer care)'
    ],
    techStack: ['JavaScript Bookmarklet', 'DOM Manipulation', 'Browser Automation'],
    completionDate: 'Januari 2026'
  },
  {
    id: 'port-5',
    title: 'Sistem Template Excel Faktur & Stok Otomatis "Bengkel Motor Jaya"',
    clientName: 'Bengkel & Sparepart Motor Jaya',
    category: 'Administrasi',
    businessType: 'Otomotif & Servis',
    thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80',
    summary: 'Aplikasi kasir & cetak struk nota servis berbasis spreadsheet interaktif dengan peringatan stok menipis otomatis.',
    detailedDescription: 'Sistem administrasi lengkap dengan master database 800+ item sparepart, riwayat servis pelanggan, dan cetak invoice rapi dalam 3 detik.',
    results: [
      'Stok sparepart tidak pernah kehabisan mendadak berkat fitur Auto Low Stock Alert',
      'Pelanggan merasa lebih percaya karena menerima nota cetak komputer yang profesional',
      'Sangat ringan dijalankan di laptop tua bengkel tanpa perlu koneksi internet kencang'
    ],
    techStack: ['Interactive Excel Engine', 'VBA Macro', 'PDF Invoice Generator'],
    completionDate: 'Februari 2026'
  },
  {
    id: 'port-6',
    title: 'Website Profil Jasa Kontraktor & Renovasi "Griya Harmoni"',
    clientName: 'CV Griya Harmoni Mandiri',
    category: 'Pembuatan Website',
    businessType: 'Jasa Konstruksi & Interior',
    thumbnailUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=80',
    summary: 'Portofolio digital interaktif showcase hasil renovasi rumah sebelum & sesudah (before-after slider), kalkulator estimasi biaya bangun, dan integrasi WhatsApp.',
    detailedDescription: 'Website berfokus meyakinkan calon klien kelas menengah atas dengan tampilan elegan, testimoni foto asli, dan legalitas perusahaan yang jelas.',
    results: [
      'Mendapatkan 14 proyek renovasi baru dalam waktu 3 bulan pertama setelah website live',
      'Nilai transaksi rata-rata proyek meningkat 30% berkat branding yang solid',
      'Termasuk domain griyaharmoni.id dan hosting bisnis'
    ],
    techStack: ['React', 'Tailwind CSS', 'Before/After Slider', 'Domain .id Resmi'],
    liveUrl: 'https://griyaharmoni.example.com',
    completionDate: 'Januari 2026'
  }
];

export const INITIAL_LEADS: LeadConsultation[] = [
  {
    id: 'lead-1',
    createdAt: '2026-08-14 09:30',
    fullName: 'Bambang Sudiro',
    whatsappNumber: '081288992211',
    businessName: 'Toko Roti Mama Nia',
    businessType: 'Kuliner & Bakery',
    serviceCategory: 'Pembuatan Website',
    specificServiceId: 'srv-ecommerce',
    estimatedBudget: 'Rp 1.500.000 - Rp 2.500.000',
    projectDetails: 'Mau buat katalog online untuk pemesanan kue ulang tahun & roti harian dengan checkout WA langsung.',
    status: 'Sedang Diskusi'
  },
  {
    id: 'lead-2',
    createdAt: '2026-08-15 14:15',
    fullName: 'Dewi Lestari',
    whatsappNumber: '085712345678',
    businessName: 'Hijab Chic Store',
    businessType: 'Fashion Muslim',
    serviceCategory: 'Manajemen Data',
    specificServiceId: 'srv-data-analytics',
    estimatedBudget: 'Rp 500.000 - Rp 1.000.000',
    projectDetails: 'Butuh dashboard visualisasi omzet dari marketplace Shopee dan Tokopedia selama 1 tahun terakhir.',
    status: 'Baru'
  },
  {
    id: 'lead-3',
    createdAt: '2026-08-16 08:20',
    fullName: 'Hendro Wijaya',
    whatsappNumber: '081987654321',
    businessName: 'CV Sumber Makmur Logistik',
    businessType: 'Ekspedisi & Distribusi',
    serviceCategory: 'Otomatisasi & Alat',
    specificServiceId: 'srv-automation-bot',
    estimatedBudget: 'Rp 500.000 - Rp 800.000',
    projectDetails: 'Mau bot/bookmarklet untuk isi data manifes barang ke web vendor pelayaran.',
    status: 'Pengerjaan'
  }
];

export const INITIAL_INVOICES: InvoiceItem[] = [
  {
    id: 'inv-101',
    invoiceNumber: 'INV-DW-202608-001',
    createdAt: '2026-08-10',
    dueDate: '2026-08-17',
    clientName: 'Bambang Sudiro',
    clientBusiness: 'Toko Roti Mama Nia',
    clientWhatsapp: '081288992211',
    projectTitle: 'DP 50% Pembuatan Toko Online E-Commerce WhatsApp',
    serviceCategory: 'Pembuatan Website',
    termType: 'DP (50%)',
    amount: 1000000,
    originalProjectTotal: 2000000,
    paymentGateway: 'Xendit Invoice',
    generatedPaymentUrl: 'https://checkout.xendit.co/v2/inv-dw-202608-001-bakery',
    notes: 'Pembayaran termin 1 untuk mulai proses desain & setup domain tokorotimamania.com',
    status: 'Terbayar',
    paidAt: '2026-08-11 11:20'
  },
  {
    id: 'inv-102',
    invoiceNumber: 'INV-DW-202608-002',
    createdAt: '2026-08-15',
    dueDate: '2026-08-20',
    clientName: 'Hendro Wijaya',
    clientBusiness: 'CV Sumber Makmur Logistik',
    clientWhatsapp: '081987654321',
    projectTitle: 'Pembayaran Penuh Pembuatan Robot Bookmarklet Input Web',
    serviceCategory: 'Otomatisasi & Alat',
    termType: 'Penuh (100%)',
    amount: 600000,
    originalProjectTotal: 600000,
    paymentGateway: 'DANA Bisnis / QRIS',
    generatedPaymentUrl: 'https://link.dana.id/pay/dokterweb-inv-102',
    qrisPayload: '00020101021226580016ID.DANA.WWW01189360091800000000005204581253033605802ID5910DOKTER WEB6007JAKARTA61051234062200516INV-DW-202608-0026304ABCD',
    notes: 'Pembayaran robot bookmarklet input form web pelayaran + panduan instalasi browser.',
    status: 'Pending'
  }
];

export const DEFAULT_APP_SETTINGS: AppSettings = {
  adminPin: '1234',
  brandName: 'Dokter Web',
  brandTagline: 'Solusi Digital & IT Ramah Kantong UMKM',
  ownerName: 'Tim Konsultan Dokter Web',
  whatsappNumber: '6281234567890',
  email: 'halo@dokterweb.id',
  address: 'Digital Hub Sentra UMKM Indonesia',
  bankAccounts: [
    {
      bank: 'BCA (Bank Central Asia)',
      accountNumber: '8820-192-384',
      accountHolder: 'DOKTER WEB INDONESIA'
    },
    {
      bank: 'Bank Mandiri',
      accountNumber: '137-00-98213-902',
      accountHolder: 'DOKTER WEB INDONESIA'
    },
    {
      bank: 'Bank BRI',
      accountNumber: '0341-01-002891-53-8',
      accountHolder: 'DOKTER WEB INDONESIA'
    }
  ],
  qrisImageUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://dokterweb.id/pay/qris-umkm-demo',
  xenditApiKeyMasked: 'xnd_development_masked_preview_key'
};
