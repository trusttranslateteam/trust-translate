import type { AgreementArticle } from "@/lib/agreement";
import type { Copy } from "@/lib/content";

export type SiteService = {
  key: string;
  nameId: string;
  nameEn: string;
  descriptionId: string;
  descriptionEn: string;
  priceIdToEn: number;
  priceEnToId: number;
};

export type SiteSample = {
  key: string;
  categoryId: string;
  categoryEn: string;
  source: string;
  result: string;
};

export type SiteContact = {
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
};

export type SiteContent = {
  brandName: string;
  brandSuffix: string;
  contact: SiteContact;
  id: Partial<Copy>;
  en: Partial<Copy>;
  services: SiteService[];
  samples: SiteSample[];
  agreementsId: AgreementArticle[];
  agreementsEn: AgreementArticle[];
};
