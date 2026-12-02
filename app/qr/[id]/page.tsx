import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { getSite } from "@/lib/site";
import { getSiteOrigin } from "@/lib/site-origin";
import { QR_TYPES } from "@/lib/qr-types";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => QR_TYPES.map((type) => ({ id: type.id }));

const short = (name: string) => name.replace(/ QR Codes?$| to QR Code$/, "");
const find = (id: string) => QR_TYPES.find((type) => type.id === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const type = find((await params).id);
  if (!type) return {};
  const title = `${type.name} Generator: Free, Editable After Printing`;
  const description = `${type.text} Make it free, download PNG or SVG, and track every scan with ${BRAND}.`;
  return { title, description, alternates: { canonical: `/qr/${type.id}` }, robots: { index: true, follow: true }, openGraph: { type: "website", url: `/qr/${type.id}`, siteName: BRAND, title, description } };
}

export default async function QrTypePage({ params }: { params: Promise<{ id: string }> }) {
  const type = find((await params).id);
  if (!type) notFound();
  const site = await getSite();
  const origin = getSiteOrigin();
  const what = short(type.name);
  const steps = [
    { title: "Create", text: type.fields?.length ? `Fill in ${type.fields.map((field) => field.label.toLowerCase()).join(" and ")}.` : `Name your code and add ${type.urlLabel ? `the ${type.urlLabel.toLowerCase()}` : "what it should open"}.` },
    { title: "Download and print", text: "Every image is scan-tested before you get it, as PNG or vector SVG." },
    { title: "Update and measure", text: "Change the destination whenever you need and watch the scans arrive." },
  ];
  const faq = [
    { q: `Can I change a ${what} QR code after printing it?`, a: `Yes. ${BRAND} codes are dynamic: the printed image stays the same and you change where it leads from your panel.` },
    { q: `Is the ${what} QR code generator free?`, a: "Yes. The free plan lets you make and download codes without a card. Paid plans add more codes, team members and your own domain." },
    { q: `Can I see how often my ${what} code is scanned?`, a: "Yes. Every code shows scans by day, hour and device, and you can export them to CSV." },
  ];
  const data = origin && JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: BRAND, item: origin.href },
        { "@type": "ListItem", position: 2, name: type.name, item: new URL(`/qr/${type.id}`, origin).href },
      ] },
      { "@type": "FAQPage", mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  }).replace(/</g, "\\u003c");
  return (
    <div className="site">
      {data && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />}
      <SiteHeader show={site.show} />
      <main id="main-content" className="wrap" tabIndex={-1}>
        <section className="page-hero">
          <span className="eyebrow">QR code type</span>
          <h1 className="display">
            {what} <span>QR code generator</span>
          </h1>
          <p>{type.text}</p>
          <Link className="button large" href="/register">
            Make a {what} QR code free <ArrowRight size={17} />
          </Link>
        </section>
        <section className="info-grid" aria-label="How it works">
          {steps.map((step, index) => (
            <article className="info-card" key={step.title}>
              <h2>
                {index + 1}. {step.title}
              </h2>
              <p>{step.text}</p>
            </article>
          ))}
        </section>
        <section aria-label="Questions">
          <h2 className="display">Questions about {what} QR codes</h2>
          {faq.map(({ q, a }) => (
            <details className="faq-item" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <nav aria-label="Other QR code types">
          <h2 className="display">More QR code types</h2>
          <p className="row-actions">
            {QR_TYPES.filter((item) => item.id !== type.id).map((item) => (
              <Link key={item.id} href={`/qr/${item.id}`}>
                {item.name}
              </Link>
            ))}
          </p>
        </nav>
        <SiteFooter />
      </main>
    </div>
  );
}
