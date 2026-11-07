import { createClient } from "next-sanity";
import { initialSiteContent } from "@/sanity/defaultSiteContent";
import type { SiteContent } from "@/lib/site-content-types";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-07";

const client = projectId
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null;

export async function getSiteContent(): Promise<SiteContent> {
  if (!client) return initialSiteContent;

  try {
    const remote = await client.fetch<Partial<SiteContent>>(
      '*[_type == "siteContent"][0]',
      {},
      { next: { revalidate: 30 } }
    );

    if (!remote) return initialSiteContent;

    return {
      ...initialSiteContent,
      ...remote,
      id: { ...initialSiteContent.id, ...remote.id },
      en: { ...initialSiteContent.en, ...remote.en },
      contact: { ...initialSiteContent.contact, ...remote.contact },
      services: remote.services ?? initialSiteContent.services,
      samples: remote.samples ?? initialSiteContent.samples,
      agreementsId: remote.agreementsId ?? initialSiteContent.agreementsId,
      agreementsEn: remote.agreementsEn ?? initialSiteContent.agreementsEn,
    };
  } catch (error) {
    console.error("Sanity content could not be fetched. Using local fallback content.", error);
    return initialSiteContent;
  }
}
