import LandingPage from "@/components/landing-page";
import { getSiteContent } from "@/lib/sanity";

export default async function Home() {
  const siteContent = await getSiteContent();
  return <LandingPage siteContent={siteContent} />;
}
