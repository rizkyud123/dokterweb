import { formatRupiah } from './currency';
import { InvoiceItem, LeadConsultation, ServiceItem } from '../types';

export function cleanPhone(phone: string): string {
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = '62' + cleaned.slice(1);
  } else if (cleaned.startsWith('8')) {
    cleaned = '62' + cleaned;
  }
  return cleaned;
}

export function generateBookingWaUrl(
  ownerPhone: string,
  lead: Omit<LeadConsultation, 'id' | 'createdAt' | 'status'>,
  serviceName?: string
): { url: string; rawText: string } {
  const targetPhone = cleanPhone(ownerPhone);
  
  const text = `*HALO DOKTER WEB - KONSULTASI LAYANAN DIGITAL* 👋

Saya ingin berkonsultasi mengenai solusi digital untuk usaha saya. Berikut data rinciannya:

👤 *Nama Klien:* ${lead.fullName}
🏢 *Nama Usaha:* ${lead.businessName} (${lead.businessType})
📱 *No. WhatsApp:* ${lead.whatsappNumber}

🛠️ *Layanan yang Diminati:* 
${serviceName ? `*${serviceName}* (${lead.serviceCategory})` : lead.serviceCategory}

💰 *Estimasi Budget:* ${lead.estimatedBudget || 'Menyesuaikan Rekomendasi'}

📝 *Kebutuhan / Catatan Proyek:*
"${lead.projectDetails || '-'}"

---
_Mohon info rekomendasi paket, jadwal diskusi, dan estimasi waktu pengerjaannya. Terima kasih!_`;

  const encoded = encodeURIComponent(text);
  return {
    url: `https://wa.me/${targetPhone}?text=${encoded}`,
    rawText: text,
  };
}

export function generateInvoiceWaUrl(
  invoice: InvoiceItem,
  bankDetailsText: string
): { url: string; rawText: string } {
  const targetPhone = cleanPhone(invoice.clientWhatsapp);

  const text = `*TAGIHAN PEMBAYARAN PROYEK - DOKTER WEB* 🧾

Halo Kak *${invoice.clientName}* (${invoice.clientBusiness}),
Berikut kami kirimkan rincian invoice untuk proyek digital Anda:

📌 *No. Invoice:* \`${invoice.invoiceNumber}\`
🎯 *Proyek:* ${invoice.projectTitle}
📊 *Kategori:* ${invoice.serviceCategory}
🗓️ *Jatuh Tempo:* ${invoice.dueDate}

💳 *Jenis Pembayaran:* ${invoice.termType}
💵 *Total Tagihan:* *${formatRupiah(invoice.amount)}*
${invoice.termType !== 'Penuh (100%)' ? `_(Total Kontrak Proyek: ${formatRupiah(invoice.originalProjectTotal)})_` : ''}

🔗 *Link Pembayaran Online:*
${invoice.generatedPaymentUrl}

${bankDetailsText ? `🏧 *Pilihan Transfer Bank:* \n${bankDetailsText}\n` : ''}
${invoice.notes ? `💬 *Catatan:* ${invoice.notes}\n` : ''}
---
_Setelah melakukan pembayaran, mohon kirimkan bukti transfer ke nomor WhatsApp ini agar proyek dapat segera kami proses/serahterimakan. Terima kasih banyak atas kepercayaannya!_ 🙏`;

  const encoded = encodeURIComponent(text);
  return {
    url: targetPhone ? `https://wa.me/${targetPhone}?text=${encoded}` : `https://wa.me/?text=${encoded}`,
    rawText: text,
  };
}

export function generateQuickConsultationWaUrl(
  ownerPhone: string,
  service?: ServiceItem
): string {
  const targetPhone = cleanPhone(ownerPhone);
  let text = `Halo Tim Dokter Web! Saya tertarik ingin konsultasi solusi digital untuk UMKM saya.`;
  if (service) {
    text = `Halo Tim Dokter Web! Saya tertarik dengan layanan *${service.title}* (${service.priceRange}). Bisakah saya konsultasi kebutuhan usaha saya?`;
  }
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`;
}
