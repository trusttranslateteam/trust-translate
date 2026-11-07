export const WHATSAPP_NUMBER = "6285394865371";
export const WHATSAPP_DISPLAY = "0853 9486 5371";
export const EMAIL = "trusttranslate.team@gmail.com";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function whatsappLink(message: string, phoneNumber = WHATSAPP_NUMBER): string {
  const normalizedNumber = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(message)}`;
}

export function emailLink(subject: string, body: string, email = EMAIL): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type QuoteDetails = {
  name: string;
  service: string;
  direction: string;
  pages: string;
  detail: string;
};

export function quoteMessage(values: QuoteDetails, english = false): string {
  if (english) {
    return [
      "Hello TRUST Translate, I'd like to ask for a translation quotation.",
      `Name: ${values.name.trim() || "Not provided"}`,
      `Service: ${values.service}`,
      `Translation direction: ${values.direction}`,
      `Number of pages: ${values.pages.trim() || "To be confirmed"}`,
      `Additional details: ${values.detail.trim() || "None"}`,
      "Please let me know the next steps. Thank you.",
    ].join("\n");
  }
  return [
    "Halo TRUST Translate, saya ingin konsultasi/menanyakan penawaran terjemahan.",
    `Nama: ${values.name.trim() || "Belum diisi"}`,
    `Jenis layanan: ${values.service}`,
    `Arah penerjemahan: ${values.direction}`,
    `Jumlah halaman: ${values.pages.trim() || "Akan dikonfirmasi"}`,
    `Keterangan tambahan: ${values.detail.trim() || "Tidak ada"}`,
    "Mohon informasikan langkah selanjutnya. Terima kasih.",
  ].join("\n");
}
