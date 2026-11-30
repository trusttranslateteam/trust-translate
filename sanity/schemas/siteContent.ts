import { defineArrayMember, defineField, defineType } from "sanity";
import { initialSiteContent } from "@/sanity/defaultSiteContent";

const localeGroups = [
  { name: "navigation", title: "Navigasi" },
  { name: "hero", title: "Hero" },
  { name: "services", title: "Layanan" },
  { name: "about", title: "Tentang" },
  { name: "process", title: "Alur Pemesanan" },
  { name: "pricing", title: "Harga" },
  { name: "samples", title: "Contoh Terjemahan" },
  { name: "terms", title: "Service Agreement" },
  { name: "faq", title: "FAQ" },
  { name: "contact", title: "Kontak" },
  { name: "order", title: "Formulir & Pesan Otomatis" },
  { name: "footer", title: "Footer" },
  { name: "seo", title: "SEO" },
];

const stringField = (name: string, title: string, group: string) =>
  defineField({ name, title, type: "string", group });

const textField = (name: string, title: string, group: string, rows = 3) =>
  defineField({ name, title, type: "text", rows, group });

const stringArrayField = (name: string, title: string, group: string) =>
  defineField({
    name,
    title,
    type: "array",
    group,
    of: [defineArrayMember({ type: "string" })],
  });

const localizedCopy = defineType({
  name: "localizedCopy",
  title: "Konten Bahasa",
  type: "object",
  groups: localeGroups,
  fields: [
    defineField({ name: "nav", title: "Label navigasi (8 item sesuai urutan menu)", type: "array", group: "navigation", of: [defineArrayMember({ type: "string" })], validation: (rule) => rule.length(8) }),
    stringField("navCta", "Tombol CTA navbar", "navigation"),
    stringField("mainNavAria", "Aksesibilitas navigasi", "navigation"),
    stringField("languageSelectorAria", "Aksesibilitas pemilih bahasa", "navigation"),
    stringField("skipToContent", "Tautan lewati ke konten", "navigation"),
    stringField("openMenuAria", "Label buka menu", "navigation"),
    stringField("closeMenuAria", "Label tutup menu", "navigation"),

    stringField("heroLabel", "Label kecil Hero", "hero"),
    stringField("heroTitle1", "Headline baris pertama", "hero"),
    stringField("heroTitle2", "Headline baris kedua", "hero"),
    textField("heroDescription", "Subheadline / deskripsi Hero", "hero", 4),
    stringField("heroCta1", "Tombol utama Hero", "hero"),
    stringField("heroCta2", "Tombol kedua Hero", "hero"),
    stringArrayField("heroPills", "Poin keunggulan Hero", "hero"),
    stringField("heroArtLabel", "Label ilustrasi dokumen", "hero"),
    stringField("heroArtSource", "Label bahasa sumber", "hero"),
    stringField("heroArtResult", "Label hasil terjemahan", "hero"),
    stringField("heroArtStatus", "Status ilustrasi dokumen", "hero"),
    stringField("heroVisualAlt", "Deskripsi aksesibilitas ilustrasi Hero", "hero"),
    stringField("heroChipTitle", "Teks chip atas", "hero"),
    stringField("heroChipSubtitle", "Subteks chip atas (gunakan {{brand}} untuk nama brand)", "hero"),
    stringField("heroChipBottomSource", "Bahasa asal pada chip bawah", "hero"),
    stringField("heroChipBottomTarget", "Bahasa tujuan pada chip bawah", "hero"),
    stringField("heroChipBottomSubtitle", "Subteks chip bawah", "hero"),
    stringField("heroSampleSourceText", "Contoh kalimat sumber pada ilustrasi", "hero"),
    stringField("heroSampleTargetText", "Contoh hasil terjemahan pada ilustrasi", "hero"),
    stringField("serviceTickerAria", "Deskripsi aksesibilitas ticker layanan", "hero"),
    stringArrayField("marquee", "Daftar teks ticker layanan", "hero"),

    stringField("servicesLabel", "Label section layanan", "services"),
    stringField("servicesTitle", "Judul section layanan", "services"),
    textField("servicesDesc", "Deskripsi section layanan", "services", 3),
    stringField("servicesAction", "Teks tombol kartu layanan", "services"),

    stringField("aboutLabel", "Label section tentang", "about"),
    stringField("aboutTitle1", "Judul tentang baris pertama", "about"),
    stringField("aboutTitle2", "Judul tentang baris kedua", "about"),
    textField("aboutDesc", "Deskripsi TRUST Translate", "about", 5),
    stringField("aboutVision", "Judul visi", "about"),
    textField("aboutVisionDesc", "Deskripsi visi", "about", 2),
    stringField("aboutMission", "Judul misi", "about"),
    textField("aboutMissionDesc", "Deskripsi misi", "about", 2),
    stringField("aboutFeature", "Kalimat penegas tentang", "about"),
    textField("aboutFeatureNote", "Catatan pada section alur", "about", 2),
    stringField("aboutGraphicAlt", "Deskripsi aksesibilitas ilustrasi tentang", "about"),
    stringField("aboutGraphicSourceLabel", "Label kartu bahasa sumber", "about"),
    stringField("aboutGraphicSourceTitle", "Judul kartu bahasa sumber", "about"),
    textField("aboutGraphicSourceDescription", "Deskripsi kartu bahasa sumber", "about", 2),
    stringField("aboutGraphicTargetLabel", "Label kartu bahasa tujuan", "about"),
    stringField("aboutGraphicTargetTitle", "Judul kartu bahasa tujuan", "about"),
    textField("aboutGraphicTargetDescription", "Deskripsi kartu bahasa tujuan", "about", 2),
    stringField("aboutGraphicBadgeTitle", "Judul badge ilustrasi", "about"),
    stringField("aboutGraphicBadgeDescription", "Subjudul badge ilustrasi", "about"),

    stringField("processLabel", "Label section alur", "process"),
    stringField("processTitle1", "Judul alur baris pertama", "process"),
    stringField("processTitle2", "Judul alur baris kedua", "process"),
    textField("processDesc", "Deskripsi alur", "process", 3),
    defineField({
      name: "processSteps",
      title: "Langkah-langkah proses",
      type: "array",
      group: "process",
      of: [defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "title", title: "Judul langkah", type: "string" }),
          defineField({ name: "desc", title: "Deskripsi langkah", type: "text", rows: 3 }),
        ],
        preview: { select: { title: "title", subtitle: "desc" } },
      })],
    }),

    stringField("pricingLabel", "Label section harga", "pricing"),
    stringField("pricingTitle", "Judul section harga", "pricing"),
    textField("pricingDesc", "Deskripsi section harga", "pricing", 3),
    stringField("pricingPer", "Satuan harga", "pricing"),
    stringField("pricingDirectionIdToEn", "Label arah Indonesia ke Inggris", "pricing"),
    stringField("pricingDirectionEnToId", "Label arah Inggris ke Indonesia", "pricing"),
    stringField("pricingAction", "Teks tombol harga", "pricing"),
    textField("pricingNote", "Catatan harga", "pricing", 4),
    stringField("pricingHighlight", "Label paket unggulan", "pricing"),

    stringField("samplesLabel", "Label section contoh", "samples"),
    stringField("samplesTitle", "Judul section contoh", "samples"),
    textField("samplesDesc", "Deskripsi section contoh", "samples", 3),
    stringField("sampleFrom", "Label teks sumber", "samples"),
    stringField("sampleTo", "Label hasil terjemahan", "samples"),

    stringField("termsLabel", "Label section perjanjian", "terms"),
    stringField("termsTitle", "Judul Service Agreement", "terms"),
    textField("termsDesc", "Deskripsi Service Agreement", "terms", 4),

    stringField("faqLabel", "Label FAQ", "faq"),
    stringField("faqTitle", "Judul FAQ", "faq"),
    textField("faqDesc", "Deskripsi FAQ", "faq", 3),
    defineField({
      name: "faqs",
      title: "Daftar pertanyaan dan jawaban",
      type: "array",
      group: "faq",
      of: [defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "question", title: "Pertanyaan", type: "string" }),
          defineField({ name: "answer", title: "Jawaban", type: "text", rows: 5 }),
        ],
        preview: { select: { title: "question", subtitle: "answer" } },
      })],
    }),
    stringField("faqAction", "Teks tombol FAQ", "faq"),
    textField("faqWhatsAppMessage", "Pesan WhatsApp dari tombol FAQ ({{brand}})", "faq", 3),

    stringField("contactLabel", "Label section kontak", "contact"),
    stringField("contactTitle1", "Judul kontak baris pertama", "contact"),
    stringField("contactTitle2", "Judul kontak baris kedua", "contact"),
    textField("contactDesc", "Deskripsi kontak", "contact", 4),
    stringField("contactWhatsApp", "Label WhatsApp", "contact"),
    stringField("contactEmail", "Label email", "contact"),
    stringField("contactHoursLabel", "Label jam operasional", "contact"),
    stringField("contactHours", "Jam operasional", "contact"),

    textField("defaultWhatsAppMessage", "Pesan WhatsApp umum ({{brand}})", "order", 3),
    textField("serviceWhatsAppTemplate", "Template pesan layanan ({{brand}}, {{service}})", "order", 3),
    textField("pricingWhatsAppTemplate", "Template pesan harga ({{brand}}, {{service}}, {{idToEn}}, {{enToId}}, {{unit}})", "order", 4),
    stringField("pricingEmailSubject", "Subjek email untuk kartu harga", "order"),
    textField("pricingEmailTemplate", "Template isi email harga ({{brand}}, {{service}}, {{idToEn}}, {{enToId}}, {{unit}})", "order", 4),
    stringField("orderEmailSubject", "Subjek email formulir ({{brand}})", "order"),
    textField("quoteMessageTemplate", "Template pesan formulir ({{brand}}, {{name}}, {{service}}, {{direction}}, {{pages}}, {{detail}})", "order", 7),
    stringField("pricingEmailAria", "Label aksesibilitas tombol email harga ({{service}})", "order"),

    stringField("orderLabel", "Label formulir", "order"),
    stringField("orderTitle", "Judul formulir", "order"),
    textField("orderDesc", "Deskripsi formulir", "order", 3),
    stringField("orderName", "Label nama", "order"),
    stringField("orderNamePlaceholder", "Placeholder nama", "order"),
    stringField("orderService", "Label jenis layanan", "order"),
    stringField("orderDirection", "Label arah penerjemahan", "order"),
    stringField("orderDirectionIdToEn", "Opsi Indonesia ke Inggris", "order"),
    stringField("orderDirectionEnToId", "Opsi Inggris ke Indonesia", "order"),
    stringField("orderPages", "Label jumlah halaman", "order"),
    stringField("orderPagesPlaceholder", "Placeholder jumlah halaman", "order"),
    stringField("orderDetail", "Label detail tambahan", "order"),
    textField("orderDetailPlaceholder", "Placeholder detail tambahan", "order", 3),
    stringField("orderActionWA", "Tombol kirim WhatsApp", "order"),
    stringField("orderActionEmail", "Tombol kirim email", "order"),
    textField("orderPrivacy", "Catatan privasi formulir", "order", 3),
    stringField("orderPickService", "Placeholder pilih layanan", "order"),

    textField("footerDesc", "Deskripsi footer", "footer", 4),
    stringField("footerExplore", "Judul navigasi footer", "footer"),
    stringField("footerContact", "Judul kontak footer", "footer"),
    stringField("footerCopyright", "Teks hak cipta", "footer"),
    stringField("footerTag", "Tagline footer", "footer"),
    stringField("backTop", "Tautan kembali ke atas", "footer"),

    stringField("seoTitle", "Judul SEO halaman", "seo"),
    textField("seoDescription", "Deskripsi SEO halaman", "seo", 3),
  ],
});

const contactSettings = defineType({
  name: "siteContact",
  title: "Informasi Kontak",
  type: "object",
  fields: [
    defineField({
      name: "whatsappNumber",
      title: "Nomor WhatsApp internasional",
      type: "string",
      description: "Angka saja dengan kode negara. Contoh: 6281234567890 (tanpa +, spasi, atau tanda hubung).",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "whatsappDisplay", title: "Nomor WhatsApp untuk ditampilkan", type: "string" }),
    defineField({ name: "email", title: "Alamat email", type: "string", validation: (rule) => rule.email() }),
  ],
});

const siteService = defineType({
  name: "siteService",
  title: "Layanan dan Harga",
  type: "object",
  fields: [
    defineField({ name: "key", title: "ID unik layanan", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "nameId", title: "Nama layanan – Bahasa Indonesia", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "nameEn", title: "Nama layanan – English", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "descriptionId", title: "Deskripsi layanan – Bahasa Indonesia", type: "text", rows: 4 }),
    defineField({ name: "descriptionEn", title: "Deskripsi layanan – English", type: "text", rows: 4 }),
    defineField({ name: "priceIdToEn", title: "Harga ID → EN per halaman / 2.500 kata (angka)", type: "number", validation: (rule) => rule.required().min(0) }),
    defineField({ name: "priceEnToId", title: "Harga EN → ID per halaman / 2.500 kata (angka)", type: "number", validation: (rule) => rule.required().min(0) }),
  ],
  preview: { select: { title: "nameId", subtitle: "nameEn" } },
});

const translationSample = defineType({
  name: "translationSample",
  title: "Contoh Terjemahan",
  type: "object",
  fields: [
    defineField({ name: "key", title: "ID unik contoh", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "categoryId", title: "Kategori – Bahasa Indonesia", type: "string" }),
    defineField({ name: "categoryEn", title: "Category – English", type: "string" }),
    defineField({ name: "source", title: "Teks sumber (Bahasa Indonesia)", type: "text", rows: 4 }),
    defineField({ name: "result", title: "Hasil terjemahan (English)", type: "text", rows: 4 }),
  ],
  preview: { select: { title: "source", subtitle: "result" } },
});

const agreementArticle = defineType({
  name: "agreementArticle",
  title: "Pasal Service Agreement",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Judul pasal", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "paragraphs",
      title: "Paragraf",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 4 })],
    }),
    defineField({
      name: "items",
      title: "Daftar poin (opsional)",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "listType",
      title: "Jenis daftar",
      type: "string",
      options: { list: [{ title: "Bullet", value: "ul" }, { title: "Nomor", value: "ol" }] },
    }),
  ],
});

export const siteContent = defineType({
  name: "siteContent",
  title: "Konten Website TRUST Translate",
  type: "document",
  groups: [
    { name: "brand", title: "Brand & Kontak" },
    { name: "id", title: "Bahasa Indonesia" },
    { name: "en", title: "English" },
    { name: "services", title: "Layanan & Harga" },
    { name: "samples", title: "Contoh Terjemahan" },
    { name: "agreements", title: "Service Agreement" },
  ],
  fields: [
    defineField({ name: "brandName", title: "Nama brand utama", type: "string", group: "brand", validation: (rule) => rule.required() }),
    defineField({ name: "brandSuffix", title: "Nama brand kedua", type: "string", group: "brand" }),
    defineField({ name: "contact", title: "Informasi kontak", type: "siteContact", group: "brand" }),
    defineField({ name: "id", title: "Konten Bahasa Indonesia", type: "localizedCopy", group: "id" }),
    defineField({ name: "en", title: "English content", type: "localizedCopy", group: "en" }),
    defineField({
      name: "services",
      title: "Daftar layanan dan harga",
      type: "array",
      group: "services",
      of: [defineArrayMember({ type: "siteService" })],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "samples",
      title: "Contoh teks terjemahan",
      type: "array",
      group: "samples",
      of: [defineArrayMember({ type: "translationSample" })],
    }),
    defineField({
      name: "agreementsId",
      title: "10 pasal – Bahasa Indonesia",
      type: "array",
      group: "agreements",
      of: [defineArrayMember({ type: "agreementArticle" })],
    }),
    defineField({
      name: "agreementsEn",
      title: "10 articles – English",
      type: "array",
      group: "agreements",
      of: [defineArrayMember({ type: "agreementArticle" })],
    }),
  ],
  initialValue: initialSiteContent,
  preview: {
    prepare: () => ({ title: "Konten Website TRUST Translate", subtitle: "Seluruh section dan konten website" }),
  },
});

export const schemaTypes = [localizedCopy, contactSettings, siteService, translationSample, agreementArticle, siteContent];
