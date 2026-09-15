import { useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";

import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { Display, Eyebrow, Lead, Section, Wrap } from "@/components/site/primitives";

/**
 * Per-page <title> and meta description. SPECS §9 requires real ones per page for
 * local search; a client-rendered SPA has to set them itself.
 *
 * When pre-rendering is added (SPECS §11), this is the seam that makes each route
 * ship its own head — it will keep working, it just stops being the only mechanism.
 */
export function useDocumentHead(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
  }, [title, description]);
}

/**
 * The standard opening of an interior page: eyebrow, display heading, and a lead
 * paragraph. Prose caps at `container-text` (§4.1) so the measure stays inside the
 * 62–72 character target of §3.4.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <Section>
      <Wrap className="flex flex-col items-start gap-3 lg:gap-6">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Display level={1} size="l" className="max-w-[18ch]">
          {title}
        </Display>
        {lead && <Lead>{lead}</Lead>}
      </Wrap>
    </Section>
  );
}

export function SiteLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <a href="#innhold" className="skip-link">
        Hopp til innhold
      </a>
      <SiteHeader />
      <main id="innhold" tabIndex={-1} key={pathname}>
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration />
    </>
  );
}
