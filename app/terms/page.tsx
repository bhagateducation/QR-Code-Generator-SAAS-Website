import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { getSite } from "@/lib/site";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for using ${BRAND}.`,
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default async function Terms() {
  const site = await getSite();

  return (
    <div className="site">
      <SiteHeader show={site.show} />
      <main id="main-content" className="wrap" tabIndex={-1}>
        <section className="page-hero">
          <span className="eyebrow">Legal</span>
          <h1 className="display">
            Terms of <span>service</span>
          </h1>
          <p>These terms explain the basic rules for using {BRAND}.</p>
        </section>

        <article className="legal-copy">
          <h2>Using the service</h2>
          <p>
            You may use {BRAND} to create and manage QR codes for lawful business, educational and personal purposes.
            Keep your account credentials private and make sure the links and content you publish do not violate the law or
            another person&apos;s rights.
          </p>

          <h2>Your account and content</h2>
          <p>
            You are responsible for the accuracy of your account information, the content you upload and the destinations
            connected to your QR codes. You must not use the service to distribute malware, impersonate others, or attempt
            to access another account or workspace.
          </p>

          <h2>Plans and payments</h2>
          <p>
            Features and limits depend on the plan shown in the app. If a paid plan is offered, its price and renewal period
            are shown before purchase. Contact us before buying if you need clarification about a plan, billing or a refund.
          </p>

          <h2>Availability and changes</h2>
          <p>
            We work to keep {BRAND} available and accurate, but the service may occasionally change or be interrupted for
            maintenance, security or reasons outside our control. We may update these terms when the service or applicable
            requirements change.
          </p>

          <h2>Questions</h2>
          <p>
            For questions about these terms, please use the <Link href="/contact">Contact</Link> page.
          </p>
        </article>

        <SiteFooter />
      </main>
    </div>
  );
}
