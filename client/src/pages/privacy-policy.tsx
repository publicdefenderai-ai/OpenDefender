import { Link } from "wouter";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./policy-document.css";
import "./privacy-policy.css";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { useTranslation } from "react-i18next";
import { privacySupplementCopy } from "./privacy-supplement-copy";

const ANTHROPIC_COMMERCIAL_TERMS_URL = "https://www.anthropic.com/legal/commercial-terms";

export default function PrivacyPolicy() {
  useScrollToTop();
  const { t, i18n } = useTranslation();
  const language = i18n.language.startsWith("es") ? "es" : i18n.language.startsWith("zh") ? "zh" : "en";
  const copy = privacySupplementCopy[language];

  const sections = [
    {
      id: "principles",
      title: t('privacyPolicy.principles.title'),
      body: (
        <>
          <h3>
            {t('privacyPolicy.principles.noPersonalData.title')}
          </h3>
          <p>
            {t('privacyPolicy.principles.noPersonalData.description')}
          </p>
          <h3>
            {t('privacyPolicy.principles.anonymizedData.title')}
          </h3>
          <p>
            {t('privacyPolicy.principles.anonymizedData.description')}
          </p>
          <ul>
            <li>{t('privacyPolicy.principles.anonymizedData.usage.metrics')}</li>
            <li>{t('privacyPolicy.principles.anonymizedData.usage.improvements')}</li>
            <li>{t('privacyPolicy.principles.anonymizedData.usage.integrations')}</li>
          </ul>
          <h3>
            {t('privacyPolicy.principles.noSharing.title')}
          </h3>
          <p>
            {t('privacyPolicy.principles.noSharing.description')}
          </p>
        </>
      ),
    },
    {
      id: "case-data",
      title: t('privacyPolicy.caseData.title'),
      body: (
        <>
          <p>
            {t('privacyPolicy.caseData.summary')}
          </p>
          <h3>
            {t('privacyPolicy.caseData.memoryOnly.title')}
          </h3>
          <p>
            {t('privacyPolicy.caseData.memoryOnly.description')}
          </p>
          <h3>
            {t('privacyPolicy.caseData.piiRedaction.title')}
          </h3>
          <p>
            {t('privacyPolicy.caseData.piiRedaction.description')}
          </p>
          <h3>
            {t('privacyPolicy.caseData.autoDelete.title')}
          </h3>
          <p>
            {t('privacyPolicy.caseData.autoDelete.description')}
          </p>
          <h3>
            {t('privacyPolicy.caseData.serverRestart.title')}
          </h3>
          <p>
            {t('privacyPolicy.caseData.serverRestart.description')}
          </p>
        </>
      ),
    },
    {
      id: "document-privacy",
      title: t('privacyPolicy.documentSummarizer.title'),
      body: (
        <>
          <p>
            {t('privacyPolicy.documentSummarizer.summary')}
          </p>
          <h3>
            {t('privacyPolicy.documentSummarizer.noStorage.title')}
          </h3>
          <p>
            {t('privacyPolicy.documentSummarizer.noStorage.description')}
          </p>
          <h3>
            {t('privacyPolicy.documentSummarizer.summaryNotStored.title')}
          </h3>
          <p>
            {t('privacyPolicy.documentSummarizer.summaryNotStored.description')}
          </p>
          <h3>
            {t('privacyPolicy.documentSummarizer.aiProcessing.title')}
          </h3>
          <p>
            {t('privacyPolicy.documentSummarizer.aiProcessing.description')}
          </p>
          <h3>
            {t('privacyPolicy.documentSummarizer.supportedFiles.title')}
          </h3>
          <p>
            {t('privacyPolicy.documentSummarizer.supportedFiles.description')}
          </p>
        </>
      ),
    },
    {
      id: "government-requests",
      title: copy.government.title,
      body: (
        <>
          <p>{copy.government.body}</p>
        </>
      ),
    },
    {
      id: "privilege",
      title: copy.privilege.title,
      body: (
        <>
          <p>{copy.privilege.body}</p>
        </>
      ),
    },
    {
      id: "ai-use",
      title: copy.aiUse.title,
      body: (
        <>
          <p>
            {copy.aiUse.intro}
          </p>
          <ul>
            {copy.aiUse.bullets.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p>
            {copy.aiUse.callout}
          </p>
        </>
      ),
    },
    {
      id: "technical-details",
      title: t('privacyPolicy.technical.title'),
      body: (
        <>
          <h3>
            {t('privacyPolicy.technical.sessions.title')}
          </h3>
          <p>
            {t('privacyPolicy.technical.sessions.description')}
          </p>
          <p>{t('privacyPolicy.technical.sessions.checklists')}</p>
          <h3>
            {t('privacyPolicy.technical.logs.title')}
          </h3>
          <p>
            {t('privacyPolicy.technical.logs.description')}
          </p>
          <h3>
            {t('privacyPolicy.technical.external.title')}
          </h3>
          <p>
            {t('privacyPolicy.technical.external.description')}
          </p>
          <ul>
            <li>
              {t('privacyPolicy.technical.external.services.anthropic')}
              <a
                href={ANTHROPIC_COMMERCIAL_TERMS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('privacyPolicy.technical.external.services.anthropicTermsLink')}
              </a>
              {t('privacyPolicy.technical.external.services.anthropicTermsSuffix')}
            </li>
            <li>{t('privacyPolicy.technical.external.services.govInfo')}</li>
            <li>{t('privacyPolicy.technical.external.services.courtListener')}</li>
            <li>{t('privacyPolicy.technical.external.services.recap')}</li>
            <li>{t('privacyPolicy.technical.external.services.cornell')}</li>
            <li>{t('privacyPolicy.technical.external.services.openLaws')}</li>
            <li>{t('privacyPolicy.technical.external.services.legiScan')}</li>
            <li>{t('privacyPolicy.technical.external.services.bjs')}</li>
            <li>{t('privacyPolicy.technical.external.services.lsc')}</li>
            <li>{t('privacyPolicy.technical.external.services.eoir')}</li>
            <li>{t('privacyPolicy.technical.external.services.nominatim')}</li>
          </ul>
          <p>
            {t('privacyPolicy.technical.external.note')}
          </p>
          <h3>
            {t('privacyPolicy.technical.captcha.title')}
          </h3>
          <p>
            {t('privacyPolicy.technical.captcha.description')}
          </p>
        </>
      ),
    },
    {
      id: "external-links",
      title: copy.externalLinks.title,
      body: <p>{copy.externalLinks.body}</p>,
    },
    {
      id: "public-api",
      title: copy.api.title,
      body: (
        <>
          <p>{copy.api.body}</p>
        </>
      ),
    },
    {
      id: "privacy-rights",
      title: t('privacyPolicy.rights.title'),
      body: (
        <>
          <p>
            {t('privacyPolicy.rights.description')}
          </p>
          <ul>
            <li>{t('privacyPolicy.rights.list.noDataStored')}</li>
            <li>{t('privacyPolicy.rights.list.sessionControl')}</li>
            <li>{t('privacyPolicy.rights.list.noTracking')}</li>
          </ul>
        </>
      ),
    },
    {
      id: "policy-changes",
      title: t('privacyPolicy.changes.title'),
      body: (
        <>
          <p>
            {t('privacyPolicy.changes.description')}
          </p>
        </>
      ),
    },
    {
      id: "ai-data-inventory",
      title: copy.inventory.title,
      body: (
        <>
          <p>{copy.inventory.subtitle}</p>
          <table aria-label={copy.inventory.title} role="table">
            <thead role="rowgroup">
              <tr role="row">
                {copy.inventory.headers.map(header => <th key={header} scope="col" role="columnheader">{header}</th>)}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {copy.inventory.rows.map(([feature, sent, retention]) => (
                <tr key={feature} role="row">
                  <th scope="row" role="rowheader">{feature}</th>
                  <td role="cell"><span aria-hidden="true">{copy.inventory.headers[1]}</span>{sent}</td>
                  <td role="cell"><span aria-hidden="true">{copy.inventory.headers[2]}</span>{retention}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            {copy.inventory.termsBeforeLink}
            <a
              href={ANTHROPIC_COMMERCIAL_TERMS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.inventory.termsLink}
            </a>
            {copy.inventory.termsAfterLink}
          </p>
        </>
      ),
    },
    {
      id: "privacy-contact",
      title: t('privacyPolicy.contact.title'),
      body: (
        <>
          <p>
            {t('privacyPolicy.contact.description')}
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <Header />
      <article className="privacy-reader policy-document" data-skip-content tabIndex={-1}>
        <header>
          <h1>{t("privacyPolicy.hero.title")}</h1>
          <p>{t("privacyPolicy.hero.subtitle")}</p>
          <small>{t("privacyPolicy.hero.lastUpdated")}</small>
        </header>
        <details className="policy-index">
          <summary>{t("privacyPolicy.reader.contents", { count: sections.length })}<span aria-hidden="true" /></summary>
          <nav aria-label={t("privacyPolicy.reader.index")}>
            {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          </nav>
        </details>
        {sections.map(({ id, title, body }) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} tabIndex={-1}>{title}</h2>
            {body}
          </section>
        ))}
        <div className="policy-related">
          <Link href="/disclaimers">{t("disclaimers.hero.title")}</Link>
          <Link href="/data-sources">{t("privacyPolicy.reader.sources")}</Link>
        </div>
      </article>
      <Footer />
    </>
  );
}
