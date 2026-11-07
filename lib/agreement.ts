export type AgreementArticle = {
  title: string;
  paragraphs: string[];
  items?: string[];
  listType?: "ol" | "ul";
};

export const agreementArticles: Record<"id" | "en", AgreementArticle[]> = {
  en: [
    {
      title: "Article 1 – Parties to the Agreement",
      paragraphs: ["This agreement is made between:"],
      items: [
        "First Party: Trust Translate, acting as the translation service provider.",
        "Second Party: The customer who uses Trust Translate's translation services."
      ],
      listType: "ul"
    },
    {
      title: "Article 2 – Scope of Services",
      paragraphs: ["Trust Translate provides document translation services, including:"],
      items: [
        "Academic documents.",
        "Journals and scientific articles.",
        "Business documents.",
        "Personal documents.",
        "General documents."
      ],
      listType: "ol"
    },
    {
      title: "Article 3 – Fees and Payment",
      paragraphs: [
        "Translation fees are determined based on the type of document, number of pages, language pair, and level of complexity.",
        "Customers are required to make payments according to the agreed amount.",
        "The translation process will begin once the payment has been confirmed."
      ]
    },
    {
      title: "Article 4 – Processing Time",
      paragraphs: [
        "The processing time depends on the number of pages and the complexity of the document.",
        "The estimated completion time will be communicated to the customer before the work begins.",
        "In the event of a delay, Trust Translate is required to inform the customer accordingly."
      ]
    },
    {
      title: "Article 5 – Document Confidentiality",
      paragraphs: [
        "Trust Translate is obligated to maintain the confidentiality of all customer documents.",
        "Customer documents must not be disclosed or distributed without the customer's consent, except when required by law.",
        "Documents may only be used for translation purposes."
      ]
    },
    {
      title: "Article 6 – Revisions",
      paragraphs: [
        "Customers are entitled to request revisions if translation errors are found that do not comply with the source document or agreed requirements.",
        "Minor revisions resulting from translator errors will not incur additional charges.",
        "Changes to the original source document after the translation process has begun may incur additional fees, subject to mutual agreement."
      ]
    },
    {
      title: "Article 7 – Order Cancellation",
      paragraphs: [
        "Customers may request order cancellation before the translation process begins.",
        "Refund conditions will be determined based on the stage of completion and the agreement between both parties.",
        "If cancellation occurs after the work has started, the costs incurred may be reasonably deducted."
      ]
    },
    {
      title: "Article 8 – Rights and Responsibilities",
      paragraphs: [
        "Trust Translate is responsible for providing translation results in accordance with the agreed terms.",
        "Customers are responsible for providing clear source documents, accurate information, and making payments in accordance with the agreement."
      ]
    },
    {
      title: "Article 9 – Dispute Resolution",
      paragraphs: [
        "In the event of a dispute, both parties agree to resolve the matter through mutual discussion and negotiation before pursuing other legal measures."
      ]
    },
    {
      title: "Article 10 – Agreement and Consent",
      paragraphs: [
        "By accepting this agreement, both parties acknowledge that they have read, understood, and agreed to all the terms and conditions of Trust Translate's translation services."
      ]
    }
  ],
  id: [
    {
      title: "Pasal 1 – Para Pihak dalam Perjanjian",
      paragraphs: ["Perjanjian ini dibuat antara:"],
      items: [
        "Pihak Pertama: Trust Translate, bertindak sebagai penyedia jasa penerjemahan.",
        "Pihak Kedua: Pelanggan yang menggunakan layanan penerjemahan Trust Translate."
      ],
      listType: "ul"
    },
    {
      title: "Pasal 2 – Ruang Lingkup Layanan",
      paragraphs: ["Trust Translate menyediakan layanan penerjemahan dokumen, termasuk:"],
      items: [
        "Dokumen akademik.",
        "Jurnal dan artikel ilmiah.",
        "Dokumen bisnis.",
        "Dokumen pribadi.",
        "Dokumen umum."
      ],
      listType: "ol"
    },
    {
      title: "Pasal 3 – Biaya dan Pembayaran",
      paragraphs: [
        "Biaya penerjemahan ditentukan berdasarkan jenis dokumen, jumlah halaman, pasangan bahasa, dan tingkat kompleksitas.",
        "Pelanggan wajib melakukan pembayaran sesuai jumlah yang telah disepakati.",
        "Proses penerjemahan akan dimulai setelah pembayaran dikonfirmasi."
      ]
    },
    {
      title: "Pasal 4 – Waktu Pengerjaan",
      paragraphs: [
        "Waktu pengerjaan bergantung pada jumlah halaman dan kompleksitas dokumen.",
        "Estimasi waktu penyelesaian akan disampaikan kepada pelanggan sebelum pekerjaan dimulai.",
        "Jika terjadi keterlambatan, Trust Translate wajib menginformasikan hal tersebut kepada pelanggan."
      ]
    },
    {
      title: "Pasal 5 – Kerahasiaan Dokumen",
      paragraphs: [
        "Trust Translate berkewajiban menjaga kerahasiaan seluruh dokumen pelanggan.",
        "Dokumen pelanggan tidak boleh diungkapkan atau didistribusikan tanpa persetujuan pelanggan, kecuali jika diwajibkan oleh hukum.",
        "Dokumen hanya boleh digunakan untuk keperluan penerjemahan."
      ]
    },
    {
      title: "Pasal 6 – Revisi",
      paragraphs: [
        "Pelanggan berhak mengajukan revisi jika ditemukan kesalahan terjemahan yang tidak sesuai dengan dokumen sumber atau persyaratan yang telah disepakati.",
        "Revisi minor akibat kesalahan penerjemah tidak dikenakan biaya tambahan.",
        "Perubahan pada dokumen sumber setelah proses penerjemahan dimulai dapat dikenakan biaya tambahan berdasarkan kesepakatan bersama."
      ]
    },
    {
      title: "Pasal 7 – Pembatalan Pesanan",
      paragraphs: [
        "Pelanggan dapat mengajukan pembatalan pesanan sebelum proses penerjemahan dimulai.",
        "Ketentuan pengembalian dana ditentukan berdasarkan tahap penyelesaian pekerjaan dan kesepakatan kedua belah pihak.",
        "Jika pembatalan dilakukan setelah pekerjaan dimulai, biaya yang telah dikeluarkan dapat dipotong secara wajar."
      ]
    },
    {
      title: "Pasal 8 – Hak dan Tanggung Jawab",
      paragraphs: [
        "Trust Translate bertanggung jawab memberikan hasil terjemahan sesuai ketentuan yang telah disepakati.",
        "Pelanggan bertanggung jawab menyediakan dokumen sumber yang jelas, informasi yang akurat, serta melakukan pembayaran sesuai perjanjian."
      ]
    },
    {
      title: "Pasal 9 – Penyelesaian Perselisihan",
      paragraphs: [
        "Jika terjadi perselisihan, kedua belah pihak sepakat menyelesaikannya melalui diskusi dan musyawarah sebelum menempuh langkah hukum lainnya."
      ]
    },
    {
      title: "Pasal 10 – Persetujuan dan Kesepakatan",
      paragraphs: [
        "Dengan menyetujui perjanjian ini, kedua belah pihak menyatakan telah membaca, memahami, dan menyetujui seluruh syarat dan ketentuan layanan penerjemahan Trust Translate."
      ]
    }
  ]
};
