import { agreementArticles } from "@/lib/agreement";
import { copy, samples, services } from "@/lib/content";
import { EMAIL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/contact";
import type { SiteContent } from "@/lib/site-content-types";

function withoutRepeatedCardFields(locale: typeof copy.id) {
  const { servicesCards: _servicesCards, sampleCategories: _sampleCategories, ...fields } = locale;
  return fields;
}

export const initialSiteContent: SiteContent = {
  brandName: "TRUST",
  brandSuffix: "Translate",
  contact: {
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappDisplay: WHATSAPP_DISPLAY,
    email: EMAIL,
  },
  id: withoutRepeatedCardFields(copy.id),
  en: withoutRepeatedCardFields(copy.en),
  services: services.map((service, index) => ({
    key: service.key,
    nameId: service.name,
    nameEn: service.name,
    descriptionId: copy.id.servicesCards[index],
    descriptionEn: copy.en.servicesCards[index],
    priceIdToEn: service.priceIdToEn,
    priceEnToId: service.priceEnToId,
  })),
  samples: samples.map((sample, index) => ({
    key: sample.key,
    categoryId: copy.id.sampleCategories[index],
    categoryEn: copy.en.sampleCategories[index],
    source: sample.source,
    result: sample.result,
  })),
  agreementsId: agreementArticles.id,
  agreementsEn: agreementArticles.en,
};
