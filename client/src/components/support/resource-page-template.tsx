import { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  CheckCircle2,
  AlertCircle,
  Info,
  Phone,
  Globe,
  ArrowRight,
  Lightbulb,
  ChevronDown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  PageSectionNav,
  type PageSectionNavItem,
  ScanFirstPageFrame,
} from "@/components/layout/scan-first-page-frame";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { useState } from "react";

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  priority?: "high" | "medium" | "low";
  timeframe?: string;
  url?: string;
}

export interface ExternalResource {
  name: string;
  description: string;
  url: string;
  phone?: string;
  type: "national" | "state" | "local" | "online";
  free?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ResourcePageProps {
  categoryId: string;
  icon: React.ElementType;
  iconColor: string;
  heroGradient: string;
  overview: string;
  startHereItems: ActionItem[];
  externalResources: ExternalResource[];
  externalResourcesTitle?: string;
  afterExternalResources?: ReactNode;
  faqs?: FAQ[];
  tips?: string[];
  relatedLinks?: { label: string; href: string }[];
  customSections?: ReactNode;
  heroImage?: string;
  introduction?: ReactNode;
  mainClassName?: string;
  actionHeading?: string;
  customNavItems?: PageSectionNavItem[];
  sidebar?: ReactNode;
}

const categoryThemes: Record<string, { accent: string; accentBg: string; accentBorder: string; heroClass: string }> = {
  employment:     { accent: "text-blue-600 dark:text-blue-400",    accentBg: "bg-blue-50 dark:bg-blue-950/30",    accentBorder: "border-blue-200 dark:border-blue-800",    heroClass: "vivid-header-rose" },
  finances:       { accent: "text-emerald-600 dark:text-emerald-400", accentBg: "bg-emerald-50 dark:bg-emerald-950/30", accentBorder: "border-emerald-200 dark:border-emerald-800", heroClass: "vivid-header-rose" },
  courtLogistics: { accent: "text-purple-600 dark:text-purple-400",  accentBg: "bg-purple-50 dark:bg-purple-950/30",  accentBorder: "border-purple-200 dark:border-purple-800",  heroClass: "vivid-header-rose" },
  mentalHealth:   { accent: "text-rose-600 dark:text-rose-400",     accentBg: "bg-rose-50 dark:bg-rose-950/30",     accentBorder: "border-rose-200 dark:border-rose-800",     heroClass: "vivid-header-rose" },
  personalHealth: { accent: "text-green-600 dark:text-green-400",   accentBg: "bg-green-50 dark:bg-green-950/30",   accentBorder: "border-green-200 dark:border-green-800",   heroClass: "vivid-header-rose" },
  housing:        { accent: "text-amber-600 dark:text-amber-400",   accentBg: "bg-amber-50 dark:bg-amber-950/30",   accentBorder: "border-amber-200 dark:border-amber-800",   heroClass: "vivid-header-rose" },
  transportation: { accent: "text-cyan-600 dark:text-cyan-400",     accentBg: "bg-cyan-50 dark:bg-cyan-950/30",     accentBorder: "border-cyan-200 dark:border-cyan-800",     heroClass: "vivid-header-rose" },
  childcare:      { accent: "text-pink-600 dark:text-pink-400",     accentBg: "bg-pink-50 dark:bg-pink-950/30",     accentBorder: "border-pink-200 dark:border-pink-800",     heroClass: "vivid-header-rose" },
  familyCare:     { accent: "text-indigo-600 dark:text-indigo-400", accentBg: "bg-indigo-50 dark:bg-indigo-950/30", accentBorder: "border-indigo-200 dark:border-indigo-800", heroClass: "vivid-header-rose" },
  immigration:    { accent: "text-teal-600 dark:text-teal-400",     accentBg: "bg-teal-50 dark:bg-teal-950/30",     accentBorder: "border-teal-200 dark:border-teal-800",     heroClass: "vivid-header-rose" },
  reputation:     { accent: "text-slate-600 dark:text-slate-400",   accentBg: "bg-slate-50 dark:bg-slate-950/30",   accentBorder: "border-slate-200 dark:border-slate-800",   heroClass: "vivid-header-rose" },
  reentry:        { accent: "text-orange-600 dark:text-orange-400", accentBg: "bg-orange-50 dark:bg-orange-950/30", accentBorder: "border-orange-200 dark:border-orange-800", heroClass: "vivid-header-rose" },
};

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="editorial-section-heading flex items-center gap-4 mb-6">
      <span className="min-w-0 whitespace-normal break-words text-xs leading-snug font-semibold tracking-widest uppercase text-muted-foreground">
        {title}
      </span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}

function ActionCard({ item, index, theme }: { item: ActionItem; index: number; theme: typeof categoryThemes[string] }) {
  const { t } = useTranslation();

  const priorityConfig = {
    high:   { color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",     label: t('support.priority.high') },
    medium: { color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", label: t('support.priority.medium') },
    low:    { color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400", label: t('support.priority.low') },
  };

  const card = (
    <Card className={`editorial-card-interactive h-full ${item.url ? 'cursor-pointer' : ''}`}>
      <CardContent className="p-5">
        <div className="flex items-start gap-3">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-semibold text-muted-foreground mt-0.5">
            {index + 1}
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 flex-wrap mb-1.5">
              <h4 className="min-w-0 flex-1 font-semibold text-[15px] text-foreground leading-snug">{item.title}</h4>
              <div className="flex min-w-0 max-w-full flex-wrap gap-1.5">
                {item.priority && (
                  <Badge variant="secondary" className={`max-w-full whitespace-normal break-words text-left text-xs ${priorityConfig[item.priority].color}`}>
                    {priorityConfig[item.priority].label}
                  </Badge>
                )}
                {item.timeframe && (
                  <Badge variant="outline" className="max-w-full whitespace-normal break-words text-left text-xs">
                    {item.timeframe}
                  </Badge>
                )}
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
    >
      {item.url ? <Link href={item.url}>{card}</Link> : card}
    </motion.div>
  );
}

function ResourceCard({ resource, theme }: { resource: ExternalResource; theme: typeof categoryThemes[string] }) {
  const { t } = useTranslation();

  return (
    <Card className="editorial-card-interactive h-full">
      <CardContent className="p-5 h-full flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h4 className="min-w-0 flex-1 font-semibold text-[15px] text-foreground leading-snug">{resource.name}</h4>
          <div className="flex gap-1.5 flex-shrink-0 flex-wrap justify-end">
            {resource.free && (
              <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs whitespace-nowrap">
                {t('support.free')}
              </Badge>
            )}
            <Badge variant="secondary" className="text-xs whitespace-nowrap text-muted-foreground">
              {t(`support.resourceType.${resource.type}`)}
            </Badge>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">
          {resource.description}
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={resource.url}
            target={resource.url.startsWith('/') ? undefined : "_blank"}
            rel={resource.url.startsWith('/') ? undefined : "noopener noreferrer"}
            className={`inline-flex items-center gap-1.5 text-sm font-medium ${theme.accent} hover:underline transition-colors`}
          >
            <Globe className="h-4 w-4" />
            {t('support.visitWebsite')}
          </a>
          {resource.phone && (
            <a
              href={`tel:${resource.phone}`}
              className={`inline-flex items-center gap-1.5 text-sm font-medium ${theme.accent} hover:underline transition-colors`}
            >
              <Phone className="h-4 w-4" />
              {resource.phone}
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function FAQItem({ faq, theme }: { faq: FAQ; theme: typeof categoryThemes[string] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className={`editorial-card-interactive transition-shadow duration-200 ${isOpen ? 'shadow-sm' : ''}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-5 flex items-start gap-3"
        aria-expanded={isOpen}
      >
        <Info className={`h-4 w-4 flex-shrink-0 mt-0.5 transition-colors ${isOpen ? theme.accent : 'text-muted-foreground'}`} />
        <span className="font-medium text-foreground flex-1 text-left text-[15px] leading-snug">{faq.question}</span>
        <ChevronDown className={`h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.18 }}
        >
          <div className="px-5 pb-5 ml-7">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {faq.answer}
            </p>
          </div>
        </motion.div>
      )}
    </Card>
  );
}

function FAQSection({ faqs, theme }: { faqs: FAQ[]; theme: typeof categoryThemes[string] }) {
  const { t } = useTranslation();
  return (
    <section className="py-10 md:py-12">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <SectionHeading title={t('support.faq.title')} />
            <div className="space-y-2">
              {faqs.map((faq, index) => (
                <FAQItem key={index} faq={faq} theme={theme} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function TipsSection({ tips }: { tips: string[] }) {
  const { t } = useTranslation();
  return (
    <section className="py-10 md:py-12">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <SectionHeading title={t('support.tips.title')} />
            <ul className="space-y-3">
              {tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <span className="text-foreground leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function ResourcePageTemplate({
  categoryId,
  icon: Icon,
  overview,
  startHereItems,
  externalResources,
  externalResourcesTitle,
  afterExternalResources,
  faqs,
  tips,
  relatedLinks,
  customSections,
  heroImage,
  introduction,
  mainClassName,
  actionHeading,
  customNavItems = [],
  sidebar,
}: ResourcePageProps) {
  useScrollToTop();
  const { t } = useTranslation();

  const categoryLabel = t(`legalGuidance.qaFlow.additionalDetails.concernsCategories.${categoryId}.label`);
  const theme = categoryThemes[categoryId] || categoryThemes.employment;

  return (
    <ScanFirstPageFrame mainClassName={mainClassName}>

        {introduction ?? (
        <section className="editorial-page-intro editorial-hero overflow-hidden">
          <div className={`editorial-page-intro-inner max-w-6xl mx-auto px-4 flex items-stretch gap-0 ${heroImage ? 'min-h-[220px] md:min-h-[260px]' : 'py-10 md:py-14'}`}>
            <div className={`flex flex-col justify-center py-10 md:py-14 ${heroImage ? 'flex-1 md:max-w-[58%]' : 'w-full max-w-4xl'}`}>
              <Link href="/support">
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="mb-5 text-muted-foreground hover:text-foreground hover:bg-muted self-start"
                >
                  <span>
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    {t('support.backToSupport')}
                  </span>
                </Button>
              </Link>
              <div className="flex items-center gap-3 mb-3">
                <Icon className="h-6 w-6 text-[var(--editorial-signal)]" strokeWidth={1.75} />
                <h1 className="text-3xl md:text-4xl font-bold">{categoryLabel}</h1>
              </div>
              <p className="text-base md:text-lg text-[var(--editorial-ink-soft)] leading-relaxed max-w-2xl">
                {overview}
              </p>
              <Button
                asChild
                className="mt-5 max-w-full h-auto min-h-11 flex-wrap justify-center gap-2 whitespace-normal break-words text-center leading-snug self-start"
                data-testid="button-start-here"
              >
                <a href="#section-start-here">
                  {t('support.nextStep', 'Start with the first step')}
                  <ArrowRight className="h-4 w-4 ml-1" />
                </a>
              </Button>
            </div>
            {heroImage && (
              <div className="hidden md:block flex-shrink-0 w-[42%] relative">
                <div className="absolute inset-y-0 left-0 w-16 z-10" style={{ background: 'linear-gradient(to right, var(--editorial-paper), transparent)' }} />
                <img
                  src={heroImage}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            )}
          </div>
        </section>
        )}

        {!sidebar && (
          <PageSectionNav
            ariaLabel={t("support.pageSections", "On this page")}
            items={[
              { id: "section-start-here", label: t("support.startHere") },
              ...customNavItems,
              { id: "section-resources", label: t("support.helpfulResources") },
              ...(faqs?.length ? [{ id: "section-faq", label: t("support.faqs", "FAQs") }] : []),
              ...(tips?.length ? [{ id: "section-tips", label: t("support.tips.title") }] : []),
            ]}
          />
        )}

        {/* All post-hero content — flex layout when sidebar is provided */}
        <div className={sidebar ? "max-w-6xl mx-auto px-4" : ""}>
          <div className={sidebar ? "flex gap-10 items-start" : ""}>

            {/* Sidebar */}
            {sidebar && (
              <aside className="hidden lg:block w-52 flex-shrink-0">
                <div className="sticky top-6 pt-8">
                  {sidebar}
                </div>
              </aside>
            )}

            {/* Main content */}
            <div className={sidebar ? "flex-1 min-w-0" : ""}>

              {/* Start Here */}
              <section id="section-start-here" className="py-10 md:py-12 scroll-mt-20">
                <div className={sidebar ? "" : "container mx-auto px-4"}>
                  <ScrollReveal>
                    <SectionHeading title={actionHeading ?? t('support.startHere')} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {startHereItems.map((item, index) => (
                        <ActionCard key={item.id} item={item} index={index} theme={theme} />
                      ))}
                    </div>
                  </ScrollReveal>
                </div>
              </section>

              {customSections}

              {/* Helpful Resources */}
              <section id="section-resources" className="py-10 md:py-12 bg-muted/30 scroll-mt-20 editorial-reading">
                <div className={sidebar ? "" : "container mx-auto px-4"}>
                  <ScrollReveal>
                    {externalResourcesTitle ? <h2 className="mb-6 text-2xl font-semibold">{externalResourcesTitle}</h2> : <SectionHeading title={t('support.helpfulResources')} />}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {externalResources.map((resource, index) => (
                        <ResourceCard key={index} resource={resource} theme={theme} />
                      ))}
                    </div>
                  </ScrollReveal>
                  {afterExternalResources}
                </div>
              </section>

              {faqs && faqs.length > 0 && (
                <div id="section-faq" className="scroll-mt-20">
                  <FAQSection faqs={faqs} theme={theme} />
                </div>
              )}

              {tips && tips.length > 0 && (
                <div id="section-tips" className="scroll-mt-20">
                  <TipsSection tips={tips} />
                </div>
              )}

              {/* Related links */}
              {relatedLinks && relatedLinks.length > 0 && (
                <section className="py-10 md:py-12">
                  <div className={sidebar ? "" : "container mx-auto px-4"}>
                    <ScrollReveal>
                      <div className={sidebar ? "" : "max-w-3xl mx-auto"}>
                        <SectionHeading title={t('support.relatedResources')} />
                        <div className="flex flex-wrap gap-3">
                          {relatedLinks.map((link, index) => (
                            <Link key={index} href={link.href}>
                              <Button asChild variant="outline" size="sm" className="group h-auto min-h-11 max-w-full whitespace-normal px-3 py-2 text-left">
                                <span className="inline-flex min-w-0 items-center gap-1 whitespace-normal">
                                  <span className="min-w-0 break-words">{link.label}</span>
                                  <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                                </span>
                              </Button>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </section>
              )}

              {/* Disclaimer */}
              <section className="py-8">
                <div className={sidebar ? "" : "container mx-auto px-4"}>
                  <div className={sidebar ? "flex items-start gap-2" : "max-w-3xl mx-auto flex items-start gap-2"}>
                    <AlertCircle className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {t('support.disclaimer')}
                    </p>
                  </div>
                </div>
              </section>

            </div>{/* end main content */}
          </div>{/* end flex */}
        </div>{/* end sidebar wrapper */}

    </ScanFirstPageFrame>
  );
}
