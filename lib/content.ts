export type Language = "id" | "en";

export const services = [
  { key: "document", name: "Translate Document", priceIdToEn: 20000, priceEnToId: 15000 },
  { key: "academic", name: "Academic Translation", priceIdToEn: 30000, priceEnToId: 25000 },
  { key: "legal", name: "Legal Translation", priceIdToEn: 40000, priceEnToId: 35000 },
  { key: "website", name: "Website Translation", priceIdToEn: 45000, priceEnToId: 40000 },
] as const;

export const samples = [
  {
    key: "academic",
    source: "Penelitian ini bertujuan untuk menganalisis pengaruh teknologi digital terhadap efisiensi operasional pada perusahaan rintisan di Indonesia.",
    result: "This study aims to analyze the impact of digital technology on operational efficiency in startup companies in Indonesia.",
  },
  {
    key: "business",
    source: "Kami senang dapat bekerja sama dengan perusahaan Anda dan berharap dapat menjalin kemitraan yang saling menguntungkan di masa depan.",
    result: "We are pleased to cooperate with your company and look forward to establishing a mutually beneficial partnership in the future.",
  },
] as const;

export type Copy = {
  nav: string[];
  navCta: string;
  heroLabel: string;
  heroTitle1: string;
  heroTitle2: string;
  heroDescription: string;
  heroCta1: string;
  heroCta2: string;
  heroPills: string[];
  heroArtLabel: string;
  heroArtSource: string;
  heroArtResult: string;
  heroArtStatus: string;
  heroVisualAlt: string;
  heroChipTitle: string;
  heroChipSubtitle: string;
  heroChipBottomSource: string;
  heroChipBottomTarget: string;
  heroChipBottomSubtitle: string;
  heroSampleSourceText: string;
  heroSampleTargetText: string;
  skipToContent: string;
  mainNavAria: string;
  languageSelectorAria: string;
  openMenuAria: string;
  closeMenuAria: string;
  serviceTickerAria: string;
  marquee: string[];
  servicesLabel: string;
  servicesTitle: string;
  servicesDesc: string;
  servicesCards: string[];
  servicesAction: string;
  aboutLabel: string;
  aboutTitle1: string;
  aboutTitle2: string;
  aboutDesc: string;
  aboutVision: string;
  aboutVisionDesc: string;
  aboutMission: string;
  aboutMissionDesc: string;
  aboutFeature: string;
  aboutFeatureNote: string;
  aboutGraphicAlt: string;
  aboutGraphicSourceLabel: string;
  aboutGraphicSourceTitle: string;
  aboutGraphicSourceDescription: string;
  aboutGraphicTargetLabel: string;
  aboutGraphicTargetTitle: string;
  aboutGraphicTargetDescription: string;
  aboutGraphicBadgeTitle: string;
  aboutGraphicBadgeDescription: string;
  processLabel: string;
  processTitle1: string;
  processTitle2: string;
  processDesc: string;
  processSteps: { title: string; desc: string }[];
  pricingLabel: string;
  pricingTitle: string;
  pricingDesc: string;
  pricingPer: string;
  pricingDirectionIdToEn: string;
  pricingDirectionEnToId: string;
  pricingAction: string;
  pricingNote: string;
  pricingHighlight: string;
  samplesLabel: string;
  samplesTitle: string;
  samplesDesc: string;
  sampleCategories: string[];
  sampleFrom: string;
  sampleTo: string;
  termsLabel: string;
  termsTitle: string;
  termsDesc: string;
  faqLabel: string;
  faqTitle: string;
  faqDesc: string;
  faqs: { question: string; answer: string }[];
  faqAction: string;
  faqWhatsAppMessage: string;
  contactLabel: string;
  contactTitle1: string;
  contactTitle2: string;
  contactDesc: string;
  contactWhatsApp: string;
  contactEmail: string;
  contactHoursLabel: string;
  contactHours: string;
  defaultWhatsAppMessage: string;
  serviceWhatsAppTemplate: string;
  pricingWhatsAppTemplate: string;
  pricingEmailSubject: string;
  pricingEmailTemplate: string;
  orderEmailSubject: string;
  quoteMessageTemplate: string;
  pricingEmailAria: string;
  orderLabel: string;
  orderTitle: string;
  orderDesc: string;
  orderName: string;
  orderNamePlaceholder: string;
  orderService: string;
  orderDirection: string;
  orderDirectionIdToEn: string;
  orderDirectionEnToId: string;
  orderPages: string;
  orderPagesPlaceholder: string;
  orderDetail: string;
  orderDetailPlaceholder: string;
  orderActionWA: string;
  orderActionEmail: string;
  orderPrivacy: string;
  orderPickService: string;
  footerDesc: string;
  footerExplore: string;
  footerContact: string;
  footerCopyright: string;
  footerTag: string;
  backTop: string;
  seoTitle: string;
  seoDescription: string;
};

export const copy: Record<Language, Copy> = {
  id: {
    nav: ["Beranda", "Layanan", "Tentang", "Alur", "Harga", "Contoh", "FAQ", "Kontak"],
    navCta: "Konsultasi Gratis",
    heroLabel: "ONLINE TRANSLATION SERVICE",
    heroTitle1: "Terjemahan Akurat,",
    heroTitle2: "Makna Terjaga",
    heroDescription: "Dari riset akademik hingga dokumen profesional, TRUST Translate menghadirkan penerjemahan oleh tenaga ahli untuk komunikasi yang jelas dan akurat.",
    heroCta1: "Konsultasi via WhatsApp",
    heroCta2: "Lihat Layanan Kami",
    heroPills: ["Kerahasiaan dokumen", "Ketentuan revisi jelas", "Layanan online"],
    heroArtLabel: "DOCUMENT TRANSLATION",
    heroArtSource: "Bahasa Indonesia",
    heroArtResult: "English Translation",
    heroArtStatus: "Ready to translate",
    heroVisualAlt: "Ilustrasi proses penerjemahan dokumen",
    heroChipTitle: "Setiap kata berarti",
    heroChipSubtitle: "{{brand}}",
    heroChipBottomSource: "Indonesia",
    heroChipBottomTarget: "English",
    heroChipBottomSubtitle: "Makna tetap terjaga",
    heroSampleSourceText: "Setiap kata punya makna yang penting.",
    heroSampleTargetText: "Every word carries important meaning.",
    skipToContent: "Lewati ke konten",
    mainNavAria: "Navigasi utama",
    languageSelectorAria: "Pilih bahasa",
    openMenuAria: "Buka navigasi",
    closeMenuAria: "Tutup navigasi",
    serviceTickerAria: "Daftar layanan penerjemahan",
    marquee: ["General Document", "Academic Translation", "Legal Translation", "Website Translation"],
    servicesLabel: "LAYANAN KAMI",
    servicesTitle: "Satu partner, beragam kebutuhan bahasa.",
    servicesDesc: "Setiap dokumen memiliki konteksnya sendiri. Temukan jenis layanan yang sesuai dengan kebutuhan Anda.",
    servicesCards: [
      "Untuk dokumen umum maupun resmi yang membutuhkan terjemahan dengan bahasa yang jelas dan tepat.",
      "Untuk jurnal, skripsi, artikel ilmiah, serta teks akademik yang memerlukan ketepatan istilah.",
      "Untuk dokumen hukum dan kontrak, dengan perhatian pada kejelasan isi dan konteks dokumen.",
      "Untuk konten website dan aplikasi agar informasi mudah dipahami pengguna dalam bahasa tujuan.",
    ],
    servicesAction: "Tanyakan layanan",
    aboutLabel: "KENALI TRUST TRANSLATE",
    aboutTitle1: "Kami percaya setiap",
    aboutTitle2: "kata punya arti.",
    aboutDesc: "TRUST Translate adalah layanan penerjemahan online bagi individu, pelajar, dan institusi. Kami berkomitmen membantu kebutuhan komunikasi, pendidikan, dan pekerjaan melalui terjemahan yang akurat, tepat waktu, dan profesional.",
    aboutVision: "Visi kami",
    aboutVisionDesc: "Menjadi layanan penerjemahan terpercaya.",
    aboutMission: "Misi kami",
    aboutMissionDesc: "Memberikan layanan terjemahan berkualitas, tepat waktu, dan berorientasi pada kepuasan pelanggan.",
    aboutFeature: "Di balik setiap dokumen, ada pesan yang penting.",
    aboutFeatureNote: "Kami membantu menjembatani bahasa tanpa kehilangan konteks.",
    aboutGraphicAlt: "Ilustrasi komunikasi dalam dua bahasa",
    aboutGraphicSourceLabel: "01 / ID",
    aboutGraphicSourceTitle: "Bahasa Indonesia",
    aboutGraphicSourceDescription: "Makna yang jelas membuat komunikasi lebih baik.",
    aboutGraphicTargetLabel: "02 / EN",
    aboutGraphicTargetTitle: "English",
    aboutGraphicTargetDescription: "Clear meaning makes communication better.",
    aboutGraphicBadgeTitle: "Konteks diutamakan",
    aboutGraphicBadgeDescription: "Makna tetap terjaga",
    processLabel: "CARA KERJA",
    processTitle1: "Praktis dari awal",
    processTitle2: "sampai diterjemahkan.",
    processDesc: "Empat langkah sederhana untuk memulai pesanan. Komunikasi dan konfirmasi dilakukan langsung bersama tim kami.",
    processSteps: [
      { title: "Ceritakan kebutuhan", desc: "Hubungi WhatsApp atau email dan jelaskan jenis dokumen yang ingin diterjemahkan." },
      { title: "Konfirmasi harga", desc: "Pilih jenis layanan, lalu konfirmasikan biaya berdasarkan jumlah halaman atau kata." },
      { title: "Lakukan pembayaran", desc: "Setelah harga disepakati, selesaikan pembayaran sesuai instruksi yang diberikan." },
      { title: "Mulai diproses", desc: "Penerjemahan dimulai setelah pembayaran dikonfirmasi." },
    ],
    pricingLabel: "HARGA TRANSPARAN",
    pricingTitle: "Pilih layanan sesuai kebutuhan Anda.",
    pricingDesc: "Harga penerjemahan per halaman atau per 2.500 kata untuk dua arah bahasa: Inggris ke Indonesia dan Indonesia ke Inggris.",
    pricingPer: "/ halaman",
    pricingDirectionIdToEn: "ID → EN",
    pricingDirectionEnToId: "EN → ID",
    pricingAction: "Pesan layanan",
    pricingNote: "Biaya ditentukan berdasarkan jenis dokumen, jumlah halaman, pasangan bahasa, dan tingkat kompleksitas. Total biaya akan dikonfirmasi kepada pelanggan sebelum pekerjaan dimulai. Waktu pengerjaan ditentukan berdasarkan tingkat kompleksitas terjemahan dan layanan yang dipilih.",
    pricingHighlight: "DOKUMEN HUKUM",
    samplesLabel: "CONTOH TERJEMAHAN",
    samplesTitle: "Biar hasilnya yang berbicara.",
    samplesDesc: "Berikut contoh penerjemahan singkat dari dokumen akademik dan komunikasi bisnis.",
    sampleCategories: ["Akademik", "Bisnis / Umum"],
    sampleFrom: "TEKS ASLI • INDONESIA",
    sampleTo: "HASIL TERJEMAHAN • ENGLISH",
    termsLabel: "KETENTUAN LAYANAN",
    termsTitle: "Service Agreement",
    termsDesc: "Baca perjanjian berikut untuk memahami ruang lingkup layanan, biaya, waktu pengerjaan, kerahasiaan, revisi, dan tanggung jawab kedua belah pihak.",
    faqLabel: "SERING DITANYAKAN",
    faqTitle: "Punya pertanyaan? Kami bantu jawab.",
    faqDesc: "Baca informasi ringkas di bawah atau hubungi kami untuk pertanyaan mengenai dokumen Anda.",
    faqs: [
      { question: "Dokumen apa saja yang bisa diterjemahkan?", answer: "Ruang lingkup perjanjian mencakup dokumen akademik, jurnal dan artikel ilmiah, dokumen bisnis, dokumen pribadi, serta dokumen umum. Paket layanan juga menampilkan penerjemahan dokumen hukum dan konten website." },
      { question: "Berapa biaya terjemahan?", answer: "Harga EN → ID / ID → EN: Translate Document Rp15.000 / Rp20.000, Academic Translation Rp25.000 / Rp30.000, Legal Translation Rp35.000 / Rp40.000 (per halaman), dan Website Translation Rp40.000 / Rp45.000 (per 2.500 kata). Biaya akhir ditentukan berdasarkan jenis dokumen, jumlah halaman, pasangan bahasa, dan tingkat kompleksitas." },
      { question: "Apakah dokumen saya dijaga kerahasiaannya?", answer: "TRUST Translate berkewajiban menjaga kerahasiaan seluruh dokumen pelanggan. Dokumen tidak boleh diungkapkan atau didistribusikan tanpa persetujuan pelanggan, kecuali jika diwajibkan oleh hukum, dan hanya boleh digunakan untuk keperluan penerjemahan." },
      { question: "Apakah saya boleh meminta revisi?", answer: "Pelanggan dapat meminta revisi jika ditemukan kesalahan terjemahan yang tidak sesuai dengan dokumen sumber atau persyaratan yang disepakati. Revisi minor akibat kesalahan penerjemah tidak dikenakan biaya tambahan. Perubahan pada dokumen sumber setelah proses dimulai dapat dikenakan biaya tambahan berdasarkan kesepakatan bersama." },
      { question: "Kapan dokumen mulai dikerjakan?", answer: "Proses penerjemahan dimulai setelah pembayaran dikonfirmasi." },
      { question: "Apakah layanan Legal termasuk penerjemah tersumpah?", answer: "Informasi layanan saat ini mencakup penerjemahan dokumen hukum dan kontrak. Jika membutuhkan penerjemah tersumpah atau legalisasi, harap konfirmasikan ketersediaannya terlebih dahulu melalui WhatsApp atau email." },
    ],
    faqAction: "Tanya pertanyaan lain",
    faqWhatsAppMessage: "Halo {{brand}}, saya punya pertanyaan mengenai layanan terjemahan.",
    contactLabel: "MULAI DARI SINI",
    contactTitle1: "Siap menerjemahkan",
    contactTitle2: "dokumen Anda?",
    contactDesc: "Isi detail singkat untuk menyiapkan pesan konsultasi, lalu pilih WhatsApp atau email. Tidak ada unggahan dokumen atau pembayaran di website ini.",
    contactWhatsApp: "WhatsApp",
    contactEmail: "Email",
    contactHoursLabel: "JAM OPERASIONAL",
    contactHours: "Senin – Sabtu, 08.00 – 17.00 WIB",
    defaultWhatsAppMessage: "Halo {{brand}}, saya ingin berkonsultasi tentang layanan penerjemahan.",
    serviceWhatsAppTemplate: "Halo {{brand}}, saya ingin bertanya tentang layanan {{service}}.",
    pricingWhatsAppTemplate: "Halo {{brand}}, saya ingin memesan {{service}}. Harga ID → EN: {{idToEn}}{{unit}}. Harga EN → ID: {{enToId}}{{unit}}. Mohon konfirmasi biaya dan proses selanjutnya.",
    pricingEmailSubject: "Permintaan layanan",
    pricingEmailTemplate: "Halo {{brand}}, saya ingin berkonsultasi/memesan layanan {{service}}.\nID → EN: {{idToEn}}{{unit}}.\nEN → ID: {{enToId}}{{unit}}.\nMohon informasi selanjutnya.",
    orderEmailSubject: "Konsultasi / Penawaran Terjemahan — {{brand}}",
    quoteMessageTemplate: "Halo {{brand}}, saya ingin konsultasi/menanyakan penawaran terjemahan.\nNama: {{name}}\nJenis layanan: {{service}}\nArah penerjemahan: {{direction}}\nJumlah halaman: {{pages}}\nKeterangan tambahan: {{detail}}\nMohon informasikan langkah selanjutnya. Terima kasih.",
    pricingEmailAria: "Kirim email tentang {{service}}",
    orderLabel: "FORM PERMINTAAN PENAWARAN",
    orderTitle: "Ceritakan kebutuhan Anda",
    orderDesc: "Kami akan menyiapkan pesan yang bisa Anda kirim langsung melalui kanal pilihan.",
    orderName: "Nama Anda",
    orderNamePlaceholder: "Nama lengkap / nama panggilan",
    orderService: "Jenis layanan",
    orderDirection: "Arah penerjemahan",
    orderDirectionIdToEn: "Indonesia ke Inggris (ID → EN)",
    orderDirectionEnToId: "Inggris ke Indonesia (EN → ID)",
    orderPages: "Jumlah halaman (opsional)",
    orderPagesPlaceholder: "Contoh: 5",
    orderDetail: "Pertanyaan atau detail tambahan",
    orderDetailPlaceholder: "Contoh: Dokumen akademik ID ke EN, perlu konsultasi biaya dan estimasi pengerjaan...",
    orderActionWA: "Kirim via WhatsApp",
    orderActionEmail: "Kirim via Email",
    orderPrivacy: "Tombol akan membuka aplikasi WhatsApp atau email Anda. Data tidak disimpan oleh website.",
    orderPickService: "Pilih layanan",
    footerDesc: "Dari riset akademik hingga dokumen profesional, TRUST Translate menghadirkan penerjemahan oleh tenaga ahli untuk komunikasi yang jelas dan akurat.",
    footerExplore: "Jelajahi",
    footerContact: "Hubungi kami",
    footerCopyright: "Seluruh hak dilindungi.",
    footerTag: "Your words, our attention.",
    backTop: "Kembali ke atas",
    seoTitle: "TRUST Translate | Terjemahkan dengan Percaya Diri",
    seoDescription: "TRUST Translate melayani penerjemahan dokumen umum, akademik, hukum, serta website dan aplikasi. Konsultasikan dokumen melalui WhatsApp atau email.",
  },
  en: {
    nav: ["Home", "Services", "About", "Process", "Pricing", "Samples", "FAQ", "Contact"],
    navCta: "Free Consultation",
    heroLabel: "ONLINE TRANSLATION SERVICE",
    heroTitle1: "Precision Translation,",
    heroTitle2: "Context Preserved",
    heroDescription: "From academic research to professional documents, TRUST Translate delivers expert human translation for clear, accurate communication.",
    heroCta1: "Consult via WhatsApp",
    heroCta2: "Explore Our Services",
    heroPills: ["Document confidentiality", "Clear revision terms", "Online service"],
    heroArtLabel: "DOCUMENT TRANSLATION",
    heroArtSource: "Bahasa Indonesia",
    heroArtResult: "English Translation",
    heroArtStatus: "Ready to translate",
    heroVisualAlt: "Illustration of the document translation process",
    heroChipTitle: "Every word matters",
    heroChipSubtitle: "{{brand}}",
    heroChipBottomSource: "Indonesian",
    heroChipBottomTarget: "English",
    heroChipBottomSubtitle: "Clear & connected",
    heroSampleSourceText: "Setiap kata punya makna yang penting.",
    heroSampleTargetText: "Every word carries important meaning.",
    skipToContent: "Skip to content",
    mainNavAria: "Main navigation",
    languageSelectorAria: "Select language",
    openMenuAria: "Open navigation",
    closeMenuAria: "Close navigation",
    serviceTickerAria: "Available translation services",
    marquee: ["General Document", "Academic Translation", "Legal Translation", "Website Translation"],
    servicesLabel: "OUR SERVICES",
    servicesTitle: "One partner for every language need.",
    servicesDesc: "Every document has its own context. Find a translation service that fits your goals.",
    servicesCards: [
      "General and official documents that need clear, accurate language.",
      "Journals, theses, scientific articles, and academic writing requiring careful terminology.",
      "Legal documents and contracts, with attention to clarity and context.",
      "Website and app content so people can understand your information in the target language.",
    ],
    servicesAction: "Ask about this service",
    aboutLabel: "GET TO KNOW TRUST TRANSLATE",
    aboutTitle1: "We believe every",
    aboutTitle2: "word matters.",
    aboutDesc: "TRUST Translate is an online translation service for individuals, students, and institutions. We are committed to supporting communication, education, and professional needs with accurate, timely, and professional translations.",
    aboutVision: "Our vision",
    aboutVisionDesc: "To become a trusted translation service.",
    aboutMission: "Our mission",
    aboutMissionDesc: "To provide quality translations on time, with a strong focus on customer satisfaction.",
    aboutFeature: "Behind every document is a meaningful message.",
    aboutFeatureNote: "We help bridge languages while keeping the context intact.",
    aboutGraphicAlt: "Illustration of communication in two languages",
    aboutGraphicSourceLabel: "01 / ID",
    aboutGraphicSourceTitle: "Bahasa Indonesia",
    aboutGraphicSourceDescription: "Makna yang jelas membuat komunikasi lebih baik.",
    aboutGraphicTargetLabel: "02 / EN",
    aboutGraphicTargetTitle: "English",
    aboutGraphicTargetDescription: "Clear meaning makes communication better.",
    aboutGraphicBadgeTitle: "Context first",
    aboutGraphicBadgeDescription: "Meaning preserved",
    processLabel: "HOW IT WORKS",
    processTitle1: "Simple from the first message",
    processTitle2: "to translation.",
    processDesc: "Four easy steps to begin your request. You'll confirm the details directly with our team.",
    processSteps: [
      { title: "Tell us what you need", desc: "Contact us via WhatsApp or email and describe your document." },
      { title: "Confirm the price", desc: "Choose a service and confirm the price based on the number of pages or words." },
      { title: "Complete payment", desc: "After agreeing on the price, pay according to the provided instructions." },
      { title: "Translation begins", desc: "Translation begins once the payment has been confirmed." },
    ],
    pricingLabel: "TRANSPARENT PRICING",
    pricingTitle: "Choose the right plan for your document.",
    pricingDesc: "Translation rates per page or per 2,500 words for both language directions: English to Indonesian and Indonesian to English.",
    pricingPer: "/ page",
    pricingDirectionIdToEn: "ID → EN",
    pricingDirectionEnToId: "EN → ID",
    pricingAction: "Request service",
    pricingNote: "Fees are determined by document type, number of pages, language pair, and level of complexity. The total fee will be confirmed with the customer before work begins. Turnaround time is determined by translation complexity and the selected service.",
    pricingHighlight: "LEGAL DOCUMENT",
    samplesLabel: "TRANSLATION SAMPLES",
    samplesTitle: "Let the translations speak.",
    samplesDesc: "Short examples from academic documents and business communication.",
    sampleCategories: ["Academic", "Business / General"],
    sampleFrom: "SOURCE TEXT • INDONESIAN",
    sampleTo: "TRANSLATION • ENGLISH",
    termsLabel: "SERVICE TERMS",
    termsTitle: "Service Agreement",
    termsDesc: "Please review this agreement to understand the scope of services, fees, processing time, confidentiality, revisions, and the responsibilities of both parties.",
    faqLabel: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "Questions? We're here to help.",
    faqDesc: "Check the quick answers below, or contact us about your particular document.",
    faqs: [
      { question: "Which documents can you translate?", answer: "The agreement covers academic documents, journals and scientific articles, business documents, personal documents, and general documents. The service packages also list legal document and website translation." },
      { question: "How much does translation cost?", answer: "EN → ID / ID → EN rates: Translate Document IDR 15,000 / IDR 20,000, Academic Translation IDR 25,000 / IDR 30,000, Legal Translation IDR 35,000 / IDR 40,000 (per page), and Website Translation IDR 40,000 / IDR 45,000 (per 2,500 words). Final fees depend on document type, number of pages, language pair, and complexity." },
      { question: "Will my documents be confidential?", answer: "Trust Translate is obligated to maintain the confidentiality of all customer documents. Documents must not be disclosed or distributed without the customer's consent, except when required by law, and may only be used for translation purposes." },
      { question: "Can I request revisions?", answer: "Customers may request revisions if translation errors do not comply with the source document or agreed requirements. Minor revisions resulting from translator errors will not incur additional charges. Changes to the source document after work has begun may incur additional fees, subject to mutual agreement." },
      { question: "When will my document be processed?", answer: "The translation process begins once the payment has been confirmed." },
      { question: "Is sworn or certified legal translation available?", answer: "The listed legal service covers legal documents and contracts. Please confirm availability of sworn translation or legalization with our team before ordering." },
    ],
    faqAction: "Ask another question",
    faqWhatsAppMessage: "Hello {{brand}}, I have a question about your translation services.",
    contactLabel: "START HERE",
    contactTitle1: "Ready to translate",
    contactTitle2: "your document?",
    contactDesc: "Share a few details to prepare a message, then choose WhatsApp or email. This website does not accept document uploads or payments.",
    contactWhatsApp: "WhatsApp",
    contactEmail: "Email",
    contactHoursLabel: "BUSINESS HOURS",
    contactHours: "Monday – Saturday, 08:00 – 17:00 WIB",
    defaultWhatsAppMessage: "Hello {{brand}}, I would like to discuss your translation services.",
    serviceWhatsAppTemplate: "Hello {{brand}}, I would like to ask about {{service}}.",
    pricingWhatsAppTemplate: "Hello {{brand}}, I would like to order {{service}}. ID → EN: {{idToEn}}{{unit}}. EN → ID: {{enToId}}{{unit}}. Please confirm the fee and next steps.",
    pricingEmailSubject: "Service inquiry",
    pricingEmailTemplate: "Hello {{brand}}, I would like to discuss/order {{service}}.\nID → EN: {{idToEn}}{{unit}}.\nEN → ID: {{enToId}}{{unit}}.\nPlease share the next steps.",
    orderEmailSubject: "Translation Quote Request — {{brand}}",
    quoteMessageTemplate: "Hello {{brand}}, I'd like to ask for a translation quotation.\nName: {{name}}\nService: {{service}}\nTranslation direction: {{direction}}\nNumber of pages: {{pages}}\nAdditional details: {{detail}}\nPlease let me know the next steps. Thank you.",
    pricingEmailAria: "Email about {{service}}",
    orderLabel: "REQUEST A QUOTE",
    orderTitle: "Tell us what you need",
    orderDesc: "We'll prepare a message you can send using your preferred contact method.",
    orderName: "Your name",
    orderNamePlaceholder: "Full name / preferred name",
    orderService: "Service type",
    orderDirection: "Translation direction",
    orderDirectionIdToEn: "Indonesian to English (ID → EN)",
    orderDirectionEnToId: "English to Indonesian (EN → ID)",
    orderPages: "Number of pages (optional)",
    orderPagesPlaceholder: "e.g. 5",
    orderDetail: "Questions or additional details",
    orderDetailPlaceholder: "e.g. Academic text ID to EN, need to confirm cost and turnaround time...",
    orderActionWA: "Send via WhatsApp",
    orderActionEmail: "Send via Email",
    orderPrivacy: "Buttons open your WhatsApp or email app. No details are stored by this website.",
    orderPickService: "Choose a service",
    footerDesc: "From academic research to professional documents, TRUST Translate delivers expert human translation for clear, accurate communication.",
    footerExplore: "Explore",
    footerContact: "Contact us",
    footerCopyright: "All rights reserved.",
    footerTag: "Your words, our attention.",
    backTop: "Back to top",
    seoTitle: "TRUST Translate | Translation You Can Trust",
    seoDescription: "TRUST Translate provides general, academic, legal, website, and app translation services. Contact our team via WhatsApp or email.",
  },
};
