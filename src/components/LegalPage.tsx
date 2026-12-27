import React, { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Footer } from "./Footer";
import {
  OFFICIAL_DOMAIN_DISPLAY,
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_PHONE_NUMBER,
  OFFICIAL_WEBSITE,
} from "../config/contactLinks";

type LegalPageType = "privacy" | "terms";

type LegalSection = {
  title: string;
  paragraphs: React.ReactNode[];
};

const LAST_UPDATED = "December 27, 2026";

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: "Introduction",
    paragraphs: [
      <>
        This Privacy Policy explains how NOVJAX handles information when you
        visit this website or contact us about our services. It applies to
        information submitted through the website contact form and to
        information you choose to share through the contact links on this site.
      </>,
    ],
  },
  {
    title: "Information We Collect",
    paragraphs: [
      <>
        If you submit the contact form, the website requests your name,
        email address, and message. The server also records the time of
        submission and the IP address associated with the request for rate
        limiting.
      </>,
      <>
        If you contact us directly by email, phone, WhatsApp, or LinkedIn, we
        receive the information you choose to provide through that service.
        Browsers and hosting infrastructure may also process technical
        connection information when this website is accessed.
      </>,
    ],
  },
  {
    title: "How We Use Information",
    paragraphs: [
      <>
        We use contact details and inquiry content to review and respond to
        project enquiries, communicate with you, and maintain the inquiry
        record on the website server. Request IP addresses are used by the
        server's rate-limiting control.
      </>,
    ],
  },
  {
    title: "Information Sharing",
    paragraphs: [
      <>
        Contact form submissions are stored on the website server. If email
        forwarding is configured for the site, inquiry details are also sent
        through Resend to the NOVJAX contact email; otherwise, the inquiry is
        stored on the server without that automated forwarding. Email,
        messaging, and social platforms you choose to use process information
        under their own terms and privacy policies.
      </>,
      <>
        This policy does not state that information is sold or shared for
        advertising. We may disclose information if required to comply with
        applicable law.
      </>,
    ],
  },
  {
    title: "Cookies and Analytics",
    paragraphs: [
      <>
        The website application does not currently set cookies or include an
        analytics tool. The website loads fonts from Google Fonts, which may
        receive technical request information from your browser. Your browser
        or hosting provider may handle technical data independently.
      </>,
    ],
  },
  {
    title: "Data Security",
    paragraphs: [
      <>
        Information sent through the website is transmitted between your
        browser and the website server. No method of transmission or storage is
        guaranteed to be completely secure; please avoid sending passwords,
        payment card details, or other sensitive information through the
        enquiry form.
      </>,
    ],
  },
  {
    title: "Data Retention",
    paragraphs: [
      <>
        Contact form inquiries are retained in a server-side record. The
        website does not currently apply a published automatic deletion
        period, so records may remain until they are removed from the server.
        You may contact us to ask about an inquiry you submitted.
      </>,
    ],
  },
  {
    title: "Third-Party Services",
    paragraphs: [
      <>
        This website loads fonts from Google Fonts. Contact form email
        forwarding may use Resend when that feature is configured. Links may
        take you to email, telephone, WhatsApp, or LinkedIn services. These
        providers have their own privacy terms, and their handling of
        information is governed by those terms.
      </>,
    ],
  },
  {
    title: "Privacy Enquiries",
    paragraphs: [
      <>
        For questions about this policy or information you sent directly to
        NOVJAX, contact us using the details below. For information handled
        by a third-party service, you may also need to contact that provider.
      </>,
    ],
  },
  {
    title: "Contact Information",
    paragraphs: [
      <>
        {OFFICIAL_EMAIL ? (
          <>
            Email:{" "}
            <a
              className="text-nj-accent-text font-medium hover:underline break-all"
              href={`mailto:${OFFICIAL_EMAIL}`}
            >
              {OFFICIAL_EMAIL}
            </a>
          </>
        ) : (
          <>WhatsApp contact is available below for direct privacy enquiries.</>
        )}
      </>,
      <>
        Phone:{" "}
        <a
          className="text-nj-accent-text font-medium hover:underline break-all"
          href={`tel:+${OFFICIAL_PHONE_NUMBER}`}
        >
          {OFFICIAL_PHONE_DISPLAY}
        </a>
      </>,
      <>
        Website:{" "}
        <a
          className="text-nj-accent-text font-medium hover:underline break-all"
          href={OFFICIAL_WEBSITE}
          target="_blank"
          rel="noopener noreferrer"
        >
          {OFFICIAL_DOMAIN_DISPLAY}
        </a>
      </>,
    ],
  },
];

const TERMS_SECTIONS: LegalSection[] = [
  {
    title: "Introduction",
    paragraphs: [
      <>
        These Terms &amp; Conditions apply to your use of the NOVJAX website.
        The website provides information about NOVJAX and its digital,
        software, and creative services. A separate written agreement may
        govern any services commissioned from NOVJAX.
      </>,
    ],
  },
  {
    title: "Acceptance of Terms",
    paragraphs: [
      <>
        By accessing or using this website, you agree to these terms. If you do
        not agree, please do not use the website. These terms concern website
        use and do not replace a project agreement.
      </>,
    ],
  },
  {
    title: "Website Usage",
    paragraphs: [
      <>
        You may use the website for lawful purposes and to learn about or
        enquire into NOVJAX services. Do not misuse the website, interfere
        with its operation, attempt unauthorized access, or submit unlawful,
        misleading, or harmful content through its forms.
      </>,
    ],
  },
  {
    title: "Services Offered",
    paragraphs: [
      <>
        The website describes services including software and application
        development, backend and API engineering, AI and automation, design,
        and technical consultation. The available services, scope, and
        suitability for a particular project are confirmed individually and
        may change over time.
      </>,
    ],
  },
  {
    title: "Project Agreements",
    paragraphs: [
      <>
        A project begins only on the basis of terms agreed between the client
        and NOVJAX. The written project agreement or scope of work should
        define the deliverables, responsibilities, schedule, acceptance
        criteria, and any other project-specific conditions. If these website
        terms conflict with a signed project agreement, that agreement governs
        the project to the extent of the conflict.
      </>,
    ],
  },
  {
    title: "Pricing and Payments",
    paragraphs: [
      <>
        Prices, payment schedules, taxes, and any expenses are confirmed in a
        proposal or project agreement. No price or payment obligation is
        created merely by viewing this website or sending an enquiry.
      </>,
    ],
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      <>
        Unless otherwise stated, website text, branding, graphics, and other
        materials are owned by or used with permission by NOVJAX and may not
        be copied, republished, or commercially used without permission or
        another legal basis. Ownership and permitted use of project-specific
        deliverables are determined by the applicable written project
        agreement.
      </>,
    ],
  },
  {
    title: "User Responsibilities",
    paragraphs: [
      <>
        You are responsible for the accuracy of information you submit and for
        having the right to share any content included in your enquiry. Do not
        send confidential or sensitive information through the website form
        unless you have first agreed with NOVJAX on an appropriate way to
        share it.
      </>,
    ],
  },
  {
    title: "Third-Party Services",
    paragraphs: [
      <>
        The website may link to or use third-party services. Those services are
        operated independently and are subject to their own terms and
        policies. NOVJAX does not control their availability or content.
      </>,
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      <>
        Website information is provided for general information and may not
        always be complete or current. To the extent permitted by applicable
        law, NOVJAX is not responsible for loss arising solely from
        reliance on website information or temporary unavailability of the
        website. This section does not limit liability where such a limitation
        is not permitted by law or override terms in a project agreement.
      </>,
    ],
  },
  {
    title: "Governing Law",
    paragraphs: [
      <>
        These website terms are governed by the applicable laws of the
        jurisdiction in which NOVJAX operates, without limiting any mandatory
        protections or rights that apply to you under applicable law. Signed
        project agreements may specify governing law and dispute resolution
        terms for international engagements.
      </>,
    ],
  },
  {
    title: "Changes to Terms",
    paragraphs: [
      <>
        NOVJAX may update these terms by publishing a revised version on this
        page. The Last Updated date indicates when this page was most recently
        revised. Continued use of the website after an update means you use it
        subject to the revised terms.
      </>,
    ],
  },
  {
    title: "Contact Information",
    paragraphs: [
      <>
        {OFFICIAL_EMAIL ? (
          <>
            Questions about these terms or a project enquiry can be sent to{" "}
            <a
              className="text-nj-accent-text font-medium hover:underline break-all"
              href={`mailto:${OFFICIAL_EMAIL}`}
            >
              {OFFICIAL_EMAIL}
            </a>
            .
          </>
        ) : (
          <>
            Questions about these terms or a project enquiry can be sent via
            WhatsApp using the number below.
          </>
        )}
      </>,
      <>
        Phone:{" "}
        <a
          className="text-nj-accent-text font-medium hover:underline break-all"
          href={`tel:+${OFFICIAL_PHONE_NUMBER}`}
        >
          {OFFICIAL_PHONE_DISPLAY}
        </a>
      </>,
      <>
        Website:{" "}
        <a
          className="text-nj-accent-text font-medium hover:underline break-all"
          href={OFFICIAL_WEBSITE}
          target="_blank"
          rel="noopener noreferrer"
        >
          {OFFICIAL_DOMAIN_DISPLAY}
        </a>
      </>,
    ],
  },
];

function setMetaProperty(property: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`,
  );
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("property", property);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function setMetaName(name: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function updateMetadata(title: string, description: string, canonical: string) {
  document.title = title;
  setMetaName("description", description);
  setMetaName("twitter:title", title);
  setMetaName("twitter:description", description);
  setMetaProperty("og:title", title);
  setMetaProperty("og:description", description);
  setMetaProperty("og:url", canonical);

  let canonicalLink = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonical;
}

export const LegalPage: React.FC<{ type: LegalPageType }> = ({ type }) => {
  const isPrivacy = type === "privacy";
  const title = isPrivacy ? "Privacy Policy" : "Terms & Conditions";
  const description = isPrivacy
    ? "Read the NOVJAX Privacy Policy to understand what information the website collects and how enquiries are handled."
    : "Read the NOVJAX Terms & Conditions for the rules governing website use and project engagements.";
  const path = isPrivacy ? "/privacy-policy" : "/terms-and-conditions";
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  useEffect(() => {
    const previousTitle = document.title;
    const previousDescription = document.head.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )?.content;
    const previousCanonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )?.href;
    const previousOgTitle = document.head.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    )?.content;
    const previousOgDescription = document.head.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    )?.content;
    const previousOgUrl = document.head.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]',
    )?.content;
    const previousTwitterTitle = document.head.querySelector<HTMLMetaElement>(
      'meta[name="twitter:title"]',
    )?.content;
    const previousTwitterDescription =
      document.head.querySelector<HTMLMetaElement>(
        'meta[name="twitter:description"]',
      )?.content;

    updateMetadata(
      `${title} | NOVJAX`,
      description,
      `https://${OFFICIAL_DOMAIN_DISPLAY}${path}`,
    );

    return () => {
      document.title = previousTitle;
      if (previousDescription !== undefined) {
        setMetaName("description", previousDescription);
      }
      if (previousTwitterTitle !== undefined) {
        setMetaName("twitter:title", previousTwitterTitle);
      }
      if (previousTwitterDescription !== undefined) {
        setMetaName("twitter:description", previousTwitterDescription);
      }
      if (previousOgTitle !== undefined) {
        setMetaProperty("og:title", previousOgTitle);
      }
      if (previousOgDescription !== undefined) {
        setMetaProperty("og:description", previousOgDescription);
      }
      if (previousOgUrl !== undefined) {
        setMetaProperty("og:url", previousOgUrl);
      }
      const canonicalLink = document.head.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]',
      );
      if (canonicalLink && previousCanonical !== undefined) {
        canonicalLink.href = previousCanonical;
      }
    };
  }, [description, path, title]);

  return (
    <div className="min-h-screen bg-nj-bg text-nj-text flex flex-col selection:bg-nj-accent selection:text-nj-accent-ink transition-colors">
      <header className="sticky top-0 z-40 border-b border-nj-border bg-nj-header backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            aria-label="NOVJAX Home"
            className="inline-flex items-center shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nj-accent"
          >
            <img
              src="/assets/novjax-icon.png"
              alt="NOVJAX"
              className="h-8 w-auto object-contain shrink-0"
            />
          </a>
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-nj-secondary hover:text-nj-text transition-colors whitespace-nowrap shrink-0 rounded"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </a>
        </div>
      </header>

      <main className="flex-grow bg-nj-surface-soft border-b border-nj-border">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="mb-10 sm:mb-12">
            <p className="text-sm font-semibold text-nj-accent-text mb-3">
              NOVJAX · Legal
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-nj-text">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-nj-secondary">
              {isPrivacy
                ? "This page explains how information is handled when you browse the NOVJAX website or get in touch with us."
                : "These terms explain the conditions that apply when you use the NOVJAX website and how separate project agreements relate to it."}
            </p>
            <p className="mt-4 text-sm text-nj-muted">
              Last Updated: {LAST_UPDATED}
            </p>
          </div>

          <div className="divide-y divide-nj-border border-y border-nj-border">
            {sections.map((section, index) => (
              <section key={section.title} className="py-6 sm:py-7">
                <h2 className="text-lg sm:text-xl font-bold text-nj-text">
                  <span className="mr-2 text-nj-accent-text tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm sm:text-base leading-7 text-nj-secondary">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};
