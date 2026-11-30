"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpenText,
  Check,
  CheckCheck,
  ChevronDown,
  Clock3,
  Compass,
  CreditCard,
  FileCheck2,
  FilePenLine,
  Download,
  FileText,
  Globe2,
  Headphones,
  Languages,
  LockKeyhole,
  Menu,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { FaWhatsapp, FaRegEnvelope } from "react-icons/fa";
import { documentSamples } from "@/lib/document-samples";
import { copy, type Language } from "@/lib/content";
import type { SiteContent } from "@/lib/site-content-types";
import {
  EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  emailLink,
  whatsappLink,
  type QuoteDetails,
} from "@/lib/contact";

const navTargets = ["#home", "#services", "#about", "#process", "#pricing", "#samples", "#faq", "#contact"];
const serviceIcons = [FileText, BookOpenText, ShieldCheck, Globe2];
const processIcons = [MessageCircle, FileCheck2, CreditCard, CheckCheck];
function applyTemplate(template: string, values: Record<string, string>) {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{{${key}}}`, value),
    template
  );
}

function formatPrice(amount: number, language: Language) {
  const formatted = new Intl.NumberFormat(language === "id" ? "id-ID" : "en-US").format(amount);
  return language === "id" ? `Rp${formatted}` : `IDR ${formatted}`;
}

function WhatsAppButton({
  children,
  className = "",
  message,
  phoneNumber = WHATSAPP_NUMBER,
}: {
  children: React.ReactNode;
  className?: string;
  message: string;
  phoneNumber?: string;
}) {
  return (
    <a href={whatsappLink(message, phoneNumber)} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Brand({ light = false, name, suffix }: { light?: boolean; name: string; suffix: string }) {
  return (
    <Link href="/#home" className={`brand ${light ? "brand-light" : ""}`} aria-label={`${name} ${suffix} home`}>
      <span className="brand-emblem"><Languages size={24} strokeWidth={2.4} /></span>
      <span className="brand-word">{name}<span>{suffix}</span></span>
    </Link>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span className="eyebrow-dot" />{children}</span>;
}

function SectionHeading({
  label,
  title,
  description,
  align = "left",
  light = false,
}: {
  label: string;
  title: string;
  description: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${align === "center" ? "heading-center" : ""} ${light ? "heading-light" : ""}`}>
      <Eyebrow light={light}>{label}</Eyebrow>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function LandingPage({ siteContent }: { siteContent: SiteContent }) {
  const [lang, setLang] = useState<Language>("id");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [quote, setQuote] = useState<QuoteDetails>({
    name: "",
    service: siteContent.services[0]?.key || "document",
    direction: "ID → EN",
    pages: "",
    detail: "",
  });
  const remoteCopy = lang === "id" ? siteContent.id : siteContent.en;
  const c = { ...copy[lang], ...remoteCopy,
    pricingDesc: copy[lang].pricingDesc,
    pricingNote: copy[lang].pricingNote,
    faqs: (remoteCopy.faqs ?? copy[lang].faqs).map((faq) => /Translate Document:|Harga EN → ID \/ ID → EN:|EN → ID \/ ID → EN rates:/.test(faq.answer) ? copy[lang].faqs.find((item) => item.answer.includes("Translate Document")) ?? faq : faq),
  };
  const brandName = siteContent.brandName || "TRUST";
  const brandSuffix = siteContent.brandSuffix || "Translate";
  const fullBrandName = `${brandName} ${brandSuffix}`.trim();
  const contactEmail = siteContent.contact.email || EMAIL;
  const contactWhatsAppNumber = siteContent.contact.whatsappNumber || WHATSAPP_NUMBER;
  const contactWhatsAppDisplay = siteContent.contact.whatsappDisplay || WHATSAPP_DISPLAY;
  const contactWhatsAppUrl = `https://wa.me/${contactWhatsAppNumber.replace(/\D/g, "")}`;
  const localizedServices = siteContent.services.map((service) => ({
    ...service,
    priceIdToEn: Math.max(service.priceIdToEn, service.priceEnToId),
    priceEnToId: Math.min(service.priceIdToEn, service.priceEnToId),
    name: lang === "id" ? service.nameId : service.nameEn,
    description: lang === "id" ? service.descriptionId : service.descriptionEn,
  }));
  const localizedAgreements = lang === "id" ? siteContent.agreementsId : siteContent.agreementsEn;
  const brandMessage = applyTemplate(c.defaultWhatsAppMessage, { brand: fullBrandName });

  useEffect(() => {
    const stored = window.localStorage.getItem("trust-translate-language");
    if (stored === "id" || stored === "en") setLang(stored);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("trust-translate-language", lang);
  }, [lang]);

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        [
          ".section-heading",
          ".about-graphic",
          ".about-content",
          ".service-card",
          ".process-heading-row",
          ".process-card",
          ".pricing-card",
          ".sample-card",
          ".agreement-item",
          ".faq-heading-area",
          ".faq-item",
          ".contact-copy",
          ".quote-panel",
          ".footer-about",
          ".footer-nav",
        ].join(",")
      )
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((target) => target.classList.add("scroll-reveal", "is-visible"));
      return;
    }

    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    const staggerGroups = [
      "service-card",
      "process-card",
      "pricing-card",
      "sample-card",
      "agreement-item",
      "faq-item",
      "footer-nav",
    ];

    targets.forEach((target) => {
      target.classList.add("scroll-reveal");
      const group = staggerGroups.find((className) => target.classList.contains(className));
      if (group && target.parentElement) {
        const siblings = Array.from(target.parentElement.children).filter((element) =>
          element.classList.contains(group)
        );
        const index = siblings.indexOf(target);
        target.style.setProperty("--reveal-delay", `${Math.max(0, index) % 5 * 85}ms`);
      }
    });

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  function changeLang(next: Language) {
    setLang(next);
    setMobileOpen(false);
  }

  const selectedQuoteService = localizedServices.find((service) => service.key === quote.service);
  const emailSubject = applyTemplate(c.orderEmailSubject, { brand: fullBrandName });
  const websiteQuote = quote.service === "website";
  const quoteTemplate = websiteQuote ? c.quoteMessageTemplate.replace("Jumlah halaman:", "Jumlah kata:").replace("Number of pages:", "Number of words:") : c.quoteMessageTemplate;
  const quoteText = applyTemplate(quoteTemplate, {
    brand: fullBrandName,
    name: quote.name.trim() || (lang === "id" ? "Belum diisi" : "Not provided"),
    service: selectedQuoteService?.name || quote.service,
    direction: quote.direction,
    pages: quote.pages.trim() || (lang === "id" ? "Akan dikonfirmasi" : "To be confirmed"),
    detail: quote.detail.trim() || (lang === "id" ? "Tidak ada" : "None"),
  });
  const quoteWhatsApp = whatsappLink(quoteText, contactWhatsAppNumber);
  const quoteEmail = emailLink(emailSubject, quoteText, contactEmail);

  return (
    <>
      <a className="skip-link" href="#main-content">{c.skipToContent}</a>
      <header className="site-header">
        <div className="content-width nav-row">
          <Brand name={brandName} suffix={brandSuffix} />
          <nav className={`main-nav ${mobileOpen ? "nav-visible" : ""}`} aria-label={c.mainNavAria}>
            {c.nav.map((item, index) => (
              <a key={navTargets[index]} href={navTargets[index]} onClick={() => setMobileOpen(false)}>{item}</a>
            ))}
          </nav>
          <div className="nav-controls">
            <div className="language-selector" role="group" aria-label={c.languageSelectorAria}>
              <button type="button" className={lang === "id" ? "selected" : ""} onClick={() => changeLang("id")} aria-pressed={lang === "id"}>ID</button>
              <button type="button" className={lang === "en" ? "selected" : ""} onClick={() => changeLang("en")} aria-pressed={lang === "en"}>EN</button>
            </div>
            <WhatsAppButton phoneNumber={contactWhatsAppNumber} message={brandMessage} className="btn btn-primary nav-cta"><FaWhatsapp size={17} />{c.navCta}<ArrowUpRight size={16} /></WhatsAppButton>
            <button type="button" className="menu-button" aria-label={mobileOpen ? c.closeMenuAria : c.openMenuAria} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-grid-overlay" aria-hidden="true" />
          <div className="content-width hero-layout">
            <div className="hero-text">
              <Eyebrow>{c.heroLabel}</Eyebrow>
              <h1>{c.heroTitle1}<span>{c.heroTitle2}</span></h1>
              <p className="hero-lead">{c.heroDescription}</p>
              <div className="hero-ctas">
                <WhatsAppButton phoneNumber={contactWhatsAppNumber} message={brandMessage} className="btn btn-primary btn-lg"><FaWhatsapp size={21} />{c.heroCta1}<ArrowUpRight size={19} /></WhatsAppButton>
                <a className="btn btn-ghost btn-lg" href="#services">{c.heroCta2}<ArrowRight size={19} /></a>
              </div>
              <div className="hero-trust">
                {c.heroPills.map((pill, i) => (
                  <span key={pill}><span className={`hero-trust-icon trust-icon-${i}`}><Check size={15} /></span>{pill}</span>
                ))}
              </div>
            </div>
            <div className="hero-visual" aria-label={c.heroVisualAlt}>
              <div className="hero-aura hero-aura-one" /><div className="hero-aura hero-aura-two" />
              <div className="hero-visual-ring ring-first" /><div className="hero-visual-ring ring-second" />
              <div className="floating-chip chip-top"><span className="chip-icon"><Sparkles size={20} /></span><span>{c.heroChipTitle}<small>{applyTemplate(c.heroChipSubtitle, { brand: fullBrandName })}</small></span></div>
              <div className="hero-document">
                <div className="document-browser"><span className="browser-lights"><i /><i /><i /></span><span>{c.heroArtLabel}</span><span className="browser-more"><i /><i /><i /></span></div>
                <div className="document-pad">
                  <div className="doc-label-row"><span className="doc-label"><FileText size={17} />{c.heroArtSource}</span><span className="doc-mini-flag">ID</span></div>
                  <div className="translation-sentence original-sentence">{c.heroSampleSourceText}</div>
                  <div className="translation-arrows"><span /><div><ArrowDown size={21} /></div><span /></div>
                  <div className="doc-label-row"><span className="doc-label translated-label"><Languages size={17} />{c.heroArtResult}</span><span className="doc-mini-flag flag-en">EN</span></div>
                  <div className="translation-sentence translated-sentence">{c.heroSampleTargetText}</div>
                  <div className="translation-skeleton"><span /><span /><span /></div>
                </div>
                <div className="document-footer"><span><ShieldCheck size={17} />{c.heroArtStatus}</span><span className="doc-done"><Check size={16} /></span></div>
              </div>
              <div className="floating-chip chip-bottom"><span className="chip-bottom-circle"><Globe2 size={22} /></span><span>{c.heroChipBottomSource} <ArrowLeftRight size={15} /> {c.heroChipBottomTarget}<small>{c.heroChipBottomSubtitle}</small></span></div>
              <span className="hero-small-star star-one"><Sparkles size={28} /></span>
              <span className="hero-small-star star-two"><Sparkles size={17} /></span>
            </div>
          </div>
        </section>

        <div className="service-ticker" aria-label={c.serviceTickerAria}>
          <div className="content-width ticker-inner">
            {c.marquee.map((label, index) => <span key={label}><span className={`ticker-dot ticker-dot-${index}`} />{label}</span>)}
          </div>
        </div>

        {/* SERVICES */}
        <section className="section services-section" id="services">
          <div className="content-width">
            <div className="section-top-split">
              <SectionHeading label={c.servicesLabel} title={c.servicesTitle} description={c.servicesDesc} />
              <div className="section-index">01 <span>/ 04</span></div>
            </div>
            <div className="services-grid">
              {localizedServices.map((service, index) => {
                const Icon = serviceIcons[index % serviceIcons.length];
                const message = applyTemplate(c.serviceWhatsAppTemplate, { brand: fullBrandName, service: service.name });
                return (
                  <article className={`service-card service-theme-${index}`} key={service.key}>
                    <div className="service-card-top"><div className="service-icon"><Icon size={31} strokeWidth={1.8} /></div><span className="service-count">0{index + 1}</span></div>
                    <div className="service-card-content"><h3>{service.name}</h3><p>{service.description}</p></div>
                    <div className="service-card-bottom"><WhatsAppButton phoneNumber={contactWhatsAppNumber} message={message} className="service-action">{c.servicesAction}<ArrowUpRight size={19} /></WhatsAppButton></div>
                    <div className="service-wave" aria-hidden="true"><span /><span /><span /></div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="content-width about-layout">
            <div className="about-graphic" aria-label={c.aboutGraphicAlt}>
              <div className="about-blob" />
              <div className="about-graphic-card about-graphic-one"><span>{c.aboutGraphicSourceLabel}</span><h3>{c.aboutGraphicSourceTitle}</h3><p>{c.aboutGraphicSourceDescription}</p><div className="about-card-lines"><i /><i /><i /></div></div>
              <div className="about-graphic-card about-graphic-two"><span>{c.aboutGraphicTargetLabel}</span><h3>{c.aboutGraphicTargetTitle}</h3><p>{c.aboutGraphicTargetDescription}</p><div className="about-card-lines"><i /><i /><i /></div></div>
              <div className="about-center-icon"><Languages size={37} /></div>
              <div className="about-floating-badge"><BadgeCheck size={22} /><span>{c.aboutGraphicBadgeTitle}<small>{c.aboutGraphicBadgeDescription}</small></span></div>
              <span className="about-spark"><Sparkles size={26} /></span>
            </div>
            <div className="about-content">
              <Eyebrow>{c.aboutLabel}</Eyebrow>
              <h2>{c.aboutTitle1}<br /><span>{c.aboutTitle2}</span></h2>
              <p>{c.aboutDesc}</p>
              <div className="about-value-grid">
                <div className="about-value"><span className="about-value-icon"><Compass size={23} /></span><div><h3>{c.aboutVision}</h3><p>{c.aboutVisionDesc}</p></div></div>
                <div className="about-value"><span className="about-value-icon icon-coral"><BadgeCheck size={23} /></span><div><h3>{c.aboutMission}</h3><p>{c.aboutMissionDesc}</p></div></div>
              </div>
              <div className="about-signature"><span className="signature-line" /><span>{c.aboutFeature}</span></div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="section process-section" id="process">
          <div className="content-width">
            <div className="section-top-split process-heading-row">
              <div><Eyebrow light>{c.processLabel}</Eyebrow><h2>{c.processTitle1}<br /><span>{c.processTitle2}</span></h2></div>
              <p>{c.processDesc}</p>
            </div>
            <div className="process-grid">
              {c.processSteps.map((step, index) => {
                const Icon = processIcons[index % processIcons.length];
                return (
                  <article className={`process-card process-theme-${index}`} key={index}>
                    <div className="process-card-header"><span className="process-icon"><Icon size={28} /></span><span className="process-counter">0{index + 1}</span></div>
                    <h3>{step.title}</h3><p>{step.desc}</p>
                    {index < 3 && <span className="process-next"><ArrowRight size={19} /></span>}
                  </article>
                );
              })}
            </div>
            <p className="process-notice"><ShieldCheck size={19} />{c.aboutFeatureNote}</p>
          </div>
        </section>

        {/* PRICING */}
        <section className="section pricing-section" id="pricing">
          <div className="content-width">
            <SectionHeading label={c.pricingLabel} title={c.pricingTitle} description={c.pricingDesc} align="center" />
            <div className="pricing-grid">
              {localizedServices.map((service, index) => {
                const Icon = serviceIcons[index % serviceIcons.length];
                const idToEnPrice = formatPrice(service.priceIdToEn, lang);
                const enToIdPrice = formatPrice(service.priceEnToId, lang);
                const unit = service.key === "website" ? (lang === "id" ? "/ 2.500 kata" : "/ 2,500 words") : c.pricingPer;
                const templateValues = {
                  brand: fullBrandName,
                  service: service.name,
                  idToEn: idToEnPrice,
                  enToId: enToIdPrice,
                  unit: ` ${unit}`,
                };
                const message = applyTemplate(c.pricingWhatsAppTemplate.replace(/\/(halaman|page)\b/g, "{{unit}}"), templateValues);
                const emailBody = applyTemplate(c.pricingEmailTemplate.replace(/\/(halaman|page)\b/g, "{{unit}}"), templateValues);
                return (
                  <article key={service.key} className={`pricing-card pricing-theme-${index}`}>
                    <div className="pricing-card-top">
                      <div className="pricing-icon"><Icon size={27} /></div>
                      <div className="pricing-meta">0{index + 1} / 04</div>
                    </div>
                    <h3>{service.name}</h3>
                    <div className="pricing-start">
                      <span className="pricing-start-label">{lang === "id" ? "Mulai dari" : "Starting from"}</span>
                      <div className="pricing-start-value"><strong className="price-amount">{enToIdPrice}</strong><span className="price-period">{unit}</span></div>
                    </div>
                    <div className="pricing-directions">
                      <div className="price-direction-row">
                        <span className="price-direction-label">{c.pricingDirectionEnToId}</span>
                        <strong>{enToIdPrice}</strong>
                      </div>
                      <div className="price-direction-row">
                        <span className="price-direction-label">{c.pricingDirectionIdToEn}</span>
                        <strong>{idToEnPrice}</strong>
                      </div>
                    </div>
                    <div className="pricing-line" />
                    <p>{service.description}</p>
                    <div className="pricing-actions">
                      <WhatsAppButton phoneNumber={contactWhatsAppNumber} className="btn pricing-primary-btn" message={message}><FaWhatsapp size={20} />{c.pricingAction}<ArrowUpRight size={18} /></WhatsAppButton>
                      <a className="pricing-email-btn" href={emailLink(`${c.pricingEmailSubject} ${service.name}`, emailBody, contactEmail)} aria-label={applyTemplate(c.pricingEmailAria, { service: service.name })}><FaRegEnvelope size={20} /></a>
                    </div>
                    {index === 2 && <span className="pricing-tag">{c.pricingHighlight}</span>}
                  </article>
                );
              })}
            </div>
            <div className="price-disclaimer"><span className="disclaimer-icon">i</span><p>{c.pricingNote}</p></div>
          </div>
        </section>

        {/* SAMPLES */}
        <section className="section samples-section" id="samples">
          <div className="content-width">
            <div className="section-top-split">
              <SectionHeading label={c.samplesLabel} title={c.samplesTitle} description={lang === "id" ? "Bandingkan dokumen akademik asli dengan hasil terjemahan bahasa Inggris." : "Compare the original academic document with its English translation."} />
              <div className="sample-lang-pill"><Languages size={22} />ID <ArrowLeftRight size={18} /> EN</div>
            </div>
            <div className="samples-grid">
              {documentSamples.map((sample, index) => (
                <article className={`sample-card document-sample sample-theme-${index}`} key={sample.key} lang={sample.key}>
                  <header className="sample-header"><div className="sample-header-left"><span className="sample-header-icon">{index === 0 ? <BookOpenText size={25} /> : <FilePenLine size={25} />}</span><h3>{index === 0 ? "Bahasa Indonesia" : "English"}</h3></div><span className="sample-number">{index === 0 ? "ID" : "EN"}</span></header>
                  <div className="sample-source document-preview"><span>{index === 0 ? c.sampleFrom : c.sampleTo}</span><small>{sample.page}</small><h4>{sample.title}</h4><p>{sample.preview}</p></div>
                  <details className="document-details">
                    <summary><span className="document-more">{lang === "id" ? "Lihat Selengkapnya" : "Read More"}</span><span className="document-less">{lang === "id" ? "Tampilkan Lebih Sedikit" : "Show Less"}</span><ChevronDown size={18} /></summary>
                    <div className="document-full">{sample.rest.map((paragraph, i) => <p key={i} className={/^(HALAMAN|PAGE|Male \d|\(Lk |Kepedulian Saat Istri Menstruasi$|Concern During the Wife’s Menstruation$)/.test(paragraph) ? "document-subheading" : undefined}>{paragraph}</p>)}</div>
                  </details>
                  {index === 1 && <a className="document-download" href="/Madurese%20Men%20Concern%20Menstruation.pdf" download><Download size={18} />{lang === "id" ? "Unduh PDF" : "Download PDF"}</a>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TERMS */}
        <section className="section terms-section" id="terms">
          <div className="content-width">
            <SectionHeading label={c.termsLabel} title={c.termsTitle.trim().toUpperCase() === "SERVICE AGREEMENT" ? "Service Agreement" : c.termsTitle} description={c.termsDesc} align="center" />
            <div className="agreement-list">
              {localizedAgreements.map((article, index) => (
                <details className={`agreement-item agreement-theme-${index % 4}`} key={article.title}>
                  <summary>
                    <span className="agreement-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="agreement-article-title">{article.title}</span>
                    <span className="agreement-chevron"><ChevronDown size={22} /></span>
                  </summary>
                  <div className="agreement-body">
                    {article.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
                    {article.items && (
                      article.listType === "ol"
                        ? <ol>{article.items.map((item) => <li key={item}>{item}</li>)}</ol>
                        : <ul>{article.items.map((item) => <li key={item}>{item}</li>)}</ul>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq-section" id="faq">
          <div className="content-width faq-layout">
            <div className="faq-heading-area">
              <Eyebrow>{c.faqLabel}</Eyebrow>
              <h2>{c.faqTitle}</h2>
              <p>{c.faqDesc}</p>
              <WhatsAppButton phoneNumber={contactWhatsAppNumber} className="btn btn-outline faq-whatsapp" message={applyTemplate(c.faqWhatsAppMessage, { brand: fullBrandName })}><FaWhatsapp size={20} />{c.faqAction}<ArrowUpRight size={18} /></WhatsAppButton>
              <div className="faq-art"><div className="faq-art-speech"><MessageCircle size={49} /></div><div className="faq-art-mini"><Headphones size={24} /></div><span className="faq-art-line" /></div>
            </div>
            <div className="faq-list">
              {c.faqs.map((faq, index) => (
                <div className={`faq-item ${faqOpen === index ? "open" : ""}`} key={index}>
                  <h3><button className="faq-trigger" type="button" onClick={() => setFaqOpen(faqOpen === index ? null : index)} aria-expanded={faqOpen === index} aria-controls={`faq-answer-${index}`}>
                    <span className="faq-counter">0{index + 1}</span><span className="faq-question-text">{faq.question}</span><span className="faq-chevron"><ChevronDown size={20} /></span>
                  </button></h3>
                  <div className="faq-answer" id={`faq-answer-${index}`} hidden={faqOpen !== index}><p>{faq.answer}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT AND REAL CTA */}
        <section className="section contact-section" id="contact">
          <div className="content-width contact-layout">
            <div className="contact-copy">
              <Eyebrow light>{c.contactLabel}</Eyebrow>
              <h2>{c.contactTitle1}<br /><span>{c.contactTitle2}</span></h2>
              <p>{c.contactDesc}</p>
              <div className="contact-quick-links">
                <WhatsAppButton phoneNumber={contactWhatsAppNumber} className="contact-quick-link" message={brandMessage}><span className="quick-link-icon"><FaWhatsapp size={25} /></span><span><small>{c.contactWhatsApp}</small><strong>{contactWhatsAppDisplay}</strong></span><ArrowUpRight size={22} /></WhatsAppButton>
                <a className="contact-quick-link" href={`mailto:${contactEmail}`}><span className="quick-link-icon quick-email"><FaRegEnvelope size={25} /></span><span><small>{c.contactEmail}</small><strong>{contactEmail}</strong></span><ArrowUpRight size={22} /></a>
                <div className="contact-hours"><Clock3 size={22} /><span><small>{c.contactHoursLabel}</small><strong>{c.contactHours}</strong></span></div>
              </div>
            </div>
            <div className="quote-panel">
              <div className="quote-head"><span className="quote-head-icon"><Send size={24} /></span><span className="quote-head-spark"><Sparkles size={20} /></span></div>
              <Eyebrow>{c.orderLabel}</Eyebrow>
              <h3>{c.orderTitle}</h3>
              <p className="quote-desc">{c.orderDesc}</p>
              <div className="quote-fields">
                <div className="form-field"><label htmlFor="quote-name">{c.orderName}</label><input id="quote-name" type="text" autoComplete="name" maxLength={100} placeholder={c.orderNamePlaceholder} value={quote.name} onChange={(event) => setQuote({ ...quote, name: event.target.value })} /></div>
                <div className="form-grid">
                  <div className="form-field"><label htmlFor="quote-service">{c.orderService}</label><select id="quote-service" value={quote.service} onChange={(event) => setQuote({ ...quote, service: event.target.value, pages: "" })}>{localizedServices.map((service) => <option key={service.key} value={service.key}>{service.name}</option>)}</select></div>
                  <div className="form-field"><label htmlFor="quote-direction">{c.orderDirection}</label><select id="quote-direction" value={quote.direction} onChange={(event) => setQuote({ ...quote, direction: event.target.value })}><option value="ID → EN">{c.orderDirectionIdToEn}</option><option value="EN → ID">{c.orderDirectionEnToId}</option></select></div>
                </div>
                <div className="form-field"><label htmlFor="quote-pages">{websiteQuote ? (lang === "id" ? "Jumlah kata (opsional)" : "Number of words (optional)") : c.orderPages}</label><input id="quote-pages" type="number" min="1" max={websiteQuote ? 99999999 : 9999} inputMode="numeric" placeholder={websiteQuote ? (lang === "id" ? "Contoh: 2500" : "e.g. 2500") : c.orderPagesPlaceholder} value={quote.pages} onChange={(event) => setQuote({ ...quote, pages: event.target.value })} /></div>
                <div className="form-field"><label htmlFor="quote-details">{c.orderDetail}</label><textarea id="quote-details" rows={4} maxLength={2000} placeholder={c.orderDetailPlaceholder} value={quote.detail} onChange={(event) => setQuote({ ...quote, detail: event.target.value })} /></div>
                <div className="quote-buttons"><a href={quoteWhatsApp} className="btn btn-primary quote-wa" target="_blank" rel="noopener noreferrer"><FaWhatsapp size={21} />{c.orderActionWA}<ArrowUpRight size={19} /></a><a href={quoteEmail} className="btn btn-quote-email"><FaRegEnvelope size={21} />{c.orderActionEmail}<ArrowUpRight size={19} /></a></div>
                <p className="quote-privacy"><LockKeyhole size={16} />{c.orderPrivacy}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-layout">
          <div className="footer-about"><Brand light name={brandName} suffix={brandSuffix} /><p>{c.footerDesc}</p><div className="footer-tag"><Sparkles size={19} />{c.footerTag}</div></div>
          <div className="footer-nav"><h3>{c.footerExplore}</h3>{c.nav.slice(0, 6).map((item, index) => <a key={navTargets[index]} href={navTargets[index]}>{item}<ArrowUpRight size={15} /></a>)}</div>
          <div className="footer-nav"><h3>{c.footerContact}</h3><a href={contactWhatsAppUrl} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={17} />{contactWhatsAppDisplay}</a><a href={`mailto:${contactEmail}`}><FaRegEnvelope size={17} />{contactEmail}</a><span className="footer-hours">{c.contactHours}</span></div>
        </div>
        <div className="content-width footer-bottom"><span>© {new Date().getFullYear()} {fullBrandName}. {c.footerCopyright}</span><a href="#home">{c.backTop}<ArrowUpRight size={16} /></a></div>
      </footer>
      <WhatsAppButton phoneNumber={contactWhatsAppNumber} className="floating-whatsapp" message={brandMessage}><FaWhatsapp size={28} /><span className="floating-tooltip">WhatsApp</span></WhatsAppButton>
    </>
  );
}
