export type ServiceCategory = 
  | 'Pembuatan Website'
  | 'Manajemen Data'
  | 'Otomatisasi & Alat'
  | 'Administrasi';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  title: string;
  priceRange: string;
  minPrice: number;
  maxPrice: number;
  description: string;
  deliverables: string[];
  includedNotice?: string;
  badge?: string;
  iconName: string;
  isPopular?: boolean;
  estimatedDuration: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  clientName: string;
  category: ServiceCategory;
  businessType: string;
  thumbnailUrl: string;
  imageUrl?: string;
  summary: string;
  description?: string;
  detailedDescription?: string;
  results: string[];
  result?: string;
  techStack: string[];
  tags?: string[];
  liveUrl?: string;
  demoUrl?: string;
  completionDate: string;
  completionTime?: string;
}

export interface LeadConsultation {
  id: string;
  createdAt: string;
  fullName: string;
  whatsappNumber: string;
  businessName: string;
  businessType: string;
  serviceCategory: ServiceCategory;
  specificServiceId?: string;
  estimatedBudget: string;
  projectDetails: string;
  status: 'Baru' | 'Sedang Diskusi' | 'Pengerjaan' | 'Selesai' | 'Dibatalkan';
}

export type PaymentMethodType = 'Xendit Invoice' | 'DANA Bisnis / QRIS' | 'Transfer Bank BCA' | 'Transfer Bank Mandiri' | 'E-Wallet';

export interface InvoiceItem {
  id: string;
  invoiceNumber: string;
  createdAt: string;
  dueDate: string;
  clientName: string;
  clientBusiness: string;
  clientWhatsapp: string;
  projectTitle: string;
  serviceCategory: ServiceCategory;
  termType: 'Penuh (100%)' | 'DP (50%)' | 'Pelunasan (50%)' | 'Termin Khusus';
  amount: number;
  originalProjectTotal: number;
  paymentGateway: PaymentMethodType;
  generatedPaymentUrl: string;
  qrisPayload?: string;
  notes?: string;
  status: 'Pending' | 'Terbayar' | 'Kadaluarsa' | 'Dibatalkan';
  paidAt?: string;
}

export interface AppSettings {
  adminPin: string;
  brandName: string;
  brandTagline: string;
  ownerName: string;
  whatsappNumber: string;
  email: string;
  address: string;
  bankAccounts: {
    bank: string;
    accountNumber: string;
    accountHolder: string;
  }[];
  qrisImageUrl: string;
  xenditApiKeyMasked?: string;
}
