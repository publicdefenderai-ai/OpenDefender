import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';
import { CONTEXTUAL_RESOURCE_LINKS as links } from '@/lib/contextual-resource-links';
import { contextualResourcesCopy } from '@/locales/contextual-resources-design';

type Resource = 'redCards' | 'immigrationDirectory' | 'restoration';
export function ContextualResource({ resource, adaptation = false }: { resource: Resource; adaptation?: boolean }) {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? i18n.language;
  const locale = language.startsWith('es') ? 'es' : language.startsWith('zh') ? 'zh' : 'en';
  const copy = contextualResourcesCopy[locale];
  const title = resource === 'immigrationDirectory' ? copy.directory : resource === 'redCards' ? `${copy.redCards} · ${copy.allLanguages}` : copy.restoration;
  const description = resource === 'redCards' ? copy.redDescription : resource === 'immigrationDirectory' ? copy.directoryDescription : copy.restorationDescription;
  const link = (url: string, label: string, testId?: string) => <a href={url} target="_blank" rel="noopener noreferrer" data-testid={testId} className="inline-flex min-h-11 max-w-full items-center gap-2 py-2 text-primary underline underline-offset-4 [overflow-wrap:anywhere]">
    <span>{label}</span><ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" /><span className="sr-only"> ({copy.newTab})</span>
  </a>;
  return <div lang={locale} data-testid={`resource-${resource}`} className="my-4 min-w-0 border-t border-border pt-3 text-sm">
    {link(links[resource], title, resource === 'redCards' ? 'link-ilrc-red-cards' : undefined)}
    <p className="max-w-prose text-muted-foreground">{description}</p>
    {resource === 'redCards' && <>
      {link(links.redCardPdf[locale], copy.pdf, 'link-ilrc-pdf')}
      {adaptation && <p className="mt-3 text-sm">{copy.adaptation}</p>}
    </>}
  </div>;
}
