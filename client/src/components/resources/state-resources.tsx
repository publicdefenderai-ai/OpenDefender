import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'wouter';
import { ExternalLink } from 'lucide-react';
import { stateResourcesCopy } from '@/locales/state-resources-design';
import { contextualResourcesCopy } from '@/locales/contextual-resources-design';
import { STATE_RESOURCE_LINKS as links } from '@/lib/state-resource-links';

export function useStateResourcesCopy() {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? i18n.language;
  const locale = language.startsWith('es') ? 'es' : language.startsWith('zh') ? 'zh' : 'en';
  return { copy: stateResourcesCopy[locale], locale, newTab: contextualResourcesCopy[locale].newTab };
}

function ResourceLink({ href, children }: { href: string; children: ReactNode }) {
  const { newTab } = useStateResourcesCopy();
  return <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 max-w-full items-center gap-2 py-2 text-primary underline underline-offset-4 [overflow-wrap:anywhere]">
    <span>{children}</span><ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" /><span className="sr-only"> ({newTab})</span>
  </a>;
}

export function StateReentryResources() {
  const { copy, locale } = useStateResourcesCopy();
  return <section lang={locale} aria-labelledby="state-local-resources-title" id="state-local-resources" className="mt-8 min-w-0 border-t border-border pt-6 scroll-mt-24" data-testid="state-reentry-resources">
    <h2 id="state-local-resources-title" tabIndex={-1} className="text-2xl font-semibold">{copy.states}</h2>
    <p className="mt-2 max-w-prose text-muted-foreground">{copy.coverage}</p>
    <h3 className="mt-5 text-lg font-semibold">{copy.massachusetts}</h3>
    <ResourceLink href={links.maReentry}>{copy.reentry}</ResourceLink>
    <p className="max-w-prose text-sm text-muted-foreground">{copy.reentryDescription}</p>
  </section>;
}

export function MassachusettsWaiverResources() {
  const { copy, locale } = useStateResourcesCopy();
  return <section lang={locale} aria-labelledby="ma-waiver-title" className="my-4 min-w-0 border-t border-border pt-4 text-sm" data-testid="ma-waiver-resources">
    <h5 id="ma-waiver-title" className="font-semibold">{copy.waiverTitle}</h5>
    <p className="mt-2 max-w-prose">{copy.waiverDescription}</p>
    <ul className="mt-2 space-y-1">
      <li><ResourceLink href={links.maWaiver}>{copy.waiverOfficial}</ResourceLink></li>
      <li><ResourceLink href={links.maWaiverInterview}>{copy.waiverAlternative}</ResourceLink></li>
    </ul>
    <p className="max-w-prose text-muted-foreground">{copy.waiverNote}</p>
  </section>;
}

export function LanguageAssistanceLink() {
  const { copy, locale } = useStateResourcesCopy();
  return <div lang={locale} className="my-4" data-testid="language-assistance-link">
    <Link href="/support/court-logistics#language-assistance" className="inline-flex min-h-11 items-center py-2 text-primary underline underline-offset-4">{copy.languageTitle}</Link>
    <p>{copy.languageShort}</p>
  </div>;
}

export function LanguageAssistanceSection() {
  const { copy, locale } = useStateResourcesCopy();
  return <section lang={locale} id="language-assistance" aria-labelledby="language-assistance-title" className="container mx-auto min-w-0 scroll-mt-24 px-4 py-10 [overflow-wrap:anywhere]" data-testid="language-assistance">
    <h2 id="language-assistance-title" tabIndex={-1} className="text-2xl font-semibold">{copy.languageTitle}</h2>
    <p className="mt-3 max-w-prose">{copy.languageIntro}</p>
    <h3 className="mt-6 text-lg font-semibold">{copy.prepareTitle}</h3>
    <ul className="my-3 max-w-prose list-disc space-y-2 pl-5">{copy.prepare.map(item => <li key={item}>{item}</li>)}</ul>
    <p className="max-w-prose">{copy.contact}</p>
    <Link href="/court-locator" className="inline-flex min-h-11 items-center py-2 text-primary underline underline-offset-4">{copy.courtLocator}</Link>
    <p className="max-w-prose text-muted-foreground">{copy.distinction}</p>
    <div className="mt-6 grid min-w-0 gap-6 md:grid-cols-2">
      {[
        [copy.stateTitle, copy.stateDescription, links.stateLanguage, copy.stateLink],
        [copy.federalTitle, copy.federalDescription, links.federalLanguage, copy.federalLink],
        [copy.immigrationTitle, copy.immigrationDescription, links.immigrationLanguage, copy.immigrationLink],
      ].map(([title, description, href, label]) => <div key={href} className="min-w-0 border-t border-border pt-4">
        <h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 max-w-prose text-sm">{description}</p>
        <ResourceLink href={href}>{label}</ResourceLink>
      </div>)}
      <div className="min-w-0 border-t border-border pt-4">
        <h3 className="text-lg font-semibold">{copy.disabilityTitle}</h3>
        <p className="mt-2 max-w-prose text-sm">{copy.disabilityDescription}</p>
        <Link href="/court-locator" className="inline-flex min-h-11 items-center py-2 text-primary underline underline-offset-4">{copy.courtLocator}</Link>
      </div>
    </div>
    <section className="mt-8 border-t border-border pt-5" aria-labelledby="language-state-resources">
      <h3 id="language-state-resources" className="text-xl font-semibold">{copy.states}</h3>
      <h4 className="mt-4 font-semibold">{copy.maLanguage}</h4>
      <p className="mt-2 max-w-prose text-sm">{copy.maLanguageDescription}</p>
      <ResourceLink href={links.maLanguage}>{copy.maLanguageLink}</ResourceLink>
      <div><ResourceLink href={links.maInterpreterInterview}>{copy.interpreterLink}</ResourceLink></div>
      <p className="max-w-prose text-sm text-muted-foreground">{copy.interpreterDescription}</p>
      <ResourceLink href={links.maAccessibility}>{copy.adaLink}</ResourceLink>
    </section>
  </section>;
}
